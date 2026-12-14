export default function Topbar({ dateLabel, searchValue, onSearchChange }) {
  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Workspace</span>
        <span className="breadcrumb-divider">/</span>
        <strong>My day</strong>
      </div>
      <div className="topbar-actions">
        <label className="search-field">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <span className="visually-hidden">Search tasks</span>
          <input
            type="search"
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search tasks"
          />
          <kbd>⌘ K</kbd>
        </label>
        <span className="today-label">{dateLabel}</span>
      </div>
    </header>
  );
}
