const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const rulesSource = fs.readFileSync(
	path.join(__dirname, "..", "rules.js"),
	"utf8"
);
const scriptSource = fs.readFileSync(
	path.join(__dirname, "..", "script.js"),
	"utf8"
);

function runScriptWithStoredValue(storedValue, storageErrors = {}) {
	function createElement() {
		return {
			children: [],
			addEventListener() {},
			appendChild(child) {
				this.children.push(child);
			}
		};
	}

	const form = createElement();
	const deadlineList = createElement();
	Object.defineProperty(deadlineList, "textContent", {
		set() {
			this.children = [];
		}
	});
	const document = {
		getElementById(id) {
			if (id === "deadline-form") return form;
			if (id === "deadline-list") return deadlineList;
			return { value: "" };
		},
		createElement
	};
	const localStorage = {
		getItem() {
			if (storageErrors.read) throw new Error("Read failed");
			return storedValue;
		},
		setItem() {
			if (storageErrors.write) throw new Error("Write failed");
		}
	};
	const context = vm.createContext({
		document,
		localStorage,
		console: { error() {} }
	});

	vm.runInContext(rulesSource, context);
	vm.runInContext(scriptSource, context);
	return deadlineList;
}

test("script.js does not crash when stored deadlines are invalid JSON", () => {
	assert.doesNotThrow(() => runScriptWithStoredValue("{"));
});

test("script.js does not crash when stored deadlines are not a list", () => {
	assert.doesNotThrow(() => runScriptWithStoredValue('{"task":"Essay"}'));
});

test("script.js ignores non-text deadlines when loading stored deadlines", () => {
	const deadlineList = runScriptWithStoredValue(
		JSON.stringify(["Essay - Nederlands - 2027-01-02", null, { task: "Essay" }])
	);

	assert.equal(deadlineList.children.length, 1);
	assert.equal(
		deadlineList.children[0].children[0].children[0].textContent,
		"Essay - Nederlands - 2027-01-02"
	);
});

test("script.js does not crash when localStorage cannot be read", () => {
	assert.doesNotThrow(() => runScriptWithStoredValue(null, { read: true }));
});

test("script.js does not crash when localStorage cannot be written", () => {
	assert.doesNotThrow(() => runScriptWithStoredValue(null, { write: true }));
});
