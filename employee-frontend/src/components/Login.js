import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoginService from "../services/LoginService";
import "../styles/Login.css";
import ForgotPasswordModal from "./ForgotPasswordModal";

function Login() {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        username: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showForgotModal, setShowForgotModal] = useState(false);
    useEffect(() => {

        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "dark") {
            document.body.classList.add("dark-mode");
        } else {
            document.body.classList.remove("dark-mode");
        }

    }, []);

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const login = (e) => {

    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(
        (u) =>
            u.username === user.username &&
            u.password === user.password
    );

    if (existingUser) {

        localStorage.setItem("user", JSON.stringify(existingUser));

        setError("");

        navigate("/dashboard");

        return;
    }

    LoginService.login(user)
        .then((res) => {

            if (res.data) {

                localStorage.setItem("user", JSON.stringify(res.data));

                setError("");

                navigate("/dashboard");

            } else {

                setError("Invalid Username or Password");

            }

        })
        .catch(() => {

            setError("Invalid Username or Password");

        });
    
    };


    return (

        <div className="login-container">

            <div className="login-card">

                <h1>Employee Management<br/>System</h1>

                <h3>User Login</h3>

                <form onSubmit={login}>

                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={user.username}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="Password"
                        value={user.password}
                        onChange={handleChange}
                        required
                    />

                    <div className="show-password">

                        <label className="checkbox-label">

                            <input
                                type="checkbox"
                                onChange={() => setShowPassword(!showPassword)}
                            />

                            Show Password

                        </label>

                        <span
                            className="forgot-password"
                            onClick={() => setShowForgotModal(true)}
                        >
                            Forgot Password?
                        </span>

                    </div>

                    {error && <p className="error">{error}</p>}

                    <button type="submit">
                        Login
                    </button>
                    <div className="signup-section">

                        <p>Don't have an account?</p>

                        <button
                            type="button"
                            className="signup-btn"
                            onClick={() => navigate("/signup")}
                        >
                            Create Account
                        </button>

                    </div>

                </form>

            </div>
            {showForgotModal && (

                <ForgotPasswordModal
                    onClose={() => setShowForgotModal(false)}
                />

            )}

        </div>

    );
}

export default Login;