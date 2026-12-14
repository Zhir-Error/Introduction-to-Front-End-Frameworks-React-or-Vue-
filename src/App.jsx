import { useMemo, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import StatsGrid from "./components/StatsGrid.jsx";
import TaskComposer from "./components/TaskComposer.jsx";
import TaskFilters from "./components/TaskFilters.jsx";
import TaskList from "./components/TaskList.jsx";
import { usePersistentTasks } from "./hooks/usePersistentTasks.js";

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function getDateLabel() {
  return new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date());
}

export default function App() {
  const [tasks, setTasks] = usePersistentTasks();
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchValue, setSearchValue] = useState("");

  const completedCount = tasks.filter((task) => task.completed).length;
  const remainingCount = tasks.length - completedCount;

  const counts = {
    all: tasks.length,
    active: remainingCount,
    completed: completedCount,
  };

  const visibleTasks = useMemo(() => {
    const query = searchValue.trim().toLowerCase();

    return tasks
      .filter((task) => {
        if (activeFilter === "active" && task.completed) return false;
        if (activeFilter === "completed" && !task.completed) return false;

        if (!query) return true;

        return (
          task.title.toLowerCase().includes(query) ||
          task.category.toLowerCase().includes(query) ||
          task.priority.toLowerCase().includes(query)
        );
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [tasks, activeFilter, searchValue]);

  function addTask(taskDetails) {
    const newTask = {
      id: globalThis.crypto?.randomUUID?.() ?? `task-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      ...taskDetails,
      completed: false,
      dueLabel: "Today",
      createdAt: new Date().toISOString(),
    };

    setTasks((currentTasks) => [newTask, ...currentTasks]);
    setActiveFilter("all");
    setSearchValue("");
  }

  function toggleTask(taskId) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function deleteTask(taskId) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
  }

  return (
    <div className="app-shell" id="top">
      <Sidebar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        completedCount={completedCount}
      />

      <main className="main-panel">
        <Topbar
          dateLabel={getDateLabel()}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />

        <div className="workspace-content">
          <section className="welcome-section">
            <div>
              <p className="welcome-kicker">MONDAY MINDSET, EVERY DAY</p>
              <h1>{getGreeting()}, <span>let's make it count.</span></h1>
              <p className="welcome-description">A little clarity goes a long way. Here's what's on your plate.</p>
            </div>
            <div className="date-stamp">
              <span className="date-stamp-day">{new Date().getDate().toString().padStart(2, "0")}</span>
              <span className="date-stamp-month">
                {new Intl.DateTimeFormat("en", { month: "short" }).format(new Date()).toUpperCase()}
                <small>{new Date().getFullYear()}</small>
              </span>
            </div>
          </section>

          <StatsGrid
            total={tasks.length}
            completed={completedCount}
            remaining={remainingCount}
          />

          <section className="tasks-section" aria-labelledby="tasks-heading">
            <div className="section-title-row">
              <div>
                <p className="section-eyebrow">YOUR PERSONAL SPACE</p>
                <h2 id="tasks-heading">Today's focus <span>✳</span></h2>
              </div>
              <div className="progress-summary">
                <div className="progress-copy">
                  <span>DAILY PROGRESS</span>
                  <strong>{tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100)}%</strong>
                </div>
                <div
                  className="progress-track"
                  role="progressbar"
                  aria-label="Task completion"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow={tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100)}
                >
                  <span style={{ width: `${tasks.length === 0 ? 0 : (completedCount / tasks.length) * 100}%` }} />
                </div>
              </div>
            </div>

            <TaskComposer onAddTask={addTask} />

            <TaskFilters
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              counts={counts}
            />

            <TaskList
              tasks={visibleTasks}
              filter={activeFilter}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
            />
          </section>

          <footer className="workspace-footer">
            <span>ONE THING AT A TIME.</span>
            <span>DAYMARK <b>✳</b> BUILT FOR BETTER DAYS</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
