import React from 'react';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

const OptionBar = () => {
    return (
        <div className={"optionBar"}>
            <div className={"option"}>
                <div className={"optionIcon"}>
                    <TaskAltIcon sx={{height: "45px", width: "45px", color: "#1F1B24"}} />
                </div>
                <div className={"optionName"}>
                    Task
                </div>
            </div>
            <div className={"option"}>
                <div className={"optionIcon"}>
                    <TaskAltIcon sx={{height: "45px", width: "45px", color: "#1F1B24"}} />
                </div>
                <div className={"optionName"}>
                    Task
                </div>
            </div>
        </div>
    );
};

export default OptionBar;