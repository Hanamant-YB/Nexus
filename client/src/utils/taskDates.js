const DAY_MS = 24 * 60 * 60 * 1000;

export const getDaysUntilDue = (dateStr) => {
  if (!dateStr) return null;

  const due = new Date(dateStr);
  const today = new Date();

  if (Number.isNaN(due.getTime())) return null;

  const dueDay = Date.UTC(
    due.getFullYear(),
    due.getMonth(),
    due.getDate()
  );

  const todayDay = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  return (dueDay - todayDay) / DAY_MS;
};

export const isOverdue = (task) => {
  const days = getDaysUntilDue(task.dueDate);

  return (
    task.status !== "done" &&
    days !== null &&
    days < 0
  );
};

export const isDueSoon = (task) => {
  const days = getDaysUntilDue(task.dueDate);

  return (
    task.status !== "done" &&
    days !== null &&
    days >= 0 &&
    days <= 3
  );
};

export const formatDueDate = (task) => {
  const days = getDaysUntilDue(task.dueDate);

  if (days === null) return "No due date";

  if (task.status !== "done") {
    if (days < 0) return `${Math.abs(days)}d overdue`;
    if (days === 0) return "Due today";
    if (days === 1) return "Tomorrow";
  }

  return new Date(task.dueDate).toLocaleDateString(
    "en-GB",
    { day: "numeric", month: "short" }
  );
};