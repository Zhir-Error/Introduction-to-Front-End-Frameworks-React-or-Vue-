# Task 3 — Introduction to Front-End Frameworks (React)

## Project overview

This project is a component-based task manager created for **Codveda Internship — Level 2 (Intermediate), Task 3**.

**Task description:** Build a small project using a front-end framework such as React or Vue.

**Objectives:**
- Set up a project using a React project tool.
- Understand components, props, and state management.
- Create a simple component-based application.

The implementation is **Daymark**, a small daily task manager built with React. Users can add tasks, assign a category and priority, search their list, filter tasks, mark tasks as completed, and delete them. Task data is saved in the browser using `localStorage`.

## 1. Technologies used

| Technology | Purpose |
|---|---|
| React 19 | Component-based user interface |
| React DOM | Render React into the browser |
| Vite 7 | Development server and production build tool |
| JavaScript (ES modules) | Application logic and component behavior |
| CSS3 | Responsive dashboard styling and interactions |
| Browser Local Storage | Persist task data between visits |
| GitHub Actions | Automated production-build check |

### Why Vite instead of Create React App?

The original task mentions Create React App. However, **Create React App was deprecated by the React team on February 14, 2025**. The React team recommends using a framework or a modern build tool such as Vite, Parcel, or Rsbuild when building a React application from scratch.

This project therefore uses the official Vite React template approach. It still uses React itself and teaches the requested fundamentals: components, props, and state.

References:
- React announcement: https://react.dev/blog/2025/02/14/sunsetting-create-react-app
- React installation guide: https://react.dev/learn/installation
- Vite getting started: https://vite.dev/guide/

## 2. Application features

### Task creation
- Add a task using the controlled input.
- Assign one of three categories: Work, Personal, or Learning.
- Assign Low, Medium, or High priority.
- Empty task titles cannot be submitted.
- Newly created tasks appear in the list immediately.

### Task management
- Mark a task as completed or move it back to the active list.
- Delete a task.
- View task totals, completed tasks, and remaining tasks.
- See a progress bar based on completed tasks.

### Search and filtering
- Search task titles, categories, and priorities.
- Filter between All tasks, To do, and Completed.
- Counts update when the task list changes.

### Local persistence
- Tasks are stored in browser `localStorage`.
- Refreshing or reopening the app keeps the saved task list.
- If saved data is invalid or browser storage is unavailable, the app falls back to its starter data and remains usable for the current session.

## 3. React fundamentals demonstrated

### Components

The interface is split into smaller reusable components instead of placing the entire application in one file.

| Component | Responsibility |
|---|---|
| `App` | Main application state, filtering, task actions, and page composition |
| `Sidebar` | Navigation between task filters |
| `Topbar` | Current date and controlled task search |
| `StatsGrid` | Summary cards for total, completed, and remaining tasks |
| `TaskComposer` | Form for creating a task |
| `TaskFilters` | Filter buttons and task counts |
| `TaskList` | Renders the visible task list or empty state |
| `TaskItem` | Displays one task and its completion/delete actions |

Each component has a focused responsibility. Components can be edited or reused without rewriting the entire page.

### Props

Props are values or functions passed from a parent component to a child component.

Examples from this project:
- `App` passes `tasks`, `onToggleTask`, and `onDeleteTask` to `TaskList`.
- `TaskList` passes one `task` and event callbacks to each `TaskItem`.
- `App` passes summary numbers to `StatsGrid`.
- `App` passes `activeFilter` and `onFilterChange` to `Sidebar` and `TaskFilters`.
- `TaskComposer` receives the `onAddTask` function so it can notify the parent when a new task is submitted.

The child components receive their data and callbacks through props. They do not directly modify the parent's state.

### State management with React Hooks

This project uses React's built-in Hooks:

- **`useState`:** manages tasks, the active filter, the search text, and the form's input values.
- **`useEffect`:** saves task changes to browser storage.
- **`useMemo`:** derives the visible, filtered, and sorted task list without storing duplicate derived data.
- **`useId`:** creates stable label-to-input associations in the task form.

The custom hook `usePersistentTasks` keeps the local-storage read/write behavior separate from the visual components. The main task state stays in `App`, allowing child components to receive updates through props.

## 4. Project folder structure

```text
Introduction-to-Front-End-Frameworks-React-or-Vue-/
│
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
│
├── .github/
│   └── workflows/
│       └── build.yml
│
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── styles.css
    │
    ├── components/
    │   ├── Sidebar.jsx
    │   ├── Topbar.jsx
    │   ├── StatsGrid.jsx
    │   ├── TaskComposer.jsx
    │   ├── TaskFilters.jsx
    │   ├── TaskList.jsx
    │   └── TaskItem.jsx
    │
    ├── data/
    │   └── initialTasks.js
    │
    └── hooks/
        └── usePersistentTasks.js
```

## 5. Setup and run the project

### Requirements

Install the following before running the app:
- **Node.js:** version 20.19+ or 22.12+ is required by the current Vite generation used by this project.
- **npm:** included with Node.js.
- **Git:** required only if you want to clone the repository.
- **Visual Studio Code:** recommended, but optional.
- A modern browser such as Chrome, Edge, Firefox, or Safari.

Check your installed versions in Command Prompt:

```cmd
node -v
npm -v
git --version
```

### Method A — Download using Windows CMD

1. Open **Command Prompt (CMD)**.
2. Move to the folder where you keep your projects. For example:

   ```cmd
   cd /d D:\Projects
   ```

   If the folder does not exist, create it first:

   ```cmd
   mkdir D:\Projects
   cd /d D:\Projects
   ```

3. Clone the repository:

   ```cmd
   git clone https://github.com/Zhir-Error/Introduction-to-Front-End-Frameworks-React-or-Vue-.git
   ```

4. Enter the project folder:

   ```cmd
   cd Introduction-to-Front-End-Frameworks-React-or-Vue-
   ```

5. Open the project in Visual Studio Code (if installed):

   ```cmd
   code .
   ```

6. Install the project dependencies:

   ```cmd
   npm install
   ```

7. Start the Vite development server:

   ```cmd
   npm run dev
   ```

8. Open the local address displayed in CMD. By default, Vite uses:

   ```text
   http://localhost:5173
   ```

Keep the terminal running while you use the development server. Press **Ctrl + C** in CMD when you want to stop it.

### Method B — Download from GitHub without Git

1. Open https://github.com/Zhir-Error/Introduction-to-Front-End-Frameworks-React-or-Vue-.
2. Click the green **Code** button.
3. Select **Download ZIP**.
4. Extract the ZIP archive.
5. Open the extracted project folder in Visual Studio Code or CMD.
6. Run:

   ```cmd
   npm install
   npm run dev
   ```

7. Open the local URL shown in the terminal.

### Method C — Build and preview the production version

When you want to verify the optimized production bundle:

1. Open CMD in the project folder.
2. Install dependencies if you have not already done so:

   ```cmd
   npm install
   ```

3. Create the production build:

   ```cmd
   npm run build
   ```

4. Preview the generated build:

   ```cmd
   npm run preview
   ```

Vite creates the production files in the `dist/` directory. The preview command prints the local address where you can inspect the built version.

## 6. How to customize the application

### Change the starter tasks

Open `src/data/initialTasks.js` and edit the sample tasks. Each task uses this structure:

```js
{
  id: "task-example",
  title: "Prepare a project presentation",
  category: "Work",
  priority: "High",
  completed: false,
  dueLabel: "Today",
  createdAt: new Date().toISOString()
}
```

Use one of the existing category names: `Work`, `Personal`, or `Learning`. Use `Low`, `Medium`, or `High` for priority.

### Change colors and typography

Open `src/styles.css`. The main colors, fonts, and sidebar width are defined as CSS custom properties in the `:root` block.

### Add or modify a component

1. Create a new `.jsx` file in `src/components/`.
2. Export a React component from that file.
3. Accept the values and callback functions it needs as props.
4. Import the component into `App.jsx` or its relevant parent.
5. Keep state in the closest common parent that needs to coordinate the data.

### Understand where the state is stored

The task list is saved under the browser storage key:

```text
daymark.tasks.v1
```

Clearing this key from the browser's developer tools resets the saved tasks to the starter data on the next page load.

## 7. Testing and verification checklist

- [ ] `node -v` and `npm -v` show supported versions.
- [ ] `npm install` completes successfully.
- [ ] `npm run dev` starts the development server.
- [ ] The dashboard loads without a blank page or React console error.
- [ ] Starter tasks appear on the first visit.
- [ ] A task can be added with each category and priority.
- [ ] A blank task cannot be added.
- [ ] A task can be marked completed and then marked active again.
- [ ] A task can be deleted.
- [ ] All, To do, and Completed filters show the correct tasks.
- [ ] Search matches task title, category, and priority.
- [ ] Summary cards and the progress bar update after every task change.
- [ ] Refreshing the page preserves saved tasks.
- [ ] The layout remains usable on desktop, tablet, and mobile widths.
- [ ] Keyboard focus is visible and form controls have labels.
- [ ] The production build completes with `npm run build`.

## 8. Automated build check

A GitHub Actions workflow is included at `.github/workflows/build.yml`. It runs when code is pushed to `main`.

The workflow:
1. Downloads the source archive through GitHub's repository archive API.
2. Sets up Node.js 24.
3. Installs npm dependencies.
4. Runs the Vite production build.

The archive download is used instead of Git checkout because this repository's Git transport reports a SHA-256 object format that the standard Actions checkout client currently cannot read. This workaround lets the workflow test the application source without depending on that Git transport.

The workflow provides an automated build check. It is not a replacement for manually testing the app in a browser.

## 9. Known limitations and scope

- This is a small client-side React learning project, not a multi-user task platform.
- Tasks are saved only in the current browser's local storage. They are not synchronized between browsers or devices.
- There is no user authentication, backend API, database, cloud sync, or team collaboration.
- Starter tasks are demonstration data.
- The app does not send notifications or schedule reminders.
- If browser storage is disabled or unavailable, tasks remain usable during the current session but may not persist after closing the page.
- The project demonstrates foundational React components, props, and state. It intentionally avoids adding a global state library because the app's state requirements are small.

## 10. Author

**Zheer Araz**  
GitHub: https://github.com/Zhir-Error

---

**Task:** Codveda Internship — Level 2 (Intermediate), Task  3 — Introduction to Front-End Frameworks (React)
