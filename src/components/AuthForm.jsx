import React, {useState} from 'react';
import "./css/auth.css"
import Stack from "@mui/material/Stack";
import TextField from '@mui/material/TextField';
import SubButton from '@mui/material/Button';
import theme from "../themes/theme";

const AuthForm = ({register, navigate}) => {
    const [isRegister, setIsRegister] = useState(register);
    const [formData, setFormData] = useState({
        email: "",
        username: "Deniska4308",
        password: "Deniska4308",
        confirmPassword: "",
    });
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    }

    const swapAuth = () => {
        setIsRegister(!isRegister);
    }

    const authRequest = async (e) => {
        e.preventDefault();
        const body = isRegister ? {
            username: formData.username,
            email: formData.email === '' ? null : formData.email,
            password: formData.password,
        } : {
            username: formData.username,
            password: formData.password,
        };
        console.log(body);
        try {
            if(isRegister && formData.password !== formData.confirmPassword) {
                throw new Error("Паролі не співпадають");
            }
            if (!formData.username.trim()) {
                throw new Error("Введіть username");
            }

            if (!formData.password.trim()) {
                throw new Error("Введіть пароль");
            }
            const response = await fetch(`http://localhost:8000/api/${isRegister ? "register" : "login"}`, {
                method: 'POST',
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify(body)

            })
            const data = await response.json();
            if(!response.ok) {
                throw new Error(data.detail || "Something went wrong");
            }
            console.log('Успішний реквест: ', data);
            setFormData({
                email: "",
                username: "",
                password: "",
                confirmPassword: "",
            });
            setError("");
            navigate("home");
        }catch (error) {
            setError(error.message);
        }

    }

    return (
        <div className="auth" style={{color: theme.palette.text.primary}}>
            <h1 style={{textAlign: "center"}}>{isRegister ? "Register" : "Login"}</h1>
            <form>
                <Stack spacing={2}>
                    {isRegister && (
                        <TextField name="email"
                                   onChange={handleChange}
                                   value={formData.email}
                                   id="outlined-basic"
                                   label="Email"
                                   variant="outlined" />
                    )}
                    <TextField name="username"
                               onChange={handleChange}
                               value={formData.username}
                               required={true}
                               id="outlined-basic"
                               label={isRegister ? "Username" : "Username/Email"}
                               variant="outlined" />

                    <TextField name="password"
                               onChange={handleChange}
                               value={formData.password}
                               id="outlined-basic"
                               required={true}
                               type="password"
                               label="Password"
                               variant="outlined" />
                    {isRegister && (
                        <TextField name="confirmPassword"
                                   onChange={handleChange}
                                   value={formData.confirmPassword}
                                   required={true}
                                   type="password"
                                   id="outlined-basic"
                                   label="Comfirm password"
                                   variant="outlined" />
                    )}
                </Stack>
                <SubButton onClick={authRequest} style={{margin: '15px 0 5px 0', backgroundColor: theme.palette.secondary.light}}>{isRegister ? "Register" : "Login"}</SubButton>
            </form>
            {
                error ? <p style={{color: theme.palette.error.main, margin: "5px 0"}}>{error}</p>
                    : null
            }
            <div className="infoFooter">
                {
                    isRegister ? <p style={{color: theme.palette.text.secondary}}>Уже є акаунт? <span onClick={swapAuth} className="link">Увійти</span></p> :
                        <p style={{color: theme.palette.text.secondary}}>Ще немає акаунта? <span onClick={swapAuth} className="link">Реєстрація</span></p>
                }
            </div>
        </div>
    );
};

export default AuthForm;