import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import EmployeeService from "../services/EmployeeService";
import "../styles/Report.css";

function Reports() {

    const [employees, setEmployees] = useState([]);
    const reportInfo = JSON.parse(localStorage.getItem("lastReport"));

    useEffect(() => {
        EmployeeService.getEmployees()
            .then((res) => {
                setEmployees(res.data);
            })
            .catch((err) => console.log(err));
    }, []);

    const totalEmployees = employees.length;

    const itEmployees =
        employees.filter(emp => emp.department === "IT").length;

    const financeEmployees =
        employees.filter(emp => emp.department === "Finance").length;

    const cyberEmployees =
        employees.filter(emp => emp.department === "Cyber Security").length;

    return (

        <>

            <Navbar />

            <div className="dashboard">

                <Header />

                <div className="reports-container">

                    <h2>Reports Dashboard</h2>

                    <div className="report-cards">

                        <div className="report-card">
                            <h3>Total Employees</h3>
                            <h1>{totalEmployees}</h1>
                        </div>

                        <div className="report-card">
                            <h3>IT</h3>
                            <h1>{itEmployees}</h1>
                        </div>

                        <div className="report-card">
                            <h3>Finance</h3>
                            <h1>{financeEmployees}</h1>
                        </div>

                        <div className="report-card">
                            <h3>Cyber Security</h3>
                            <h1>{cyberEmployees}</h1>
                        </div>

                    </div>

                    <div className="last-report">

                        <h2>Last Report Generated</h2>

                        {reportInfo ? (

                            <div>

                                <p><b>Department :</b> {reportInfo.department}</p>

                                <p><b>Date :</b> {reportInfo.date}</p>

                                <p><b>Time :</b> {reportInfo.time}</p>

                            </div>

                        ) : (

                            <p>No report generated yet.</p>

                        )}

                    </div>

                </div>

            </div>

        </>

    );

}

export default Reports;