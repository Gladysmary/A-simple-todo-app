import React, { useState, useEffect } from "react";
import "./Input.css";

function Input() {
    const [inputs, setInputs] = useState("");
    const [tasks, setTasks] = useState(() => {
        const saved = localStorage.getItem("tasks");
        return saved ? JSON.parse(saved) : [];
    });
    const [editingId, setEditingId] = useState(null);
    const [editingText, setEditingText] = useState("");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);
    
    const handleChange = (e) => {
       setInputs(e.target.value);
    }
    const addTask = () => {
        if (inputs.trim() === "") return;
            setTasks([...tasks, { id: Date.now(), text: inputs }]);
            setInputs("");
    }
    const deleteTask = (id) => {
        setTasks(tasks.filter(t => t.id !== id));
    }
    const startEditing = (task) => {
        setEditingId(task.id);
        setEditingText(task.text);
    };
    const saveEdit = (id) => {
        setTasks(tasks.map(task => 
            task.id === id ? { ...task, text: editingText } : task
        ));
        setEditingId(null);
        setEditingText("");
    };
    return(
        <div>

            <div className="todo-container">
                <h1>My To-Do App</h1>

                <div className="input-section">
                    <input 
                        placeholder="Enter your task"
                        value={inputs}
                        onChange={handleChange}
                        onKeyDown={(e) => {
                            if(e.key === "Enter") {
                                addTask();
                            }
                        }}
                    />
                    
                      
                        <button onClick={addTask}> ADD </button>
                </div>

                  <ul>
                            {tasks.map(task => (
                                <li key={task.id}>
                                    {editingId === task.id ? (
                                        <>
                                            <input
                                            value={editingText}
                                            onChange={(e) =>
                                setEditingText(e.target.value)}
                                            />
                                            <button onClick={() => saveEdit(task.id)}>Save</button>
                                            <button onClick={() => setEditingId(null)}>Cancel</button>
                                            
                                        </>
                                    ) : (
                                        <>
                                            {task.text}
                                            <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete❌</button>
                                            <button onClick={() => startEditing(task)}>Edit🖊</button>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>

            </div>


        </div>
    );
}
export default Input;