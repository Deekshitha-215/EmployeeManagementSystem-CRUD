import React, { useEffect, useState } from "react";
import { FaEdit, FaTrashAlt, FaEye } from "react-icons/fa";
import EmployeeService from "../services/EmployeeService";
import ReportModal from "./ReportModal";
import "../styles/EmployeeList.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);

    const [employee, setEmployee] = useState({
        employeeId: "",
        name: "",
        designation: "",
        department: "",
        salary: ""
    });

    const [isEditing, setIsEditing] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showReportModal, setShowReportModal] = useState(false);

    useEffect(() => {
        loadEmployees();
    }, []);

    const loadEmployees = () => {
        EmployeeService.getEmployees()
            .then((res) => {
                setEmployees(res.data);
            })
            .catch((err) => console.log(err));
    };

    const handleChange = (e) => {
        setEmployee({
            ...employee,
            [e.target.name]: e.target.value
        });
    };

    const clearForm = () => {
        setEmployee({
            employeeId: "",
            name: "",
            designation: "",
            department: "",
            salary: ""
        });

        setIsEditing(false);
    };

    const saveEmployee = (e) => {

        e.preventDefault();

        if (isEditing) {

            EmployeeService.updateEmployee(employee.employeeId, employee)
                .then(() => {

                    alert("Employee Updated Successfully");

                    loadEmployees();
                    clearForm();

                })
                .catch((err) => {
                    console.log(err);
                    alert("Update Failed");
                });

        } else {

            EmployeeService.addEmployee(employee)
                .then(() => {

                    alert("Employee Added Successfully");

                    loadEmployees();
                    clearForm();

                })
                .catch((err) => {
                    console.log(err);
                    alert("Add Failed");
                });

        }

    };

    const editEmployee = (emp) => {

        setEmployee({
            employeeId: emp.employeeId,
            name: emp.name,
            designation: emp.designation,
            department: emp.department,
            salary: emp.salary
        });

        setIsEditing(true);

    };
    const viewEmployee = (emp) => {

        setSelectedEmployee(emp);

    };
    const deleteEmployee = (id) => {

    const confirmDelete = window.confirm(
        "Are you sure you want to delete this employee?"
    );

    if (confirmDelete) {

        EmployeeService.deleteEmployee(id)
            .then(() => {

                alert("Employee Deleted Successfully");

                loadEmployees();

            })
            .catch((err) => {

                console.log(err);
                alert("Delete Failed");

            });

        }

    };
    const generatePDF = (department) => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.setTextColor(30, 58, 138);
    doc.text("Employee Management System", 14, 20);

    doc.setFontSize(14);
    doc.setTextColor(80, 80, 80);
    doc.text("Employee Report", 14, 30);
    const reportEmployees =
    department === "All"
        ? filteredEmployees
        : filteredEmployees.filter(
              (emp) => emp.department === department
          );

    autoTable(doc, {

        startY: 40,

        head: [[
            "ID",
            "Name",
            "Designation",
            "Department",
            "Salary"
        ]],

        body: reportEmployees.map(emp => [

            emp.employeeId,
            emp.name,
            emp.designation,
            emp.department,
            "Rs. " + Number(emp.salary).toLocaleString("en-IN")

        ]),

        styles: {

            fontSize: 10

        },

        headStyles: {

            fillColor: [37, 99, 235]

        }

    });

    const today = new Date();

    doc.setFontSize(10);

    doc.text(
        "Generated on : " + today.toLocaleString(),
        14,
        doc.lastAutoTable.finalY + 15
    );
    const reportInfo = {
        department: department,
        date: new Date().toLocaleDateString(),
        time: new Date().toLocaleTimeString()
    };

    localStorage.setItem(
        "lastReport",
        JSON.stringify(reportInfo)
    );

    doc.save(
        `Employee_Report_${new Date().toLocaleDateString().replace(/\//g, "-")}.pdf`
    );

};
    const filteredEmployees = employees.filter((emp) => {

    const matchesSearch =
        emp.employeeId.toString().includes(searchTerm) ||
        emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesDepartment =
        departmentFilter === "All" ||
        emp.department === departmentFilter;

    return matchesSearch && matchesDepartment;

    });

    return (

        <>

            <div className="container">

                <div className="summary">

                    <div className="summary-card">

                        <h3>Total Employees</h3>

                        <h2>{employees.length}</h2>

                    </div>

                    <div className="summary-card">

                        <h3>Status</h3>

                        <h2>{isEditing ? "Editing" : "Ready"}</h2>

                    </div>

                </div>

                <div className="page-header">

                    <h2>Employee Management System</h2>

                    <button
                        className="pdf-btn"
                        onClick={() => setShowReportModal(true)}
                        disabled={filteredEmployees.length===0}
                    >
                        📄 Download Report
                    </button>

                </div>

                <form onSubmit={saveEmployee}>

                    <input
                        type="number"
                        name="employeeId"
                        placeholder="Employee ID"
                        value={employee.employeeId}
                        onChange={handleChange}
                        readOnly={isEditing}
                        required
                    />

                    <input
                        type="text"
                        name="name"
                        placeholder="Employee Name"
                        value={employee.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="designation"
                        placeholder="Designation"
                        value={employee.designation}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="department"
                        placeholder="Department"
                        value={employee.department}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="salary"
                        placeholder="Salary"
                        value={employee.salary}
                        onChange={handleChange}
                        required
                    />

                    <button
                        type="submit"
                        className={isEditing ? "update-btn" : "add-btn"}
                    >
                        {isEditing ? "Update Employee" : "Add Employee"}
                    </button>

                </form>

                <div className="search-container">

                    <input
                        type="text"
                        placeholder="🔍 Search by Employee ID, Name, Designation or Department..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-box"
                    />

                </div>

                <div className="filter-container">

                    <label><b>Department :</b></label>

                    <select
                        value={departmentFilter}
                        onChange={(e) => setDepartmentFilter(e.target.value)}
                        className="department-filter"
                    >
                        <option value="All">All Departments</option>
                        <option value="IT">IT</option>
                        <option value="Finance">Finance</option>
                        <option value="Cyber Security">Cyber Security</option>
                    </select>

                </div>

                <table>

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Designation</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {filteredEmployees.length > 0 ? (

                            filteredEmployees.map((emp) => (

                                <tr key={emp.employeeId}>

                                    <td>{emp.employeeId}</td>
                                    <td>{emp.name}</td>
                                    <td>{emp.designation}</td>
                                    <td>{emp.department}</td>
                                    <td>₹ {emp.salary}</td>

                                    <td>
                                        <button
                                            type="button"
                                            className="view-btn"
                                            onClick={() => viewEmployee(emp)}
                                        >
                                            <FaEye /> View
                                        </button>

                                        <button
                                            type="button"
                                            className="edit-btn"
                                            onClick={() => editEmployee(emp)}
                                        >
                                        <>
                                            <FaEdit /> Edit
                                        </>
                                        </button>

                                        <button
                                            type="button"
                                            className="delete-btn"
                                            onClick={() => deleteEmployee(emp.employeeId)}
                                        >
                                            <FaTrashAlt /> Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td colSpan="6">
                                    No Employees Found
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>
            {selectedEmployee && (

    <div className="modal-overlay">

        <div className="modal">

            <h2>Employee Details</h2>

            <p><b>Employee ID:</b> {selectedEmployee.employeeId}</p>

            <p><b>Name:</b> {selectedEmployee.name}</p>

            <p><b>Designation:</b> {selectedEmployee.designation}</p>

            <p><b>Department:</b> {selectedEmployee.department}</p>

            <p><b>Salary:</b> ₹ {selectedEmployee.salary}</p>

            <button
                className="close-btn"
                onClick={() => setSelectedEmployee(null)}
            >
                Close
            </button>

        </div>

    </div>

)}
{showReportModal && (

    <ReportModal

        onClose={() => setShowReportModal(false)}

        onDownload={(department) => {

            generatePDF(department);

            setShowReportModal(false);

        }}

    />

)}

        </>

    );

}

export default EmployeeList;