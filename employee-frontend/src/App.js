import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Dashboard from "./components/Dashboard";
import EmployeeList from "./components/EmployeeList";
import Reports from "./components/Reports";
import Profile from "./components/Profile";
import Layout from "./components/Layout";

import "./App.css";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Login />} />
                <Route path="/signup" element={<SignUp />} />

                {/* Dashboard Layout */}
                <Route element={<Layout />}>

                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route path="/employees" element={<EmployeeList />} />

                    <Route path="/reports" element={<Reports />} />

                    <Route path="/profile" element={<Profile />} />

                </Route>

                <Route path="*" element={<Navigate to="/" />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;