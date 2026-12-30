const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const rulesSource = fs.readFileSync(
	path.join(__dirname, "..", "rules.js"),
	"utf8"
);
const rules = {};
vm.runInNewContext(rulesSource, rules);

function dateFromToday(daysFromToday) {
	const date = new Date();
	date.setDate(date.getDate() + daysFromToday);
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

test("isTaskEmpty rejects empty tasks and whitespace", () => {
	assert.equal(rules.isTaskEmpty(""), true);
	assert.equal(rules.isTaskEmpty("   "), true);
	assert.equal(rules.isTaskEmpty("Essay schrijven"), false);
});

test("isDeadlineDateInvalid rejects empty, invalid, and past dates", () => {
	assert.equal(rules.isDeadlineDateInvalid(""), true);
	assert.equal(rules.isDeadlineDateInvalid("not-a-date"), true);
	assert.equal(rules.isDeadlineDateInvalid("2027-02-31"), true);
	assert.equal(rules.isDeadlineDateInvalid(dateFromToday(-1)), true);
	assert.equal(rules.isDeadlineDateInvalid(dateFromToday(0)), false);
	assert.equal(rules.isDeadlineDateInvalid(dateFromToday(4)), false);
});

test("isUrgentDeadline is true from today through three days later", () => {
	assert.equal(rules.isUrgentDeadline(dateFromToday(-1)), false);
	assert.equal(rules.isUrgentDeadline(dateFromToday(0)), true);
	assert.equal(rules.isUrgentDeadline(dateFromToday(1)), true);
	assert.equal(rules.isUrgentDeadline(dateFromToday(3)), true);
	assert.equal(rules.isUrgentDeadline(dateFromToday(4)), false);
});
