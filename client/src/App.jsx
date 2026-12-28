import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch tasks from backend
  async function loadTasks() {
    try {
      const response = await fetch("/tasks");

      if (!response.ok) {
        throw new Error("Unable to load tasks");
      }

      const data = await response.json();
      setTasks(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  // Add task
  async function addTask(e) {
    e.preventDefault();

    try {
      setError("");

      const response = await fetch("/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setTasks(prev => [...prev, data]);
      setTitle("");

    } catch (err) {
      setError(err.message);
    }
  }

  // Update status using task ID
  async function changeStatus(id, status) {
    try {
      setError("");

      const response = await fetch(`/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
      });

      const updated = await response.json();

      if (!response.ok) {
        throw new Error(updated.error);
      }

      setTasks(prev =>
        prev.map(task =>
          task.id === id ? updated : task
        )
      );

    } catch (err) {
      setError(err.message);
    }
  }

  // Reverse list
  function reverseTasks() {
    setTasks(prev => [...prev].reverse());
  }

  // Delete task
  async function deleteTask(id) {
    try {
      setError("");

      const response = await fetch(`/tasks/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to delete task");
      }

      setTasks(prev =>
        prev.filter(task => task.id !== id)
      );

    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <h2>Loading tasks...</h2>;

  return (
    <div className="container">

      <h1 className="page-title">My Task Board</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter task title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <button type="submit">Add Task</button>
      </form>

      <button onClick={reverseTasks}>
        Reverse List
      </button>

      {error && <p className="error">{error}</p>}

      <div className="task-list">

        {tasks.map(task => (
          <div className="task-card" key={task.id}>

            <h3>{task.title}</h3>

            <p>Task ID: {task.id}</p>

            <p>Created: {task.created_at}</p>

            <select
              value={task.status}
              onChange={e =>
                changeStatus(task.id, e.target.value)
              }
            >
              <option>To do</option>
              <option>In progress</option>
              <option>Done</option>
            </select>

            <button onClick={() => deleteTask(task.id)}>
              Delete
            </button>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;