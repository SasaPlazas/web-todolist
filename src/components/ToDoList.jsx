import React, { useState } from "react";
import './ToDoList.css';

function ToDoList() {
  const [tasks, setTasks] = useState([]); 
  const [newTask, setNewTask] = useState("");
  const [priority, setPriority] = useState("Media"); 
  const [filterPriority, setFilterPriority] = useState("All"); 

  function handleInputChange(event) {
    setNewTask(event.target.value);
  }

  function handlePriorityChange(event) {
    setPriority(event.target.value);
  }

  function handleFilterChange(event) {
    setFilterPriority(event.target.value);
  }

  function addTask() {
    if (newTask.trim() !== "") {
      setTasks([...tasks, { text: newTask, priority }]);
      setNewTask("");
      setPriority("Media");
    }
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  function tasksFilter() {
    if (filterPriority === "All") {
      return tasks;
    }
    return tasks.filter((task) => task.priority === filterPriority);
  }

  return (
    <div className="to-do-list">
      <h1>To-Do-List</h1>

      <div className="filter-container">
        <label>Prioridad: </label>
        <select value={filterPriority} onChange={handleFilterChange}>
            <option value="All">All</option>
            <option value="Alta">Alta</option>
            <option value="Media">Media</option>
            <option value="Baja">Baja</option>
        </select>
      </div>

      <div className="input-container">
        <input
            type="text"
            placeholder="Enter a task..."
            value={newTask}
            onChange={handleInputChange}
        />

        <select value={priority} onChange={handlePriorityChange}>
          <option value="Alta">Alta</option>
          <option value="Media">Media</option>
          <option value="Baja">Baja</option>
        </select>

        <button className="add-button" onClick={addTask}>
          Add
        </button>
      </div>

      <ol>
        {tasksFilter().map((task, index) => (
          <li key={index}>
            <input
              type="checkbox"
              id={`check-task-${index}`}
              name={`check-task-${index}`}
            />
            <span className="text">
              {task.text}
              <button
                className={`just-priority ${task.priority.toLowerCase()}`}
              >
                {task.priority}
              </button>
            </span>
            <button className="delete-button" onClick={() => deleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default ToDoList;
