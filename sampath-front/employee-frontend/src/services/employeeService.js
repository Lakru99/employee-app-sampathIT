import api from "../api";

const getAllEmployees = () => {
  return api.get("/get-all");
};

const getEmployeeById = (id) => {
  return api.get(`/get-employee/${id}`);
};

const addEmployee = (employee) => {
  return api.post("/add-employee", employee);
};

const updateEmployee = (employee) => {
  return api.put("/update-employee", employee);
};

const deleteEmployee = (id) => {
  return api.delete(`/delete-employee/${id}`);
};

export default {
  getAllEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
};