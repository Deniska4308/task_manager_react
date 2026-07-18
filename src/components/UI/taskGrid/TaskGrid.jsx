import TaskItem from "../taskItem/TaskItem";
import './taskGrid.css'

const TaskGrid = ({remove, tasks}) => {

    return (
        <div className="tasksList">
            {
                tasks.map((task) => (
                    <TaskItem remove={remove} key={task.id} task={task} />
                ))
            }
        </div>
    );
};

export default TaskGrid;