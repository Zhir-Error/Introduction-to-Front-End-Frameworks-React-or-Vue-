import { useId, useState } from "react";

const categories = ["Work", "Personal", "Learning"];
const priorities = ["Low", "Medium", "High"];

export default function TaskComposer({ onAddTask }) {
  const titleId = useId();
  const categoryId = useId();
  const priorityId = useId();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();

    if (!cleanTitle) {
      return;
    }

    onAddTask({
      title: cleanTitle,
      category,
      priority,
    });

    setTitle("");
    setCategory("Work");
    setPriority("Medium");
  }

  return (
    <form className="task-composer" onSubmit={handleSubmit}>
      <div className="composer-main">
        <span className="composer-plus" aria-hidden="true">+</span>
        <label className="visually-hidden" htmlFor={titleId}>New task title</label>
        <input
          id={titleId}
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Add a task to your day..."
          maxLength={100}
          required
        />
        <button className="add-task-button" type="submit" disabled={!title.trim()}>
          Add task <span aria-hidden="true">↗</span>
        </button>
      </div>
      <div className="composer-options">
        <label htmlFor={categoryId}>
          <span className="option-label">IN</span>
          <select id={categoryId} value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label htmlFor={priorityId}>
          <span className="option-label">PRIORITY</span>
          <select id={priorityId} value={priority} onChange={(event) => setPriority(event.target.value)}>
            {priorities.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <span className="composer-hint">Press “Add task” to save it to your list</span>
      </div>
    </form>
  );
}
