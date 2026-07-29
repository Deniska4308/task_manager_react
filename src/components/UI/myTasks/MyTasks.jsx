import React, {useEffect, useMemo, useState} from 'react';
import './myTasks.css'
import TaskGrid from "../taskGrid/TaskGrid";
import TaskForm from "../postTask/TaskForm";
import MySelect from "../select/MySelect";

import Input from '@mui/material/Input';

const MyTasks = () => {
    const [tasks, setTasks] = useState([]);
    const [skip, setSkip] = useState(0);
    const [limit, setLimit] = useState(10);

    const [selectedSort, setSelectedSort] = useState("");
    const [searchQuery, setSearchQuery] = useState("");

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

    const sortedPosts = useMemo(() => {
        console.log("сортування зпрацювало");
        if(selectedSort) {
            if (selectedSort === "new_first") {
                return [...tasks].sort((a, b) => Date.parse(b['created_at']) - Date.parse(a['created_at']));
            }
            if (selectedSort === "old_first") {
                return [...tasks].sort((a, b) => Date.parse(a['created_at']) - Date.parse(b['created_at']));
            }
            if (selectedSort === "titleZ_A") {
                return [...tasks].sort((a, b) => b['title'].localeCompare(a['title']));
            }

            return [...tasks].sort((a, b) => a[selectedSort].localeCompare(b[selectedSort]));
        }

        return tasks;
    }, [tasks, selectedSort]);

    const sortedAndSearchedPosts = useMemo(() => {
        return sortedPosts.filter(post => post.title.toLocaleLowerCase().includes(searchQuery))
    }, [searchQuery, sortedPosts]);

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

    const sortPost = (sort) => {
        setSelectedSort(sort);
    }

    return (
        <div className="mainApp">
            <div className="panel">
                <TaskForm addTask={addTask} style={{maxWidth: '50%'}}/>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', margin: '10px 0'}}>
                <MySelect
                    options={[
                        {name: "Назві (A-Z)", value: "title"},
                        {name: "Назві (A-Z)", value: "titleZ_A"},
                        {name: "Даті (нове)", value: "new_first"},
                        {name: "Даті (старе)", value: "old_first"},
                    ]}
                    label={"Сортувати по.."}
                    value={selectedSort}
                    onChange={sortPost}

                />
                <Input
                    placeholder="Пошук"
                    value={searchQuery}
                    onChange={event => setSearchQuery(event.target.value)}
                />
            </div>
            <TaskGrid remove={deleteTask} tasks={sortedAndSearchedPosts} />
        </div>
    );
};

export default MyTasks;