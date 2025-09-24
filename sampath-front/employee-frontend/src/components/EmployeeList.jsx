import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import employeeService from "../services/employeeService";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    employeeService.getAllEmployees().then((res) => {
      setEmployees(res.data);
    });
  }, []);

  const deleteEmployee = (id) => {
    employeeService.deleteEmployee(id).then(() => {
      setEmployees(employees.filter((emp) => emp.employeeId !== id));
    });
  };

  return (
    <div className="container mt-5">
      {/* <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Employee List</h2>
        <Link to="/add" className="btn btn-primary">
          + Add Employee
        </Link>
      </div> */}

      <div className="card shadow-sm">
        <div className="card-body">
          <table className="table table-striped table-bordered">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Salary</th>
                <th style={{ width: "150px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.employeeId}>
                  <td>{emp.employeeId}</td>
                  <td>{emp.employeeFName} {emp.employeeLName}</td>
                  <td>{emp.employeeEmail}</td>
                  <td>${emp.employeeSalary}</td>
                  <td>
                    <Link
                      to={`/edit/${emp.employeeId}`}
                      className="btn btn-sm btn-warning me-2"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteEmployee(emp.employeeId)}
                      className="btn btn-sm btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center text-muted">
                    No employees found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
