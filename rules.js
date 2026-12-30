function isTaskEmpty(task) {
	return task.trim() === "";
}

function isDeadlineDateInvalid(dateValue) {
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const deadlineDate = new Date(dateValue + "T00:00:00");
	const normalizedDate = deadlineDate.getFullYear() + "-"
		+ String(deadlineDate.getMonth() + 1).padStart(2, "0") + "-"
		+ String(deadlineDate.getDate()).padStart(2, "0");
	return dateValue === "" || Number.isNaN(deadlineDate.getTime())
		|| dateValue !== normalizedDate || deadlineDate < today;
}

function isUrgentDeadline(dateValue) {
	const deadlineDate = new Date(dateValue + "T00:00:00");
	const today = new Date();
	today.setHours(0, 0, 0, 0);
	const daysUntilDeadline = Math.round((deadlineDate - today) / (1000 * 60 * 60 * 24));
	return daysUntilDeadline >= 0 && daysUntilDeadline <= 3;
}