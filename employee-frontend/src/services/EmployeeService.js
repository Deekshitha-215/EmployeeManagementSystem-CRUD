import axios from "axios";

const BASE_URL = "http://localhost:8081/employees";

class EmployeeService {

    // Get All Employees
    getEmployees() {
        return axios.get(BASE_URL);
    }

    // Add Employee
    addEmployee(employee) {
        return axios.post(BASE_URL, employee);
    }

    // Update Employee
    updateEmployee(id, employee) {
        return axios.put(`${BASE_URL}/${id}`, employee);
    }

    // Delete Employee
    deleteEmployee(id) {
        return axios.delete(`${BASE_URL}/${id}`);
    }

    // Get Employee By ID
    getEmployeeById(id) {
        return axios.get(`${BASE_URL}/${id}`);
    }
}

export default new EmployeeService();