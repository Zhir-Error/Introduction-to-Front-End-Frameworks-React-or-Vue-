import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onToggleTask, onDeleteTask, filter }) {
  if (tasks.length === 0) {
    const message = filter === "completed"
      ? "Nothing completed just yet."
      : filter === "active"
        ? "You're all caught up. Enjoy the breathing room."
        : "Your list is clear. Add a task to get started.";

    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">✳</span>
        <h3>All clear for now</h3>
        <p>{message}</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
        />
      ))}
    </ul>
  );
}
