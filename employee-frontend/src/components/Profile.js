import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import "../styles/Profile.css";

function Profile() {
    const [profile, setProfile] = useState({

        fullName: "",

        username: "",

        email: "",

        phone: "",

        password: "",

        confirmPassword: ""

    });
    useEffect(() => {

        const loggedUser = JSON.parse(localStorage.getItem("user"));

        if (loggedUser) {

            setProfile({

                fullName: loggedUser.fullName,
  
                username: loggedUser.username,

                email: loggedUser.email,

                phone: loggedUser.phone,

                password: loggedUser.password,

                confirmPassword: loggedUser.password

            });

        }

    }, []);
    const handleChange = (e) => {

        setProfile({

            ...profile,

            [e.target.name]: e.target.value

        });

    };
    const saveProfile = () => {

        if (profile.password !== profile.confirmPassword) {

            alert("Passwords do not match");
            return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        const index = users.findIndex(
            user => user.username === profile.username
        );

        if (index === -1) {

            alert("User not found");
            return;

        }

        users[index] = {

            ...users[index],

            fullName: profile.fullName,

            email: profile.email,

            phone: profile.phone,

            password: profile.password

        };

        localStorage.setItem(
            "users",
            JSON.stringify(users)
        );

        localStorage.setItem(
            "user",
            JSON.stringify(users[index])
        );

        alert("Profile Updated Successfully");

    };

    return (

        <>

            <Navbar />

            <div className="dashboard">

                <Header />

                <div className="profile-container">

                    <div className="profile-card">

                        <h2>My Profile</h2>

                        <label>Full Name</label>

                        <input
                            type="text"
                            name="fullName"
                            value={profile.fullName}
                            onChange={handleChange}
                        />

                        <label>Email</label>

                        <input
                            type="email"
                            name="email"
                            value={profile.email}
                            onChange={handleChange}
                        />

                        <label>Phone Number</label>

                        <input
                            type="text"
                            name="phone"
                            value={profile.phone}
                            onChange={handleChange}
                        />

                        <label>New Password</label>

                        <input
                            type="password"
                            name="password"
                            value={profile.password}
                            onChange={handleChange}
                        />

                        <label>Confirm Password</label>

                        <input
                            type="password"
                            name="confirmPassword"
                            value={profile.confirmPassword}
                            onChange={handleChange}
                        />

                       <button
                            className="save-btn"
                            onClick={saveProfile}
                        >
                            Save Changes
                        </button>

                    </div>

                </div>

            </div>

        </>

    );

}

export default Profile;