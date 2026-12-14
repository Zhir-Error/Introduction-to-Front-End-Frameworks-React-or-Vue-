const navigationItems = [
  { id: "all", label: "All tasks", symbol: "▤" },
  { id: "active", label: "In progress", symbol: "◷" },
  { id: "completed", label: "Completed", symbol: "✓" },
];

export default function Sidebar({ activeFilter, onFilterChange, completedCount }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#top" aria-label="Daymark home">
        <span className="brand-mark" aria-hidden="true">d.</span>
        <span>daymark</span>
      </a>

      <div className="workspace-label">WORKSPACE</div>
      <nav className="side-navigation" aria-label="Task views">
        {navigationItems.map((item) => (
          <button
            className={`side-link ${activeFilter === item.id ? "is-active" : ""}`}
            key={item.id}
            type="button"
            onClick={() => onFilterChange(item.id)}
            aria-current={activeFilter === item.id ? "page" : undefined}
          >
            <span className="side-symbol" aria-hidden="true">{item.symbol}</span>
            <span>{item.label}</span>
            {item.id === "completed" && (
              <span className="side-count">{completedCount}</span>
            )}
          </button>
        ))}
      </nav>

      <div className="sidebar-note">
        <span className="note-orbit" aria-hidden="true">✳</span>
        <p>Small steps add up.</p>
        <span>Make today count.</span>
      </div>

      <div className="sidebar-profile">
        <div className="profile-avatar" aria-hidden="true">ZA</div>
        <div className="profile-copy">
          <strong>Your workspace</strong>
          <span>Personal planner</span>
        </div>
        <span className="profile-menu" aria-hidden="true">···</span>
      </div>
    </aside>
  );
}
