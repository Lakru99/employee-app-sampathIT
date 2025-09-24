import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import employeeService from "../services/employeeService";

export default function EmployeeForm({ isEdit }) {
  const [employee, setEmployee] = useState({
    employeeFName: "",
    employeeLName: "",
    employeeEmail: "",
    employeeSalary: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (isEdit && id) {
      employeeService.getEmployeeById(id).then((res) => {
        setEmployee(res.data);
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      employeeService.updateEmployee(employee).then(() => navigate("/"));
    } else {
      employeeService.addEmployee(employee).then(() => navigate("/"));
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-4 text-center">
            {isEdit ? "Update Employee" : "Add New Employee"}
          </h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">First Name</label>
              <input
                type="text"
                name="employeeFName"
                className="form-control"
                value={employee.employeeFName}
                onChange={handleChange}
                placeholder="Enter first name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Last Name</label>
              <input
                type="text"
                name="employeeLName"
                className="form-control"
                value={employee.employeeLName}
                onChange={handleChange}
                placeholder="Enter last name"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="employeeEmail"
                className="form-control"
                value={employee.employeeEmail}
                onChange={handleChange}
                placeholder="Enter email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Salary</label>
              <input
                type="number"
                name="employeeSalary"
                className="form-control"
                value={employee.employeeSalary}
                onChange={handleChange}
                placeholder="Enter salary"
                required
              />
            </div>

            <button type="submit" className="btn btn-success w-100">
              {isEdit ? "Update Employee" : "Add Employee"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
