function categoryClass(category) {
  return category.toLowerCase();
}

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={task.completed ? "task-item is-complete" : "task-item"}>
      <button
        className="task-check"
        type="button"
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? `Mark ${task.title} as not completed` : `Mark ${task.title} as completed`}
        aria-pressed={task.completed}
      >
        {task.completed ? <span aria-hidden="true">✓</span> : null}
      </button>

      <div className="task-content">
        <span className="task-title">{task.title}</span>
        <div className="task-meta">
          <span className={`category-pill category-${categoryClass(task.category)}`}>
            {task.category}
          </span>
          <span className="task-due">{task.dueLabel}</span>
        </div>
      </div>

      <span className={`priority priority-${task.priority.toLowerCase()}`}>
        <span aria-hidden="true">●</span> {task.priority}
      </span>

      <button
        className="delete-task"
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
        title="Delete task"
      >
        ×
      </button>
    </li>
  );
}
