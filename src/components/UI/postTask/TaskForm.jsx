import React from 'react';
import Input from '@mui/material/Input';
import MyButton from "../button/MyButton";

const TaskForm = () => {
    const [task, setTask] = React.useState({
        title: "",
        description: "",
        category: ""
    });

    return (
        <form>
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
            <MyButton >Create Task</MyButton>
        </form>
    );
};

export default TaskForm;