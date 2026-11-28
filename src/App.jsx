import { useState } from "react";
import "./App.css";
function App() {
  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("tasks")) || [];
  });
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");
  function addTask() {
    if (input.trim() === "") return;
    const newTask = {
      id: Date.now(),
      name: input,
      completed: false
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
    setInput("");
  }
  function toggleTask(id) {
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  }
  function deleteTask(id) {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  }
  const filteredTasks = tasks.filter(task => {
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });
  const completed = tasks.filter(task => task.completed).length;
  return (
    <div className="container">
      <h1>My Task Manager</h1>
      <p className="subtitle">Organize your day, one task at a time.</p>
      <div className="stats">
        <div>
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>
        <div>
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>
        <div>
          <h2>{tasks.length - completed}</h2>
          <p>Pending</p>
        </div>
      </div>
      <div className="add-section">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") addTask();
          }} />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="filters">
        {["All", "Pending", "Completed"].map(option => (
          <button
            className={filter === option ? "active" : ""}
            onClick={() => setFilter(option)}
            key={option} >
            {option}
          </button>
        ))}
      </div>
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <p className="empty">No tasks available.</p>
        ) : (
          filteredTasks.map(task => (
            <div className="task" key={task.id}>
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}/>
                <span className={task.completed ? "done" : ""}>
                  {task.name}
                </span>
              </label>
              <button
                className="delete"
                onClick={() => deleteTask(task.id)}> Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
export default App;
