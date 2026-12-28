const form = document.getElementById("deadline-form");
const taskInput = document.getElementById("taak");
const subjectInput = document.getElementById("vak");
const dateInput = document.getElementById("datum");
const deadlineList = document.getElementById("deadline-list");
const storedDeadlines = localStorage.getItem("deadlines");
const savedDeadlines = storedDeadlines === null ? [] : JSON.parse(storedDeadlines);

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
	localStorage.setItem("deadlines", JSON.stringify(savedDeadlines));
}

let editingIndex = -1;

function addDeadlineToList(deadline) {
	const listItem = document.createElement("li");
	listItem.appendChild(document.createTextNode(deadline + " "));
	const deadlineParts = deadline.split(" - ");
	const deadlineDate = new Date(deadlineParts[deadlineParts.length - 1] + "T00:00:00");
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const daysUntilDeadline = Math.round((deadlineDate - today) / (1000 * 60 * 60 * 24));

	if (daysUntilDeadline >= 0 && daysUntilDeadline <= 3) {
		listItem.appendChild(document.createTextNode("DRINGEND "));
	}

	const editButton = document.createElement("button");
	editButton.textContent = "Bewerken";
	editButton.addEventListener("click", function () {
		const parts = deadline.split(" - ");
		dateInput.value = parts.pop();
		subjectInput.value = parts.pop();
		taskInput.value = parts.join(" - ");
		editingIndex = Array.from(deadlineList.children).indexOf(listItem);
	});

	const deleteButton = document.createElement("button");
	deleteButton.textContent = "Verwijderen";
	deleteButton.addEventListener("click", function () {
		const index = Array.from(deadlineList.children).indexOf(listItem);
		if (editingIndex === index) {
			editingIndex = -1;
		} else if (editingIndex > index) {
			editingIndex--;
		}
		savedDeadlines.splice(index, 1);
		localStorage.setItem("deadlines", JSON.stringify(savedDeadlines));
		showDeadlines();
	});

	listItem.appendChild(editButton);
	listItem.appendChild(document.createTextNode(" "));
	listItem.appendChild(deleteButton);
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
	if (taskInput.value.trim() === "") {
		alert("Vul een taak in.");
		return;
	}
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	if (dateInput.value === "" || new Date(dateInput.value + "T00:00:00") < today) {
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
	localStorage.setItem("deadlines", JSON.stringify(savedDeadlines));
	showDeadlines();

	form.reset();
});