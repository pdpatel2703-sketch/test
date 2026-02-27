
import React, { useState, useEffect } from "react";
import "./App.css";
import { db } from "./Firebase";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
} from "firebase/firestore";

function SalaryManage() {
  const [employees, setEmployees] = useState([]);
  const [filteredEmp, setFilteredEmp] = useState([]);

  const departments = [
    "HR",
    "IT",
    "Marketing",
    "Finance",
    "Development",
    "Design",
    "Sales",
  ];

  const [form, setForm] = useState({
    department: "",
    employee: "",
    employeeId: "",   // ⭐️ NEW FIELD
    basicSalary: "",
    allowances: "",
    deductions: "",
    netSalary: "",
    payDate: "",
  });

  // 🔹 Fetch all employees from Firestore
  useEffect(() => {
    const fetchEmployees = async () => {
      const snapshot = await getDocs(collection(db, "employees"));
      const empList = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setEmployees(empList);
    };
    fetchEmployees();
  }, []);

  // 🔹 Filter employees by department
  const handleDeptChange = (e) => {
    const dept = e.target.value;
    setForm({ ...form, department: dept, employee: "", employeeId: "" });

    const filtered = employees.filter((emp) => emp.department === dept);
    setFilteredEmp(filtered);
  };

  // 🔹 Auto calculate salary
  const handleChange = (e) => {
    const { name, value } = e.target;
    let updated = { ...form, [name]: value };

    const b = parseFloat(updated.basicSalary) || 0;
    const a = parseFloat(updated.allowances) || 0;
    const d = parseFloat(updated.deductions) || 0;

    updated.netSalary = b + a - d;
    setForm(updated);
  };

  // 🔥 CHECK SALARY ALREADY GIVEN THIS MONTH
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.employee || !form.payDate || !form.employeeId) {
      alert("All fields are required including Employee ID!");
      return;
    }

    const month = form.payDate.substring(0, 7);

    const salaryQuery = query(
      collection(db, "salary"),
      where("employee", "==", form.employee),
      where("month", "==", month)
    );

    const snapshot = await getDocs(salaryQuery);

    if (!snapshot.empty) {
      alert("Salary already provided for this month!");
      return;
    }

    const salaryData = {
      ...form,
      month: month,
      createdAt: new Date(),
    };

    await addDoc(collection(db, "salary"), salaryData);

    alert("Salary Saved Successfully! ✔");

    setForm({
      department: "",
      employee: "",
      employeeId: "",
      basicSalary: "",
      allowances: "",
      deductions: "",
      netSalary: "",
      payDate: "",
    });
    setFilteredEmp([]);
  };

  return (
    <div className="salary-admin-container">
      <div className="navbar">
        <h3 className="emp">Welcome, Admin</h3>
        {/* <button className="logout-btn">Logout</button> */}
      </div>

      <h2>Manage Employee Salary</h2>

      <form className="salary-card" onSubmit={handleSubmit}>
        <div className="row">
          {/* Department */}
          <div className="field">
            <label>Department</label>
            <select value={form.department} onChange={handleDeptChange}>
              <option value="">Select Department</option>
              {departments.map((d, i) => (
                <option key={i} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          {/* Employee */}
          <div className="field">
            <label>Employee</label>
            <select
              name="employee"
              value={form.employee}
              onChange={handleChange}
            >
              <option value="">Select Employee</option>

              {form.department !== "" && filteredEmp.length === 0 ? (
                <option disabled>No employees found</option>
              ) : (
                filteredEmp.map((emp) => (
                  <option key={emp.id} value={emp.name}>
                    {emp.name}
                  </option>
                ))
              )}
            </select>
          </div>
        </div>

        {/* ⭐ NEW EMPLOYEE ID FIELD */}
        <div className="row">
          <div className="field">
            <label>Employee ID</label>
            <input
              type="text"
              name="employeeId"
              placeholder="Enter Employee ID"
              value={form.employeeId}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Salary fields */}
        <div className="row">
          <div className="field">
            <label>Basic Salary</label>
            <input
              type="number"
              name="basicSalary"
              value={form.basicSalary}
              onChange={handleChange}
            />
          </div>
          <div className="field">
            <label>Allowances</label>
            <input
              type="number"
              name="allowances"
              value={form.allowances}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="row">
          <div className="field">
            <label>Deductions</label>
            <input
              type="number"
              name="deductions"
              value={form.deductions}
              onChange={handleChange}
            />
          </div>
          <div className="field">
            <label>Net Salary</label>
            <input
              type="number"
              name="netSalary"
              value={form.netSalary}
              readOnly
              style={{ background: "#eee" }}
            />
          </div>
        </div>

        {/* Pay date */}
        <div className="row">
          <div className="field">
            <label>Pay Date</label>
            <input
              type="date"
              name="payDate"
              value={form.payDate}
              onChange={handleChange}
            />
          </div>
        </div>

        <button className="save-btn">Save Salary</button>
      </form>
    </div>
  );
}

export default SalaryManage;
