import React from 'react';
import './css/authPage.css'
import AuthForm from '../components/AuthForm'

const AuthPage = ({navigate}) => {
    return (
        <div className="AuthPage">
            <AuthForm navigate={navigate}/>

        </div>
    );
};

export default AuthPage;