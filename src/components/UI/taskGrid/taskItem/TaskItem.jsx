import React from 'react';
import './taskItem.css'

const TaskItem = ({task, remove}) => {


    return (
        <div className="taskItem">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <div className="taskItemFooter">
                <div><span>{task.category}</span></div>
                <div className='taskAction'>
                    <button>done</button>
                    <button>edit</button>
                    <button onClick={() => {remove(task)}} >delete</button>
                </div>
            </div>
        </div>
    );
};

export default TaskItem;