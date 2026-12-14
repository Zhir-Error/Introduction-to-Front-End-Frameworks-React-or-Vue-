const filters = [
  { id: "all", label: "All tasks" },
  { id: "active", label: "To do" },
  { id: "completed", label: "Completed" },
];

export default function TaskFilters({ activeFilter, onFilterChange, counts }) {
  return (
    <div className="task-filters" role="group" aria-label="Filter tasks">
      <div className="filter-tabs">
        {filters.map((filter) => (
          <button
            className={activeFilter === filter.id ? "filter-tab is-selected" : "filter-tab"}
            key={filter.id}
            type="button"
            onClick={() => onFilterChange(filter.id)}
            aria-pressed={activeFilter === filter.id}
          >
            {filter.label}
            <span>{counts[filter.id]}</span>
          </button>
        ))}
      </div>
      <span className="filter-caption">YOUR FOCUS, YOUR PACE</span>
    </div>
  );
}
