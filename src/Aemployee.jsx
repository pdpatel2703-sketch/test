// import React from "react";
// import "./App.css";
// import { useNavigate } from "react-router-dom";
// function AdminDashboard() {
//   const navigate = useNavigate();
// const goToAdeshboard = () => {
//     navigate("/admin/Admindashboard/Adeshboard");
// };
// const goToemployee = () => {
//     navigate("/admin/Admindashboard/Aemployee");
// };
// const goTodepartment = () => {
//     navigate("/admin/Admindashboard/Adepartment");
// };
// const goToleaves = () => {
//     navigate("/admin/Admindashboard/Aleaves");
// };
// const goTosalary = () => {
//     navigate("/admin/Admindashboard/Asalary");
// };
// const goTosetting = () => {
//     navigate("/admin/Admindashboard/Asetting");
// };


//   return (
//     <div className="admin-container">
//       {/* Sidebar */}
//       <div className="admar">
//       <aside className="sidebar">
//         <div className="emar">
//         <h2 className="logo">Employee MS</h2>
//         <ul className="menu">
//          <li className="active" onClick={goToAdeshboard} style={{cursor: "pointer"}}>
//             Dashboard
//           </li>
//            <li className="active" onClick={goToemployee} style={{cursor: "pointer"}}>
//             Employee
//           </li>
//           <li className="active" onClick={goTodepartment} style={{cursor: "pointer"}}>
//             Departments
//           </li>
//           <li className="active" onClick={goToleaves} style={{cursor: "pointer"}}>
//             Leaves
//           </li>
//           <li className="active" onClick={goTosalary} style={{cursor: "pointer"}}>
//             Salary
//           </li>
//           <li className="active" onClick={goTosetting} style={{cursor: "pointer"}}>
//             Setting
//           </li>
          
          
//         </ul>
//         </div>
//       </aside>
//       </div>

//       {/* Main Section */}
//       <main className="main-content">
//         {/* Top Navbar */}
//         <div className="navbar">
//           <h3 className="emp">Welcome, Admin</h3>
//           <button className="logout-btn">Logout</button>
//         </div>
//         <div className="bmar">
// <button onClick={() => navigate("/admin/Admindashboard/Aemployee/All")}>All</button>
// <button onClick={() => navigate("/admin/Admindashboard/Aemployee/task")}>Task</button>
// <button onClick={() => navigate("/admin/Admindashboard/Aemployee/AdAll")}>
//   Add employee
// </button>
// </div>
//         {/* Dashboard Overview */}
       
//           {/* Leave Details */}
          
          
          
      
//       </main>
//     </div>
//   );
// }

// export default AdminDashboard;



import React, { useEffect, useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";
import { db } from "./Firebase";
import { collection, getDocs } from "firebase/firestore";

function AdminDashboard() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);

  // 🔥 FETCH EMPLOYEES FROM FIRESTORE
  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const empCollection = collection(db, "employees");
        const empSnapshot = await getDocs(empCollection);
        const empList = empSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setEmployees(empList);
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    };

    fetchEmployees();
  }, []);

  // Navigation Functions
  const goToAdeshboard = () => navigate("/admin/Admindashboard/Adeshboard");
  const goToemployee = () => navigate("/admin/Admindashboard/Aemployee");
  const goTodepartment = () => navigate("/admin/Admindashboard/Adepartment");
  const goToleaves = () => navigate("/admin/Admindashboard/Aleaves");
  const goTosalary = () => navigate("/admin/Admindashboard/Asalary");
  const goTosetting = () => navigate("/admin/Admindashboard/Asetting");

  return (
    <div className="admin-container">
      <div className="admar">
        <aside className="ee">
          <div className="emar">
            {/* <h2 className="ee">Employee MS</h2> */}
            <ul className="menu">
              {/* <li onClick={goToAdeshboard}>Dashboard</li> */}
              <li onClick={goToemployee}>Employee</li>
              <li onClick={goTodepartment}>Departments</li>
              <li onClick={goToleaves}>Leaves</li>
              <li onClick={goTosalary}>Salary</li>
              <li onClick={goTosetting}>Holiday</li>
            </ul>
          </div>
        </aside>
      </div>

      {/* Main Section */}
      <main className="main-content">
        <div className="navbar">
          <h3 className="emp">Welcome, Admin</h3>
          {/* <button className="logout-btn">Logout</button> */}
        </div>

        <div className="bmar">
          <button onClick={() => navigate("/admin/Admindashboard/Aemployee/All")}>All</button>
          <button onClick={() => navigate("/admin/Admindashboard/Aemployee/task")}>Task</button>
          <button onClick={() => navigate("/admin/Admindashboard/Aemployee/AdAll")}>
            Add employee
          </button>
        </div>

        {/* <h2>All Employee List</h2> */}

        {/* 🔥 SHOW EMPLOYEE LIST */}
        <table className="emp-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Phone</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default AdminDashboard;
