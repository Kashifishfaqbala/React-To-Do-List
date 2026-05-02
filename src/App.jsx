import { useMemo, useState } from "react";

const starterTasks = [
  { id: 1, title: "Create my first React component", done: true },
  { id: 2, title: "Add a task with form state", done: false },
  { id: 3, title: "Render a list from an array", done: false }
];

const filters = ["all", "active", "done"];

function App() {
  const [tasks, setTasks] = useState(starterTasks);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  const visibleTasks = useMemo(() => {
    if (filter === "active") {
      return tasks.filter((task) => !task.done);
    }

    if (filter === "done") {
      return tasks.filter((task) => task.done);
    }

    return tasks;
  }, [filter, tasks]);

  const completedCount = tasks.filter((task) => task.done).length;
  const activeCount = tasks.length - completedCount;

  function handleSubmit(event) {
    event.preventDefault();

    const title = newTask.trim();
    if (!title) {
      return;
    }

    const task = {
      id: Date.now(),
      title,
      done: false
    };

    setTasks([task, ...tasks]);
    setNewTask("");
  }

  function toggleTask(taskId) {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  function clearDoneTasks() {
    setTasks(tasks.filter((task) => !task.done));
    setFilter("all");
  }

  return (
    <main className="app-shell">
      <section className="workspace" aria-labelledby="app-title">
        <div className="masthead">
          <div>
            <p className="eyebrow">React starter project</p>
            <h1 id="app-title">Today&apos;s tasks</h1>
          </div>

          <div className="stats" aria-label="Task summary">
            <span>{activeCount} active</span>
            <span>{completedCount} done</span>
          </div>
        </div>

        <form className="task-form" onSubmit={handleSubmit}>
          <label htmlFor="task-input">New task</label>
          <div className="input-row">
            <input
              id="task-input"
              type="text"
              value={newTask}
              onChange={(event) => setNewTask(event.target.value)}
              placeholder="Example: Practice props"
            />
            <button type="submit">Add task</button>
          </div>
        </form>

        <div className="toolbar" aria-label="Task filters">
          <div className="filter-group">
            {filters.map((filterName) => (
              <button
                key={filterName}
                type="button"
                className={filter === filterName ? "selected" : ""}
                onClick={() => setFilter(filterName)}
              >
                {filterName}
              </button>
            ))}
          </div>

          <button
            className="quiet-button"
            type="button"
            onClick={clearDoneTasks}
            disabled={completedCount === 0}
          >
            Clear done
          </button>
        </div>

        {visibleTasks.length > 0 ? (
          <ul className="task-list">
            {visibleTasks.map((task) => (
              <li key={task.id} className={task.done ? "task done" : "task"}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  <span>{task.title}</span>
                </label>

                <button
                  className="delete-button"
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  aria-label={`Delete ${task.title}`}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">No tasks match this filter.</p>
        )}
      </section>
    </main>
  );
}

export default App;
