function isTaskEmpty(task) {
	return task.trim() === "";
}

function isDeadlineDateInvalid(dateValue) {
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const deadlineDate = new Date(dateValue + "T00:00:00");
	return dateValue === "" || Number.isNaN(deadlineDate.getTime()) || deadlineDate < today;
}

function isUrgentDeadline(dateValue) {
	const deadlineDate = new Date(dateValue + "T00:00:00");
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const daysUntilDeadline = Math.round((deadlineDate - today) / (1000 * 60 * 60 * 24));
	return daysUntilDeadline >= 0 && daysUntilDeadline <= 3;
}