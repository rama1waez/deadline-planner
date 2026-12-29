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

function runScriptWithStoredValue(storedValue) {
	const form = { addEventListener() {} };
	const deadlineList = { textContent: "" };
	const document = {
		getElementById(id) {
			if (id === "deadline-form") return form;
			if (id === "deadline-list") return deadlineList;
			return {};
		}
	};
	const localStorage = {
		getItem() {
			return storedValue;
		},
		setItem() {}
	};
	const context = vm.createContext({ document, localStorage });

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
