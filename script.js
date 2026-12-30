const form = document.getElementById("deadline-form");
const taskInput = document.getElementById("taak");
const subjectInput = document.getElementById("vak");
const dateInput = document.getElementById("datum");
const deadlineList = document.getElementById("deadline-list");
let storedDeadlines = null;
try {
	storedDeadlines = localStorage.getItem("deadlines");
} catch (error) {
	console.error("Taken konden niet uit localStorage worden gelezen.", error);
}

function saveDeadlines() {
	try {
		localStorage.setItem("deadlines", JSON.stringify(savedDeadlines));
	} catch (error) {
		console.error("Taken konden niet in localStorage worden opgeslagen.", error);
	}
}

let savedDeadlines = [];
if (storedDeadlines !== null) {
	try {
		const parsedDeadlines = JSON.parse(storedDeadlines);
		savedDeadlines = Array.isArray(parsedDeadlines)
			? parsedDeadlines.filter(function (deadline) {
				return typeof deadline === "string";
			})
			: [];
	} catch {
		savedDeadlines = [];
	}
}

if (storedDeadlines === null) {
	function dateFromToday(daysFromToday) {
		const date = new Date();
		date.setDate(date.getDate() + daysFromToday);
		const month = String(date.getMonth() + 1).padStart(2, "0");
		const day = String(date.getDate()).padStart(2, "0");
		return date.getFullYear() + "-" + month + "-" + day;
	}

	savedDeadlines.push(
		"Samenvatting maken - Nederlands - " + dateFromToday(2),
		"Oefentoets leren - Wiskunde - " + dateFromToday(5),
		"Verslag afronden - Biologie - " + dateFromToday(10)
	);
	saveDeadlines();
}

let editingIndex = -1;

function getDeadlineIndex(listItem) {
	return Array.from(deadlineList.children).indexOf(listItem);
}

function addDeadlineToList(deadline) {
	const listItem = document.createElement("li");
	const deadlineInfo = document.createElement("div");
	deadlineInfo.className = "deadline-info";

	const deadlineText = document.createElement("span");
	deadlineText.className = "deadline-text";
	deadlineText.textContent = deadline;
	deadlineInfo.appendChild(deadlineText);

	const deadlineParts = deadline.split(" - ");
	if (isUrgentDeadline(deadlineParts[deadlineParts.length - 1])) {
		const urgentLabel = document.createElement("span");
		urgentLabel.className = "urgent-label";
		urgentLabel.textContent = "DRINGEND";
		deadlineInfo.appendChild(urgentLabel);
	}

	const editButton = document.createElement("button");
	editButton.type = "button";
	editButton.textContent = "Bewerken";
	editButton.addEventListener("click", function () {
		const parts = deadline.split(" - ");
		dateInput.value = parts.pop();
		subjectInput.value = parts.pop();
		taskInput.value = parts.join(" - ");
		editingIndex = getDeadlineIndex(listItem);
	});

	const deleteButton = document.createElement("button");
	deleteButton.type = "button";
	deleteButton.textContent = "Verwijderen";
	deleteButton.addEventListener("click", function () {
		const index = getDeadlineIndex(listItem);
		if (editingIndex === index) {
			editingIndex = -1;
		} else if (editingIndex > index) {
			editingIndex--;
		}
		savedDeadlines.splice(index, 1);
		saveDeadlines();
		showDeadlines();
	});

	const actions = document.createElement("div");
	actions.className = "deadline-actions";
	actions.appendChild(editButton);
	actions.appendChild(deleteButton);

	listItem.appendChild(deadlineInfo);
	listItem.appendChild(actions);
	deadlineList.appendChild(listItem);
}

function showDeadlines() {
	deadlineList.textContent = "";
	savedDeadlines.forEach(function (deadline) {
		addDeadlineToList(deadline);
	});
}

showDeadlines();

form.addEventListener("submit", function (event) {
	event.preventDefault();
	if (isTaskEmpty(taskInput.value)) {
		alert("Vul een taak in.");
		return;
	}
	if (isTaskEmpty(subjectInput.value)) {
		alert("Vul een vak in.");
		return;
	}
	if (subjectInput.value.includes(" - ")) {
		alert("De naam van het vak mag geen ' - ' bevatten.");
		return;
	}
	if (isDeadlineDateInvalid(dateInput.value)) {
		alert("Kies vandaag of een latere datum.");
		return;
	}

	const deadline = taskInput.value + " - " + subjectInput.value + " - " + dateInput.value;
	if (editingIndex === -1) {
		savedDeadlines.push(deadline);
	} else {
		savedDeadlines[editingIndex] = deadline;
		editingIndex = -1;
	}
	saveDeadlines();
	showDeadlines();

	form.reset();
});