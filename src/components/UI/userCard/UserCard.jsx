import React, {useEffect, useState} from 'react';
import RoleIcon from "../RoleIcon";
import './userCard.css'
import theme from "../../../themes/theme";

const UserCard = () => {
    const [userInfo, setUserInfo] = useState({
        id: '',
        username: "",
        role: "",
        email: "",
        created_at: "",
        user_avatar: ""
    });

    useEffect(() => {
        async function fetchData() {
            try {
                const response = await fetch(`http://localhost:8000/api/me`, {credentials: "include"});
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }
                const result = await response.json();
                setUserInfo(result);

            }catch (error) {
                console.error(error);
            }
        }
        fetchData();
    }, [])

    return (
        <div className="userHeader">
            <div className="userImg">
                <img className="userImg" src={`http://127.0.0.1:8000/avatar/defaults/${userInfo.user_avatar}`} />
            </div>
            <div className="userinfo">
                <p style={{fontSize: '17px', fontWeight: 500}}>
                    {userInfo.username}
                    <span style={{color: theme.palette.text.secondary}}>{`       [ID: ${userInfo.id}]`}</span>
                </p>
                <div style={{display: "flex"}}>
                    <RoleIcon role={userInfo.role} />
                </div>
            </div>
        </div>
    );
};

export default UserCard;