import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import EmployeeList from "./components/EmployeeList";
import EmployeeForm from "./components/EmployeeForm";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Header />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<EmployeeList />} />
          <Route path="/add" element={<EmployeeForm isEdit={false} />} />
          <Route path="/edit/:id" element={<EmployeeForm isEdit={true} />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
