

// import React, { useState } from "react";
// import { db, auth } from "./Firebase";
// import { collection, addDoc } from "firebase/firestore";
// import { useNavigate } from "react-router-dom";
// import "./App.css";

// function EmployeeLeaveApply() {
//   const navigate = useNavigate();
//   const [leave, setLeave] = useState({
//     name: "",
//     empId: "",
//     reason: "",
//     fromDate: "",
//     toDate: "",
//   });

//   const handleChange = (e) => {
//     setLeave({ ...leave, [e.target.name]: e.target.value });
//   };

//   const sendRequest = async () => {
//     try {
//       await addDoc(collection(db, "leaveRequests"), {
//         ...leave,
//         uid: auth.currentUser.uid,
//         status: "Pending",
//         createdAt: new Date(),
//       });

//       alert("Leave request sent successfully!");
//     } catch (error) {
//       alert("Something went wrong!");
//       console.log(error);
//     }
//   };

//   return (
//     <div>
//       <nav className="navbar">
//         <div className="logo">HR Management System</div>
//       </nav>
// <div className="leaveback">
//       <div className="leave-container">
//         <h2>Apply for Leave</h2>

//         <input name="name" placeholder="Name" onChange={handleChange} />
//         <input name="empId" placeholder="Employee ID" onChange={handleChange} />
//         <input name="reason" placeholder="Reason" onChange={handleChange} />
//         <input name="fromDate" type="date" onChange={handleChange} />
//         <input name="toDate" type="date" onChange={handleChange} />

//         <button onClick={sendRequest}>Send Request</button>
//       </div>
//       </div>
//     </div>
//   );
// }

// export default EmployeeLeaveApply;
import React, { useEffect, useState } from "react";
import { db, auth } from "./Firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./App.css";

function EmployeeLeaveApply() {
  const navigate = useNavigate();

  const [leave, setLeave] = useState({
    name: "",
    email: "",
    empId: "",
    reason: "",
    fromDate: "",
    toDate: "",
  });

  // ✅ Auto-fill ONLY Employee ID
  useEffect(() => {
    const savedEmpId = localStorage.getItem("empId");

    setLeave((prev) => ({
      ...prev,
      empId: savedEmpId || "",
    }));
  }, []);

  const handleChange = (e) => {
    setLeave({ ...leave, [e.target.name]: e.target.value });
  };

  const sendRequest = async () => {
    try {
      await addDoc(collection(db, "leaveRequests"), {
        ...leave,
        uid: auth.currentUser.uid,
        status: "Pending",
        createdAt: new Date(),
      });

      alert("Leave request sent successfully!");
    } catch (error) {
      alert("Something went wrong!");
      console.log(error);
    }
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">HR Management System</div>
      </nav>

      <div className="leaveback">
        <div className="leave-container">
          <h2>Apply for Leave</h2>

          {/* Only auto-filled field */}
          <input
            name="empId"
            placeholder="Employee ID"
            value={leave.empId}
            readOnly
          />

          {/* Employee manually enters Email */}
          <input
            name="email"
            placeholder="Email"
            value={leave.email}
            onChange={handleChange}
          />

          {/* Employee manually enters Name */}
          <input
            name="name"
            placeholder="Name"
            value={leave.name}
            onChange={handleChange}
          />

          {/* Reason */}
          <input
            name="reason"
            placeholder="Reason for Leave"
            onChange={handleChange}
          />

          {/* From Date */}
          <input name="fromDate" type="date" onChange={handleChange} />

          {/* To Date */}
          <input name="toDate" type="date" onChange={handleChange} />

          <button onClick={sendRequest}>Send Request</button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeLeaveApply;

