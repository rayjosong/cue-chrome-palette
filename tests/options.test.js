const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const OPTIONS_SOURCE = fs.readFileSync(path.join(__dirname, "..", "options.js"), "utf8");

class FakeElement {
  constructor(tagName) {
    this.tagName = String(tagName).toUpperCase();
    this.children = [];
    this.parentNode = null;
    this.listeners = new Map();
    this.style = {};
    this.className = "";
    this.placeholder = "";
    this.title = "";
    this.value = "";
    this._textContent = "";
  }

  get textContent() {
    return this._textContent;
  }

  set textContent(value) {
    this._textContent = String(value ?? "");
    if (this._textContent === "") this.children = [];
  }

  append(...nodes) {
    for (const node of nodes) this.appendChild(node);
  }

  appendChild(node) {
    node.parentNode = this;
    this.children.push(node);
    return node;
  }

  addEventListener(type, handler) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(handler);
  }

  async dispatch(type, event = {}) {
    const handlers = this.listeners.get(type) || [];
    await Promise.all(handlers.map((handler) => handler({ target: this, ...event })));
  }
}

const ELEMENT_IDS = [
  "rows",
  "status",
  "add-btn",
  "reset-btn",
  "save-btn",
  "idle-minutes",
  "idle-auto-action",
  "shortcut-btn",
  "shortcut-status",
  "theme-btn",
  "theme-status"
];

async function flush() {
  for (let i = 0; i < 5; i += 1) await new Promise((resolve) => setImmediate(resolve));
}

async function loadOptions({ storage = {}, defaults = [], granted = false, commands = [] } = {}) {
  const elements = new Map(ELEMENT_IDS.map((id) => [id, new FakeElement("div")]));
  const calls = {
    storageGet: [],
    storageSet: [],
    sendMessage: [],
    tabsCreate: [],
    permissionsContains: [],
    permissionsRequest: [],
    permissionsRemove: []
  };
  let managementGranted = granted;

  const chrome = {
    storage: {
      sync: {
        async get(keys) {
          calls.storageGet.push(keys);
          return { ...storage };
        },
        async set(values) {
          calls.storageSet.push(JSON.parse(JSON.stringify(values)));
        }
      }
    },
    runtime: {
      async sendMessage(message) {
        calls.sendMessage.push(JSON.parse(JSON.stringify(message)));
        return { defaults };
      }
    },
    commands: {
      async getAll() {
        return commands;
      }
    },
    tabs: {
      create(options) {
        calls.tabsCreate.push(JSON.parse(JSON.stringify(options)));
      }
    },
    permissions: {
      async contains(request) {
        calls.permissionsContains.push(JSON.parse(JSON.stringify(request)));
        return managementGranted;
      },
      request(request, callback) {
        calls.permissionsRequest.push(JSON.parse(JSON.stringify(request)));
        managementGranted = true;
        callback(true);
      },
      remove(request, callback) {
        calls.permissionsRemove.push(JSON.parse(JSON.stringify(request)));
        managementGranted = false;
        callback(true);
      }
    }
  };

  const sandbox = {
    chrome,
    console,
    document: {
      getElementById: (id) => elements.get(id) || null,
      createElement: (tagName) => new FakeElement(tagName)
    },
    setTimeout: () => 0,
    structuredClone
  };
  vm.createContext(sandbox);
  vm.runInContext(OPTIONS_SOURCE, sandbox, { filename: "options.js" });
  await flush();

  return { elements, calls, el: (id) => elements.get(id) };
}

function rowValues(rowsEl) {
  return rowsEl.children.map((row) => row.children.slice(0, 4).map((input) => input.value));
}

test("load renders saved quick links and idle settings from storage.sync", async () => {
  const { el, calls } = await loadOptions({
    storage: {
      quickLinks: [
        { bang: "gh", title: "GitHub", url: "https://github.com", searchUrl: "https://github.com/search?q={query}" },
        { bang: "yt", title: "YouTube", url: "https://youtube.com", searchUrl: "" }
      ],
      idleTabMinutes: 45.9,
      idleTabAutoAction: "archive"
    }
  });

  assert.deepEqual(rowValues(el("rows")), [
    ["gh", "GitHub", "https://github.com", "https://github.com/search?q={query}"],
    ["yt", "YouTube", "https://youtube.com", ""]
  ]);
  assert.equal(el("idle-minutes").value, "45");
  assert.equal(el("idle-auto-action").value, "archive");
  assert.equal(calls.sendMessage.length, 0, "saved links must not fall back to defaults");
});

test("load falls back to default quick links and safe idle values", async () => {
  const defaults = [{ bang: "g", title: "Google", url: "https://google.com", searchUrl: "" }];
  const { el, calls } = await loadOptions({
    storage: { idleTabMinutes: "not-a-number", idleTabAutoAction: "explode" },
    defaults
  });

  assert.deepEqual(calls.sendMessage, [{ type: "GET_DEFAULT_QUICK_LINKS" }]);
  assert.deepEqual(rowValues(el("rows")), [["g", "Google", "https://google.com", ""]]);
  assert.equal(el("idle-minutes").value, "60");
  assert.equal(el("idle-auto-action").value, "off");
});

test("saving bangs writes normalized quick links to chrome.storage.sync", async () => {
  const { el, calls } = await loadOptions({
    storage: {
      quickLinks: [
        { bang: " gh ", title: " GitHub ", url: "github.com", searchUrl: "github.com/search?q={query}" },
        { bang: "dev", title: "Local dev", url: "localhost:3000", searchUrl: "" },
        { bang: "evil", title: "Script", url: "javascript:alert(1)", searchUrl: "" },
        { bang: "blank", title: "", url: "https://example.com", searchUrl: "" },
        { bang: "", title: "No bang is fine", url: "chrome://extensions", searchUrl: "data:text/html,hi" }
      ]
    }
  });
  el("idle-minutes").value = "0.5";
  el("idle-auto-action").value = "unload";

  await el("save-btn").dispatch("click");
  await flush();

  assert.equal(calls.storageSet.length, 1);
  assert.deepEqual(calls.storageSet[0], {
    quickLinks: [
      {
        bang: "gh",
        title: "GitHub",
        url: "https://github.com",
        searchUrl: "https://github.com/search?q={query}"
      },
      { bang: "dev", title: "Local dev", url: "http://localhost:3000", searchUrl: "" },
      { bang: "", title: "No bang is fine", url: "chrome://extensions", searchUrl: "" }
    ],
    idleTabMinutes: 1,
    idleTabAutoAction: "unload"
  });
  assert.equal(el("status").textContent, "Saved!");
});

test("duplicate bangs block the save and nothing is written", async () => {
  const { el, calls } = await loadOptions({
    storage: {
      quickLinks: [
        { bang: "gh", title: "GitHub", url: "https://github.com", searchUrl: "" },
        { bang: "GH", title: "GitHub again", url: "https://github.com", searchUrl: "" }
      ]
    }
  });

  await el("save-btn").dispatch("click");
  await flush();

  assert.equal(calls.storageSet.length, 0);
  assert.match(el("status").textContent, /Duplicate bang "!GH"/);
});

test("editing, adding, removing, and resetting rows updates the rendered list", async () => {
  const defaults = [{ bang: "g", title: "Google", url: "https://google.com", searchUrl: "" }];
  const { el } = await loadOptions({
    storage: { quickLinks: [{ bang: "gh", title: "GitHub", url: "https://github.com", searchUrl: "" }] },
    defaults
  });

  const bangInput = el("rows").children[0].children[0];
  bangInput.value = " hub ";
  await bangInput.dispatch("input");

  await el("add-btn").dispatch("click");
  assert.equal(el("rows").children.length, 2);
  assert.equal(el("rows").children[0].children[0].value, "hub", "bang input trims on edit");

  const deleteBtn = el("rows").children[1].children[4];
  await deleteBtn.dispatch("click");
  assert.equal(el("rows").children.length, 1);

  await el("reset-btn").dispatch("click");
  await flush();
  assert.deepEqual(rowValues(el("rows")), [["g", "Google", "https://google.com", ""]]);
});

test("theme switching requests the optional management permission only on opt-in", async () => {
  const { el, calls } = await loadOptions({ storage: { quickLinks: [] }, granted: false });

  assert.equal(calls.permissionsRequest.length, 0, "loading options must not request management");
  assert.match(el("theme-btn").textContent, /^Enable/);
  assert.match(el("theme-status").textContent, /^Off/);

  await el("theme-btn").dispatch("click");
  await flush();
  assert.deepEqual(calls.permissionsRequest, [{ permissions: ["management"] }]);
  assert.equal(calls.permissionsRemove.length, 0);
  assert.match(el("theme-btn").textContent, /^Disable/);
  assert.match(el("theme-status").textContent, /^On/);

  await el("theme-btn").dispatch("click");
  await flush();
  assert.deepEqual(calls.permissionsRemove, [{ permissions: ["management"] }]);
  assert.match(el("theme-btn").textContent, /^Enable/);
  assert.match(el("theme-status").textContent, /^Off/);
});

test("shortcut state is shown and the button opens Chrome shortcuts", async () => {
  const bound = await loadOptions({
    storage: { quickLinks: [] },
    commands: [{ name: "toggle-palette", shortcut: "Command+Shift+K" }]
  });
  assert.equal(bound.el("shortcut-status").textContent, "Active shortcut: Command+Shift+K");

  await bound.el("shortcut-btn").dispatch("click");
  assert.deepEqual(bound.calls.tabsCreate, [{ url: "chrome://extensions/shortcuts" }]);

  const unbound = await loadOptions({
    storage: { quickLinks: [] },
    commands: [{ name: "toggle-palette", shortcut: "" }]
  });
  assert.match(unbound.el("shortcut-status").textContent, /^Not assigned/);
});
