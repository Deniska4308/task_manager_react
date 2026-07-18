import "./css/userList.css"
import {useEffect, useState} from "react";
import "./UserItem"
import UserItem from "./UserItem";
import MyButton from "./UI/button/MyButton";

const UserList = () => {
    const [users, setUsers] = useState([])
    const [skip, setSkip] = useState(0);
    const [limit, setLimit] = useState(4);
    const [page, setPage] = useState(1);
    const [usersCount, setUserCount] = useState(0);

    const getPageCount = () => {
        if(usersCount % limit === 0){
            return usersCount / limit
        }
        else {
            return Math.floor(usersCount / limit + 1);
        }
    }

    const next = () => {
        if(page < getPageCount()) {
            setSkip(skip + limit);
            setPage(page + 1);
        }
    }
    const prev = () => {
        if(page >= 2){
            setSkip(skip - limit);
            setPage(page - 1);
        }
    }



    useEffect(() => {
        async function getData() {
            try {
                const response = await fetch(`http://127.0.0.1:8000/api/users_list?skip=${skip}&limit=${limit}`);
                if (!response.ok) {
                    throw new Error(`Response status: ${response.status}`);
                }

                const result = await response.json();
                setUsers([...result.items]);
                setUserCount(result.userCount);
            } catch (error) {
                console.error(error.message);
            }
        }
        getData();

    }, [limit, skip]);


    return (
        <div className="userList">
            <div className="title"></div>
            {users.length === 0 ? (
                <h2 style={{textAlign: "center"}}>No users found.</h2>
            ) :(
                users.map((user, index) => (
                    <UserItem key={user.id} user={user} />
                ))
            )}
            <div className="userListNav">
                <MyButton onClick={prev}>Минула</MyButton>
                <p>{page} з {getPageCount()}</p>
                <MyButton onClick={next}>Наступна</MyButton>
            </div>
        </div>
    );
};

export default UserList;