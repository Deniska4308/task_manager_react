import React from 'react';
import Input from '@mui/material/Input';
import MyButton from "../button/MyButton";

const TaskForm = ({addTask, style}) => {
    const [task, setTask] = React.useState({
        title: "",
        description: "",
        category: ""
    });

    const postTask = async (e) => {
        e.preventDefault();
        const data = {
            title: task.title,
            description: task.description === "" ? null : task.description,
            category: task.category === "" ? null : task.category,
        }
        try {
            const response = await fetch("http://localhost:8000/me/task", {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify(data)
            })
            const responseData = await response.json();
            if(!response.ok) {
                throw new Error(responseData.detail || "Something went wrong");
            }
            console.log("Successful post task: ", responseData);
            setTask({
                title: "",
                description: "",
                category: ""
            })
            addTask(responseData);
        }catch(error) {
            console.log(error);
        }
    }

    return (
        <form style={style}>
            <h4>Post Task</h4>
            <Input
                required
                placeholder="Title"
                fullWidth={true}
                value={task.title}
                onChange={(e) => setTask({ ...task, title: e.target.value })}
            />
            <Input
                placeholder="Description"
                fullWidth={true}
                value={task.description}
                onChange={(e) => setTask({ ...task, description: e.target.value })}
            />
            <Input
                placeholder="Category"
                fullWidth={true}
                value={task.category}
                onChange={(e) => setTask({ ...task, category: e.target.value })}
            />
            <MyButton onClick={postTask}>Create Task</MyButton>
        </form>
    );
};

export default TaskForm;