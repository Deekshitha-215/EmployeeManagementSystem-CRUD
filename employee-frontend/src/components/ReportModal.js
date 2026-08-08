import React, { useState } from "react";
import "../styles/ReportModal.css";

function ReportModal({ onClose, onDownload }) {

    const [department, setDepartment] = useState("All");

    return (

        <div className="modal-overlay">

            <div className="report-modal">

                <h2>Download Employee Report</h2>

                <p>Select Department</p>

                <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                >

                    <option value="All">All Employees</option>
                    <option value="IT">IT</option>
                    <option value="Finance">Finance</option>
                    <option value="Cyber Security">Cyber Security</option>

                </select>

                <div className="report-buttons">

                    <button
                        className="download-btn"
                        onClick={() => onDownload(department)}
                    >
                        Download
                    </button>

                    <button
                        className="cancel-btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>

    );

}

export default ReportModal;