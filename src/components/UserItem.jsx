import React from 'react';
import "./css/userList.css"


const UserItem = (props) => {
    return (
        <div key={props.user.id} className="userItem">
            <div style={{width: "100%"}}>
                <h2 style={{textAlign: 'center'}}>{props.user.username} [ID: {props.user.id}]</h2>
                <div className="userInfo">
                    <code>ID юзера: {props.user.id}</code>
                    <code>Назначена роль: {props.user.role}</code>
                    <code>Пошта: {props.user.email}</code>
                    <code><i>{props.user.created_at}</i></code>
                </div>
            </div>
        </div>
    );
};

export default UserItem;