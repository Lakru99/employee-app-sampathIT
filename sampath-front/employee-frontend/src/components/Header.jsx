import { Link } from "react-router-dom";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">EmployeeApp</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Employee List</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/add">Add Employee</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}