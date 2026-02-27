//  // src/ULogin.jsx
// import React from "react";
// import "./App.css";

// function Adeshboard() {
//   // Example employee data (you can replace this with API or state)
//   const employees = [
//     { id: 1, name: "Aarav", department: "HR" },
//     { id: 2, name: "Priya", department: "IT" },
//     { id: 3, name: "Karan", department: "Finance" },
//     { id: 4, name: "Neha", department: "IT" },
//     { id: 5, name: "Ravi", department: "Marketing" },
//     { id: 6, name: "Isha", department: "Finance" },
//     { id: 7, name: "Rohit", department: "HR" },
//     { id: 8, name: "Tina", department: "Marketing" },
//     { id: 9, name: "Arjun", department: "IT" },
//     { id: 10, name: "Pooja", department: "IT" },
//   ];

//   // Group employees by department
//   const departmentCount = employees.reduce((acc, emp) => {
//     acc[emp.department] = (acc[emp.department] || 0) + 1;
//     return acc;
//   }, {});

//   return (
//     <div className="adeshboard-container">
//       <h1>Department Wise Employee List 👥</h1>
//       <table className="dept-table">
//         <thead>
//           <tr>
//             <th>Department</th>
//             <th>Number of Employees</th>
//           </tr>
//         </thead>
//         <tbody>
//           {Object.entries(departmentCount).map(([dept, count]) => (
//             <tr key={dept}>
//               <td>{dept}</td>
//               <td>{count}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default Adeshboard;
// src/Adeshboard.jsx






// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import { collection, onSnapshot } from "firebase/firestore";
// import "./App.css";

// function Adeshboard() {
//   const [employees, setEmployees] = useState([]);

//   // Load employees from Firebase
//   useEffect(() => {
//     const unsub = onSnapshot(collection(db, "employees"), (snapshot) => {
//       const list = snapshot.docs.map((doc) => ({
//         id: doc.id,
//         ...doc.data(),
//       }));
//       setEmployees(list);
//     });

//     return () => unsub();
//   }, []);

//   // Group by department
//   const departmentCount = employees.reduce((acc, emp) => {
//     if (emp.department) {
//       acc[emp.department] = (acc[emp.department] || 0) + 1;
//     }
//     return acc;
//   }, {});

//   return (
//     <div className="adeshboard-container">
//       <h1>Department Wise Employee List 👥</h1>

//       <table className="dept-table">
//         <thead>
//           <tr>
//             <th>Department</th>
//             <th>Number of Employees</th>
//           </tr>
//         </thead>

//         <tbody>
//           {Object.entries(departmentCount).map(([dept, count]) => (
//             <tr key={dept}>
//               <td>{dept}</td>
//               <td>{count}</td>
//             </tr>
//           ))}

//           {/* If no employees */}
//           {employees.length === 0 && (
//             <tr>
//               <td colSpan="2" style={{ textAlign: "center", color: "#888" }}>
//                 No employees found.
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//     </div>
//   );
// }

// export default Adeshboard;



import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import { collection, onSnapshot } from "firebase/firestore";
import "./App.css";

function Adeshboard() {
  const [employees, setEmployees] = useState([]);

  // Department List (Fixed)
  const departments = [
    "HR",
    "Sales",
    "Marketing",
    "Finance",
    "IT",
    "Development",
    "Design",
    "Support",
    "Management",
  ];

  // Load employees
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

  // Create department count with default "0"
  const departmentCount = departments.reduce((acc, dept) => {
    acc[dept] = employees.filter((e) => e.department === dept).length;
    return acc;
  }, {});

  return (
    <div className="adeshboard-container">
      <div className="navbar">
          <h3 className="emp">Welcome, Admin</h3>
          {/* <button className="logout-btn">Logout</button> */}
        </div>
      <center><h1>Department Wise Employee List 👥</h1></center>

      <table className="dept-table">
        <thead>
          <tr>
            <th>Department</th>
            <th>Number of Employees</th>
          </tr>
        </thead>

        <tbody>
          {departments.map((dept) => (
            <tr key={dept}>
              <td>{dept}</td>
              <td>{departmentCount[dept]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Adeshboard;
