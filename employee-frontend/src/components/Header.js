import React from "react";
import "../styles/Header.css";
import DarkMode from "./DarkMode";

function Header() {

    const user = JSON.parse(localStorage.getItem("user"));

    return (

        <div className="header">

            <div>

                <h2>Employee Management System</h2>

                <p>Manage your employees efficiently</p>

            </div>

            <div className="header-right">

                <DarkMode />

                <div className="admin">
                    👤 {user ? user.fullName : "Admin"}
                </div>

            </div>

        </div>

    );

}

export default Header;