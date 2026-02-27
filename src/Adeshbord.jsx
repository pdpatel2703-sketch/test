import React, { useState } from "react";
import "./App.css";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    empId: "",
    doj: "",
    dob: "",
  });
  const [editIndex, setEditIndex] = useState(null);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle add or update
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.empId || !form.doj || !form.dob) {
      alert("Please fill all fields!");
      return;
    }

    if (editIndex !== null) {
      // Update existing record
      const updatedEmployees = [...employees];
      updatedEmployees[editIndex] = form;
      setEmployees(updatedEmployees);
      setEditIndex(null);
      alert("Employee details updated successfully!");
    } else {
      // Add new record
      setEmployees([...employees, form]);
      alert("Employee added successfully!");
    }

    setForm({ name: "", email: "", phone: "", empId: "", doj: "", dob: "" });
  };

  // Handle delete
  const handleDelete = (index) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const updatedList = employees.filter((_, i) => i !== index);
      setEmployees(updatedList);
    }
  };

  // Handle update click — populate form
  const handleEdit = (index) => {
    setForm(employees[index]);
    setEditIndex(index);
  };

  return (
    <div className="mar">
      <div className="dashboard-container">
        <h2>Admin Dashboard</h2>

        <form className="employee-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter Name"
              />
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter Email"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input
                type="text"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter Phone"
              />
            </div>

            <div className="form-group">
              <label>Employee ID</label>
              <input
                type="text"
                name="empId"
                value={form.empId}
                onChange={handleChange}
                placeholder="Enter Employee ID"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date of Joining</label>
              <input
                type="date"
                name="doj"
                value={form.doj}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="submit-btn">
            {editIndex !== null ? "Update Employee" : "Add Employee"}
          </button>
        </form>
      </div>

      <div className="mar">
        <h3>Employee List</h3>
        <div className="marr">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Emp ID</th>
                <th>DOJ</th>
                <th>DOB</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr key={index}>
                  <td>{emp.name}</td>
                  <td>{emp.email}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.empId}</td>
                  <td>{emp.doj}</td>
                  <td>{emp.dob}</td>
                  <td>
                    <button className="update-btn" onClick={() => handleEdit(index)}>
                      Update
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(index)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {employees.length === 0 && (
                <tr>
                  <td colSpan="7" style={{ textAlign: "center", color: "#777" }}>
                    No employees added yet.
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

export default AdminDashboard;
