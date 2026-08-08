import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../services/EmployeeService";
import Navbar from "./Navbar";
import DarkMode from "./DarkMode";

import {
    FaUsers,
    FaBuilding,
    FaClock,
    FaFilePdf,
    FaArrowRight
} from "react-icons/fa";

import "../styles/Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [employeeCount, setEmployeeCount] = useState(0);
    const [departmentCount, setDepartmentCount] = useState(0);
    const [departmentStats, setDepartmentStats] = useState({});
    const [currentTime, setCurrentTime] = useState(new Date());

    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {

        loadEmployees();

        const timer = setInterval(() => {

            setCurrentTime(new Date());

        }, 1000);

        return () => clearInterval(timer);

    }, []);

    const loadEmployees = () => {

        EmployeeService.getEmployees()

            .then((res) => {

                setEmployeeCount(res.data.length);

                const departments = [
                    ...new Set(res.data.map(emp => emp.department))
                ];

                setDepartmentCount(departments.length);

                const stats = {};

                res.data.forEach(emp => {

                    stats[emp.department] = (stats[emp.department] || 0) + 1;

                });

                setDepartmentStats(stats);

            })

            .catch((err) => console.log(err));

    };

    return (

        <div>

            <Navbar />

            <div className="dashboard">

                <div className="welcome-section">

                    <div>

                        <h1>
                            Welcome, {user ? user.username : "Admin"} 👋
                        </h1>

                        <p>
                            Manage your employees efficiently.
                        </p>

                    </div>

                    <div className="time-card">

                        <FaClock size={25} />

                        <h3>{currentTime.toLocaleTimeString()}</h3>

                        <p>{currentTime.toLocaleDateString()}</p>
                        <div className="dashboard-theme">
                            <DarkMode />
                        </div>

                    </div>

                </div>

                <div className="cards">

                    <div
                        className="card"
                        onClick={() => navigate("/employees")}
                    >

                        <FaUsers size={40} />

                        <h3>Total Employees</h3>

                        <h2>{employeeCount}</h2>

                    </div>

                    <div className="card">

                        <FaBuilding size={40} />

                        <h3>Departments</h3>

                        <h2>{departmentCount}</h2>

                    </div>

                    <div
                        className="card"
                        onClick={() => navigate("/reports")}
                    >

                        <FaFilePdf size={40} />

                        <h3>Reports</h3>

                        <button>

                            Open

                            <FaArrowRight />

                        </button>

                    </div>

                </div>

                <div className="quick-actions">

                    <h2>Quick Actions</h2>

                    <button
                        onClick={() => navigate("/employees")}
                    >
                        ➕ Add / Manage Employees
                    </button>

                </div>
                <div className="department-section">

                    <h2>Employees by Department</h2>

                    <div className="department-grid">

                        {Object.entries(departmentStats).map(([dept, count]) => (

                            <div className="department-card" key={dept}>

                                <h3>{dept}</h3>

                                <h1>{count}</h1>

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;