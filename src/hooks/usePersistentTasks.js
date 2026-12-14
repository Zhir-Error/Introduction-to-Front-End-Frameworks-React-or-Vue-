import { useEffect, useState } from "react";
import { initialTasks } from "../data/initialTasks.js";

const STORAGE_KEY = "daymark.tasks.v1";

function readTasks() {
  try {
    const savedTasks = window.localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
      return initialTasks;
    }

    const parsedTasks = JSON.parse(savedTasks);

    if (
      !Array.isArray(parsedTasks) ||
      !parsedTasks.every(
        (task) =>
          task &&
          typeof task.id === "string" &&
          typeof task.title === "string" &&
          typeof task.completed === "boolean",
      )
    ) {
      return initialTasks;
    }

    return parsedTasks;
  } catch {
    // Storage may be unavailable or contain invalid JSON.
    return initialTasks;
  }
}

export function usePersistentTasks() {
  const [tasks, setTasks] = useState(readTasks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {
      // The app remains usable for this session if storage is unavailable.
    }
  }, [tasks]);

  return [tasks, setTasks];
}
