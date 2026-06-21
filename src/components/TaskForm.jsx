import { useState } from "react";

function TaskForm({ addTask }) {
    const [task, setTask] = useState("");

    const handleAddTask = () => {
        if (task.trim() === "") return;

        addTask(task);
        setTask("");
    };

    return (
        <div>
            <input 
            type="text"
            placeholder="Enter Task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={(e) => {
                if(e.key === "Enter"){
                    handleAddTask();
                }
            }}
            />

            <button onClick={handleAddTask}>
                Add Task
            </button>
        </div>
    );
}
export default TaskForm;