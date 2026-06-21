import { useState } from "react";
import TaskForm from "./components/TaskForm";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const addTask = (newTask) => {
    setTasks([
      ...tasks,
      {
        text: newTask,
        completed: false,
      },
    ]);  
  };
  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter(
      (_, index) => index !== indexToDelete
    );

    setTasks(updatedTasks);

  };

  const toggleComplete = (indexToToggle) => {
    const updatedTasks = tasks.map((task, index) => {
      if(index === indexToToggle) {
        return {
          ...task,
          completed: !task.completed,
        };
      }
      return task;
    });
    
    setTasks(updatedTasks);
  };
  
        const filteredTasks = tasks.filter((task) => {
          if(filter === "active"){
            return !task.completed;
          }
          if(filter === "completed"){
            return task.completed;
          }
          return true;
        });


  return (
    <div>
      <h1>Smart Task Manager</h1>

      <TaskForm addTask={addTask}/>

      <h2>Tasks</h2>
      <p>Total Tasks: {tasks.length}</p>
      <p>Active Tasks: {tasks.filter(task => !task.completed).length}</p>
      <p>Completed Tasks: {tasks.filter(task => !task.completed).length}</p>
      <button onClick={() => setFilter("all")}>
        All
      </button>
      <button onClick={() => setFilter("active")}>
        Active
      </button>
      <button onClick={() => setFilter("completed")}>
        Completed
      </button>

      {filteredTasks.length === 0 && (
        <p>No tasks found</p>
      )}
      <ul>
        {filteredTasks.map((task, index) => (
          <li key={task.id}>
            <span className={task.completed ? "completed" : ""}>
              {task.text}
            </span>
          <button onClick={() => toggleComplete(index)}>
             {task.completed ? "Undo" : "Complete"}
          </button>

          <button onClick={() => deleteTask(index)}>
            Delete
          </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default App;