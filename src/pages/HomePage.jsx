import React, {useEffect, useState} from 'react';
import './css/homePage.css'
import '../components/UI/optionBar/optionBar.css'
import UserCard from "../components/UI/userCard/UserCard";
import OptionBar from "../components/UI/optionBar/OptionBar";
import MyTasks from "../components/UI/myTasks/MyTasks";

const HomePage = ({navigate}) => {
    const [homeNavigate, setHomeNavigate] = useState('myTasks');


    useEffect(() => {
        checkAuth()
    }, [])

    const checkAuth = async () => {
        try {
            const response = await fetch('http://localhost:8000/api/me',  {
                credentials: "include"
            });
            if (!response.ok) {
                navigate('auth');
            }
        }catch (error) {
            console.log(error)
        }
    }


    return (
        <div className="homePage">
            <div className="leftBar">
                <UserCard />
                <OptionBar />
            </div>
            {homeNavigate === 'myTasks' && (
                <MyTasks/>
            )}

        </div>
    );
};

export default HomePage;