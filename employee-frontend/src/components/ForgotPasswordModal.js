import React, { useState } from "react";
import "../styles/ForgotPassword.css";

function ForgotPasswordModal({ onClose }) {

    const [data, setData] = useState({
        username: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        setData({
            ...data,
            [e.target.name]: e.target.value
        });

    };

    const resetPassword = () => {

        if (data.password !== data.confirmPassword) {

            alert("Passwords do not match");
            return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const index = users.findIndex(
            user => user.username === data.username
        );

        if (index === -1) {

            alert("Username not found");
            return;

        }

        users[index].password = data.password;

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        // Update current user if this user is logged in
        const currentUser = JSON.parse(localStorage.getItem("user"));

        if (currentUser && currentUser.username === data.username) {

            currentUser.password = data.password;

            localStorage.setItem(
                "user",
                JSON.stringify(currentUser)
            );

        }

        alert("Password Reset Successfully");

        onClose();

    };

    return (

        <div className="modal-overlay">

            <div className="forgot-modal">

                <h2>Reset Password</h2>

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={data.username}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="New Password"
                    value={data.password}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={data.confirmPassword}
                    onChange={handleChange}
                />

                <button onClick={resetPassword}>
                    Reset Password
                </button>

                <button
                    className="cancel-btn"
                    onClick={onClose}
                >
                    Cancel
                </button>

            </div>

        </div>

    );

}

export default ForgotPasswordModal;