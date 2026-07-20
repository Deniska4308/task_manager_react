import React, {useEffect, useState} from 'react';
import './mainApp.css'
import TaskGrid from "../taskGrid/TaskGrid";
import TaskForm from "../postTask/TaskForm";

const Main = () => {
    const [tasks, setTasks] = useState([]);
    const [skip, setSkip] = useState(0);
    const [limit, setLimit] = useState(10);

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(`http://localhost:8000/me/task?skip=${skip}&limit=${limit}`, {
                    credentials: "include"
                });
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }

                const result = await response.json();
                setTasks([...result]);

            }catch (error) {
                console.log(error);
            }
        }
        fetchData();
    }, [skip, limit]);

    const addTask = (newTask) => {
        setTasks([...tasks, newTask]);
    }

    const deleteTask = async (task) => {
        try {
            const response = await fetch(`http://localhost:8000/me/task?eid=${task.id}`, {
                credentials: "include",
                method: 'DELETE'
            })
            if (response.status === 200) {
                setTasks(tasks.filter(t => t.id !== task.id))
            } else {
                console.error(`Error deleting task: ${task.id}`)
            }

        }catch (error) {
            console.log(error);
        }

    }


    return (
        <div className="mainApp">
            <TaskForm addTask={addTask} />
            <TaskGrid remove={deleteTask} tasks={tasks} />
        </div>
    );
};

export default Main;