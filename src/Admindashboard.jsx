

// import React, { useEffect, useState } from "react";
// import "./App.css";
// import { useNavigate } from "react-router-dom";
// import { collection, getDocs } from "firebase/firestore";
// import { db, auth } from "./Firebase"; // 👈 auth added
// import { signOut } from "firebase/auth";

// function AdminDashboard() {
//   const navigate = useNavigate();

//   // ------------------ FETCH STATES ------------------
//   const [totalEmployees, setTotalEmployees] = useState(0);
//   const [totalDepartments, setTotalDepartments] = useState(0);
//   const [notificationCount, setNotificationCount] = useState(0);

//   const [leaveApplied, setLeaveApplied] = useState(0);
//   const [leaveApproved, setLeaveApproved] = useState(0);
//   const [leavePending, setLeavePending] = useState(0);
//   const [leaveRejected, setLeaveRejected] = useState(0);

//   // ------------------ FETCH NOTIFICATIONS ------------------
//   const fetchNotifications = async () => {
//     const snap = await getDocs(collection(db, "notifications"));

//     let unread = 0;
//     snap.forEach((doc) => {
//       if (!doc.data().seen) unread++;
//     });

//     setNotificationCount(unread);
//   };

//   // ------------------ FETCH FIREBASE DATA ------------------
//   useEffect(() => {
//     fetchEmployees();
//     fetchDepartments();
//     fetchLeaves();
//     fetchNotifications();
//   }, []);

//   const fetchEmployees = async () => {
//     const snap = await getDocs(collection(db, "employees"));
//     setTotalEmployees(snap.size);
//   };

//   const fetchDepartments = async () => {
//     const snap = await getDocs(collection(db, "employees"));
//     const deptSet = new Set();

//     snap.forEach((doc) => {
//       const data = doc.data();
//       if (data.department) {
//         deptSet.add(data.department);
//       }
//     });

//     setTotalDepartments(deptSet.size);
//   };

//   const fetchLeaves = async () => {
//     const snap = await getDocs(collection(db, "leaveRequests"));

//     let applied = snap.size;
//     let approved = 0;
//     let pending = 0;
//     let rejected = 0;

//     snap.forEach((doc) => {
//       const data = doc.data();
//       if (data.status === "Approved") approved++;
//       if (data.status === "Pending") pending++;
//       if (data.status === "Rejected") rejected++;
//     });

//     setLeaveApplied(applied);
//     setLeaveApproved(approved);
//     setLeavePending(pending);
//     setLeaveRejected(rejected);
//   };

//   // ------------------ LOGOUT FUNCTION ------------------
//   const handleLogout = async () => {
//     try {
//       await signOut(auth); // Firebase logout
//       navigate("/admin"); // Redirect to login page
//     } catch (error) {
//       console.error("Logout Error:", error);
//     }
//   };

//   // ------------------ NAVIGATION ------------------
//   const goToemployee = () => navigate("/admin/Admindashboard/Aemployee");
//   const goTodepartment = () =>
//     navigate("/admin/Admindashboard/Adepartment");
//   const goToleaves = () => navigate("/admin/Admindashboard/Aleaves");
//   const goTosalary = () => navigate("/admin/Admindashboard/Asalary");
//   const goTosetting = () => navigate("/admin/Admindashboard/Asetting");

//   return (
//     <div className="admin-container">
//       <div className="admar">
//         <aside className="sidebar">
//           <ul className="menu">
//             <li onClick={goToemployee}>Employee</li>
//             <li onClick={goTodepartment}>Departments</li>
//             <li onClick={goToleaves}>Leaves</li>
//             <li onClick={goTosalary}>Salary</li>
//             <li onClick={goTosetting}>Holiday</li>
//           </ul>
//         </aside>
//       </div>

//       {/* Main Content */}
//       <main className="main-content">
//         <div className="nnavbar">
//           <h3 className="emp">Welcome, Admin</h3>

//           {/* LOGOUT BUTTON */}
//           <button className="logout-btn" onClick={handleLogout}>
//             Logout
//           </button>
//         </div>

//         {/* Dashboard Overview */}
//         <div className="aadmar">
//           <div className="dashboard">
//             <h2>Dashboard Overview</h2>

//             <div className="overview-cards">
//               <div className="card yellow">
//                 <p>Total Employees</p>
//                 <h3>{totalEmployees}</h3>
//               </div>

//               <div className="card blue">
//                 <p>Total Departments</p>
//                 <h3>{totalDepartments}</h3>
//               </div>

//               <div className="card red">
//                 <p>Monthly Pay</p>
//                 <h3>$2500</h3>
//               </div>

//               <div className="card purple">
//                 <p>Notifications</p>
//                 <h3>{notificationCount}</h3>
//               </div>
//             </div>

//             {/* Leave Overview Section */}
//             <h2>Leave Details</h2>

//             <div className="leave-cards">
//               <div className="card teal">
//                 <p>Leave Applied</p>
//                 <h3>{leaveApplied}</h3>
//               </div>

//               <div className="card green">
//                 <p>Leave Approved</p>
//                 <h3>{leaveApproved}</h3>
//               </div>

//               <div className="card orange">
//                 <p>Leave Pending</p>
//                 <h3>{leavePending}</h3>
//               </div>

//               <div className="card red">
//                 <p>Leave Rejected</p>
//                 <h3>{leaveRejected}</h3>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }

// export default AdminDashboard;
import React, { useEffect, useState } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore"; // <-- where added
import { db, auth } from "./Firebase";
import { signOut } from "firebase/auth";

function AdminDashboard() {
  const navigate = useNavigate();

  // ------------------ FETCH STATES ------------------
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalDepartments, setTotalDepartments] = useState(0);
  const [notificationCount, setNotificationCount] = useState(0);

  const [leaveApplied, setLeaveApplied] = useState(0);
  const [leaveApproved, setLeaveApproved] = useState(0);
  const [leavePending, setLeavePending] = useState(0);
  const [leaveRejected, setLeaveRejected] = useState(0);

  const [monthlyPay, setMonthlyPay] = useState(0); // ⭐ ADDED

  // ------------------ FETCH NOTIFICATIONS ------------------
  const fetchNotifications = async () => {
    const snap = await getDocs(collection(db, "notifications"));

    let unread = 0;
    snap.forEach((doc) => {
      if (!doc.data().seen) unread++;
    });

    setNotificationCount(unread);
  };

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
    fetchLeaves();
    fetchNotifications();
    fetchMonthlyPay(); // ⭐ ADDED
  }, []);

  const fetchEmployees = async () => {
    const snap = await getDocs(collection(db, "employees"));
    setTotalEmployees(snap.size);
  };

  const fetchDepartments = async () => {
    const snap = await getDocs(collection(db, "employees"));
    const deptSet = new Set();

    snap.forEach((doc) => {
      const data = doc.data();
      if (data.department) deptSet.add(data.department);
    });

    setTotalDepartments(deptSet.size);
  };

  const fetchLeaves = async () => {
    const snap = await getDocs(collection(db, "leaveRequests"));

    let applied = snap.size;
    let approved = 0;
    let pending = 0;
    let rejected = 0;

    snap.forEach((doc) => {
      const data = doc.data();
      if (data.status === "Approved") approved++;
      if (data.status === "Pending") pending++;
      if (data.status === "Rejected") rejected++;
    });

    setLeaveApplied(applied);
    setLeaveApproved(approved);
    setLeavePending(pending);
    setLeaveRejected(rejected);
  };

  // ------------------ ⭐ FETCH MONTHLY PAY FROM FIREBASE ------------------
  const fetchMonthlyPay = async () => {
    const today = new Date();
    const month = today.toISOString().slice(0, 7); // YYYY-MM format

    const salaryQuery = query(
      collection(db, "salary"),
      where("month", "==", month) // month field must exist in Firestore
    );

    const snap = await getDocs(salaryQuery);

    let total = 0;
    snap.forEach((doc) => {
      total += Number(doc.data().netSalary || 0);
    });

    setMonthlyPay(total);
  };

  // ------------------ LOGOUT FUNCTION ------------------
  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/admin");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  // ------------------ NAVIGATION ------------------
  const goToemployee = () => navigate("/admin/Admindashboard/Aemployee");
  const goTodepartment = () =>
    navigate("/admin/Admindashboard/Adepartment");
  const goToleaves = () => navigate("/admin/Admindashboard/Aleaves");
  const goTosalary = () => navigate("/admin/Admindashboard/Asalary");
  const goTosetting = () => navigate("/admin/Admindashboard/Asetting");

  return (
    <div className="admin-container">
      <div className="admar">
        <aside className="sidebar">
          <ul className="menu">
            <li onClick={goToemployee}>Employee</li>
            <li onClick={goTodepartment}>Departments</li>
            <li onClick={goToleaves}>Leaves</li>
            <li onClick={goTosalary}>Salary</li>
            <li onClick={goTosetting}>Holiday</li>
          </ul>
        </aside>
      </div>

      {/* Main Content */}
      <main className="main-content">
        <div className="nnavbar">
          <h3 className="emp">Welcome, Admin</h3>

          {/* LOGOUT BUTTON */}
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>

        {/* Dashboard Overview */}
        <div className="aadmar">
          <div className="dashboard">
            <h2>Dashboard Overview</h2>

            <div className="overview-cards">
              <div className="card yellow">
                <p>Total Employees</p>
                <h3>{totalEmployees}</h3>
              </div>

              <div className="card blue">
                <p>Total Departments</p>
                <h3>{totalDepartments}</h3>
              </div>

              {/* ⭐ MONTHLY PAY IS NOW DYNAMIC */}
              <div className="card red">
                <p>Monthly Pay</p>
                <h3>{monthlyPay}</h3>
              </div>

              <div className="card purple">
                <p>Notifications</p>
                <h3>{notificationCount}</h3>
              </div>
            </div>

            {/* Leave Overview Section */}
            <h2>Leave Details</h2>

            <div className="leave-cards">
              <div className="card teal">
                <p>Leave Applied</p>
                <h3>{leaveApplied}</h3>
              </div>

              <div className="card green">
                <p>Leave Approved</p>
                <h3>{leaveApproved}</h3>
              </div>

              <div className="card orange">
                <p>Leave Pending</p>
                <h3>{leavePending}</h3>
              </div>

              <div className="card red">
                <p>Leave Rejected</p>
                <h3>{leaveRejected}</h3>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;
