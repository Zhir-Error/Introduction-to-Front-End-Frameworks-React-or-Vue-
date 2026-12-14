const statDefinitions = [
  { key: "total", label: "Total tasks", note: "On your list", symbol: "▤" },
  { key: "completed", label: "Completed", note: "Nicely done", symbol: "✓" },
  { key: "remaining", label: "Still to do", note: "One step at a time", symbol: "◷" },
];

export default function StatsGrid({ total, completed, remaining }) {
  const values = { total, completed, remaining };

  return (
    <section className="stats-grid" aria-label="Task summary">
      {statDefinitions.map((stat, index) => (
        <article className={`stat-card stat-card-${index + 1}`} key={stat.key}>
          <div className="stat-topline">
            <span>{stat.label}</span>
            <span className="stat-symbol" aria-hidden="true">{stat.symbol}</span>
          </div>
          <div className="stat-value">{values[stat.key]}</div>
          <p>{stat.note}</p>
        </article>
      ))}
    </section>
  );
}
