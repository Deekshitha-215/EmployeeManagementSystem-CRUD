import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/SignUp.css";

function SignUp() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        fullName: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });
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

    const register = (e) => {

        e.preventDefault();

        if (user.password !== user.confirmPassword) {

            alert("Passwords do not match");
            return;

        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const existingUser = users.find(
            (u) => u.username === user.username
        );

        if (existingUser) {

            alert("Username already exists");
            return;

        }

        users.push({
            fullName: user.fullName,
            username: user.username,
            email: user.email,
            phone: user.phone,
            password: user.password
        });

        localStorage.setItem("users", JSON.stringify(users));

        alert("Account Created Successfully");

        navigate("/");

    };

    return (

        <div className="signup-container">

            <div className="signup-card">

                <h1>Employee Management System</h1>

                <h3>Create Account</h3>

                <form onSubmit={register}>

                    <div className="signup-grid">

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={user.fullName}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="username"
                            placeholder="Username"
                            value={user.username}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={user.email}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={user.phone}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={user.password}
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            value={user.confirmPassword}
                            onChange={handleChange}
                            required
                        />

                    </div>

                    <button type="submit">
                        Create Account
                   </button>

                </form>

                <p className="login-link">

                    Already have an account?

                    <span onClick={() => navigate("/")}>
                        Login
                    </span>

                </p>

            </div>

        </div>

    );

}

export default SignUp;