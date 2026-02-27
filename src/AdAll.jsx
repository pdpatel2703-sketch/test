





import React, { useState, useEffect } from "react";
import "./App.css";
import { db } from "./Firebase";
import {
  collection,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";

function AdminDashboard() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    empId: "",
    doj: "",
    dob: "",
    department:"",
    photo:"",
  });
  const [editId, setEditId] = useState(null);

  // Load Employees from Firebase
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "employees"), (snapshot) => {
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setEmployees(list);
    });

    return () => unsub();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add / Update Employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.phone || !form.empId || !form.doj || !form.dob || !form.department) {
      alert("Please fill all fields!");
      return;
    }

    try {
      if (editId) {
        await updateDoc(doc(db, "employees", editId), form);
        alert("Employee updated!");
        setEditId(null);
      } else {
        await addDoc(collection(db, "employees"), form);
        alert("Employee added!");
      }

      setForm({
        name: "",
        email: "",
        phone: "",
        empId: "",
        doj: "",
        dob: "",
        department:"",
        photo:"",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  // Edit
  const handleEdit = (emp) => {
    setForm(emp);
    setEditId(emp.id);
  };

  // Delete
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await deleteDoc(doc(db, "employees", id));
    }
  };

  return (
    <div className="mar">
      <div className="dashboard-container">
        {/* <h2>Admin Dashboard</h2> */}

        <form className="employee-form" onSubmit={handleSubmit}>
  <div className="form-row">
    <div className="form-group">
      <label>Name</label>
      <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter Name" />
    </div>

    <div className="form-group">
      <label>Email</label>
      <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter Email" />
    </div>
  </div>

  <div className="form-row">
    <div className="form-group">
      <label>Phone</label>
      <input type="text" name="phone" value={form.phone} onChange={handleChange} placeholder="Enter Phone" />
    </div>

    <div className="form-group">
      <label>Employee ID</label>
      <input type="text" name="empId" value={form.empId} onChange={handleChange} placeholder="Enter Employee ID" />
    </div>
  </div>

  <div className="form-row">
    <div className="form-group">
      <label>Date of Joining</label>
      <input type="date" name="doj" value={form.doj} onChange={handleChange} />
    </div>

    <div className="form-group">
      <label>Date of Birth</label>
      <input type="date" name="dob" value={form.dob} onChange={handleChange} />
    </div>
  </div>

  {/* ⭐ ADD THIS (Department Field) */}
  <div className="form-row">
    <div className="form-group">
      <label>Department</label>
      <select
        name="department"
        value={form.department}
        onChange={handleChange}
      >
        <option value="">Select Department</option>
        <option value="HR">HR</option>
        <option value="Sales">Sales</option>
        <option value="Marketing">Marketing</option>
        <option value="Finance">Finance</option>
        <option value="IT">IT</option>
        <option value="Development">Development</option>
        <option value="Design">Design</option>
        <option value="Support">Support</option>
        <option value="Management">Management</option>
      </select>
    </div>
  </div>

  <button type="submit" className="submit-btn">
    {editId ? "Update Employee" : "Add Employee"}
  </button>
</form>

      </div>

      <div className="mar">
        <div>
        <h3 className="employee">Employee List</h3></div>

        <div className="marr">
          <table className="employee-table">
            <thead>
              <tr>
                {/* <th>Photo</th> */}
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Emp ID</th>
                <th>DOJ</th>
                <th>DOB</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.length > 0 ? (
                employees.map((emp) => (
                  <tr key={emp.id}>
                    {/* <td>{emp.photo}</td> */}
                    <td>{emp.name}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone}</td>
                    <td>{emp.empId}</td>
                    <td>{emp.doj}</td>
                    <td>{emp.dob}</td>
                    <td>{emp.department}</td>
                    <td>
                      <button className="update-btn" onClick={() => handleEdit(emp)}>Update</button>
                      <button className="delete-btn" onClick={() => handleDelete(emp.id)}>Delete</button>
                    </td>
                  </tr>
                ))
              ) : (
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




