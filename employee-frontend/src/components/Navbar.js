import React from "react";
import {
    FaHome,
    FaUsers,
    FaChartBar,
    FaFilePdf,
    FaUser,
    FaSignOutAlt
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {

        localStorage.removeItem("user");

        navigate("/");

    };

    return (

        <div className="sidebar">

            <h2 className="logo">
                Employee Management System
            </h2>

            <ul>

                <li onClick={() => navigate("/dashboard")}>
                    <FaHome /> Dashboard
                </li>

                <li onClick={() => navigate("/employees")}>
                    <FaUsers /> Employees
                </li>

                <li onClick={() => navigate("/reports")}>
                    <FaFilePdf /> Reports
                </li>

                <li onClick={() => navigate("/profile")}>
                    <FaUser /> Profile
                </li>

                <li onClick={logout}>
                    <FaSignOutAlt /> Logout
                </li>

            </ul>

        </div>

    );

}

export default Navbar;