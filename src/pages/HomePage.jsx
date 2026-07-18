import React, {useEffect} from 'react';
import './css/homePage.css'
import '../components/UI/optionBar/optionBar.css'
import UserCard from "../components/UI/userCard/UserCard";
import OptionBar from "../components/UI/optionBar/OptionBar";
import Main from "../components/UI/main/Main";

const HomePage = ({navigate}) => {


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
            <Main />
        </div>
    );
};

export default HomePage;