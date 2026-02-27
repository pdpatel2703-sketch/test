

// import React from "react";
// import { useNavigate } from "react-router-dom";
// import "./App.css";

// function Home() {
//   const navigate = useNavigate();

//   return (
//     <div className="home-bg">

//       <nav className="navbar">
//         <div className="logo">HR ADVISOR</div>
//       </nav>

//       <div className="home-container">
//         <div className="left-side">
//           <h2 className="home-title">Track Leave</h2>

//           <button className="home-btn" 
//             onClick={() => navigate("/Leav/LeaveApply")}
//           >
//             Apply Leave
//           </button>

//           <button className="home-btn"
//             onClick={() => navigate("/Leav/Employeeleavstatus")}
//           >
//             See Leave Status
//           </button>

//         </div>

//         {/* Right side (If you want later add graph) */}
//         <div className="right-side">
//           {/* <LeaveGraph /> */}
//         </div>

//       </div>

//     </div>
//   );
// }

// export default Home;

// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import "./App.css";


// import {
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider,
//   Alert,
//   Snackbar,
//   TextField,
//   Button,
// } from "@mui/material";

// import MenuIcon from "@mui/icons-material/Menu";
// import HomeIcon from "@mui/icons-material/Home";
// import PersonIcon from "@mui/icons-material/Person";
// import SchoolIcon from "@mui/icons-material/School";
// import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
// import PaymentsIcon from "@mui/icons-material/Payments";
// import HolidayVillageIcon from "@mui/icons-material/HolidayVillage";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import LogoutIcon from "@mui/icons-material/Logout";

// export default function Home() {
//   const navigate = useNavigate();

//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [username, setUsername] = useState("");
//   const [alertOpen, setAlertOpen] = useState(false);

//   const [showLeaveForm, setShowLeaveForm] = useState(false);

//   const [form, setForm] = useState({
//     leaveType: "",
//     fromDate: "",
//     toDate: "",
//     reason: "",
//   });

//   useEffect(() => {
//     const storedUser = localStorage.getItem("username");
//     if (storedUser) setUsername(storedUser);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("username");
//     setUsername("");
//     navigate("/ULogin");
//   };

//   const handleMenuClick = () => {
//     if (!username) {
//       setAlertOpen(true);
//       return;
//     }
//     setDrawerOpen(true);
//   };

//   const handleLeaveSubmit = (e) => {
//     e.preventDefault();
//     setAlertOpen(true);
//     setShowLeaveForm(false);
//   };

//   return (
//     <div className="home-main">

//       {/* ---------------- NAVBAR ---------------- */}
//       <nav className="navbar">
//         <div className="hamburger" onClick={handleMenuClick}>
//           <MenuIcon style={{ fontSize: 32, color: "white" }} />
//         </div>

//         <div className="logo">HR ADVISOR</div>

//         <div className="right-section">
//           {username ? (
//             <>
//               <span className="welcome-text">Welcome, {username}</span>
//               <button className="logout-btn" onClick={handleLogout}>Logout</button>
//             </>
//           ) : (
//             <>
//               <Link className="auth-btn" to="/URegister">Register</Link>
//               <Link className="auth-btn" to="/ULogin">Login</Link>
//             </>
//           )}
//         </div>
//       </nav>

//       {/* ---------------- DRAWER ---------------- */}
//       <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
//         <List sx={{ width: 260 }}>

//           <ListItem disablePadding>
//             <ListItemButton onClick={() => navigate("/")}>
//               <ListItemIcon><HomeIcon /></ListItemIcon>
//               <ListItemText primary="Home" />
//             </ListItemButton>
//           </ListItem>

//           <Divider />

//           <ListItem disablePadding>
//             <ListItemButton onClick={() => navigate("/Personal")}>
//               <ListItemIcon><PersonIcon /></ListItemIcon>
//               <ListItemText primary="Personal Detail" />
//             </ListItemButton>
//           </ListItem>

//           <ListItem disablePadding>
//             <ListItemButton onClick={() => navigate("/Education")}>
//               <ListItemIcon><SchoolIcon /></ListItemIcon>
//               <ListItemText primary="Education Detail" />
//             </ListItemButton>
//           </ListItem>

//           <ListItem disablePadding>
//             <ListItemButton onClick={() => navigate("/Leav")}>
//               <ListItemIcon><CalendarMonthIcon /></ListItemIcon>
//               <ListItemText primary="Leave Report" />
//             </ListItemButton>
//           </ListItem>

//           <ListItem disablePadding>
//             <ListItemButton onClick={() => navigate("/Salary")}>
//               <ListItemIcon><PaymentsIcon /></ListItemIcon>
//               <ListItemText primary="Salary Status" />
//             </ListItemButton>
//           </ListItem>

//           <ListItem disablePadding>
//             <ListItemButton onClick={() => navigate("/Holiday")}>
//               <ListItemIcon><HolidayVillageIcon /></ListItemIcon>
//               <ListItemText primary="Holiday Status" />
//             </ListItemButton>
//           </ListItem>

//           <ListItem disablePadding>
//             <ListItemButton onClick={() => navigate("/Bank")}>
//               <ListItemIcon><AccountBalanceIcon /></ListItemIcon>
//               <ListItemText primary="Bank Detail" />
//             </ListItemButton>
//           </ListItem>

//           {username && (
//             <>
//               <Divider />
//               <ListItem disablePadding>
//                 <ListItemButton onClick={handleLogout}>
//                   <ListItemIcon><LogoutIcon /></ListItemIcon>
//                   <ListItemText primary="Logout" />
//                 </ListItemButton>
//               </ListItem>
//             </>
//           )}

//         </List>
//       </Drawer>

//       {/* ---------------- ALERT ---------------- */}
//       <Snackbar
//         open={alertOpen}
//         autoHideDuration={2000}
//         onClose={() => setAlertOpen(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "right" }}
//       >
//         <Alert severity="success" variant="filled">
//           Leave Submitted Successfully!
//         </Alert>
//       </Snackbar>

//       {/* ---------------- MAIN CONTENT ---------------- */}
//       <div className="home-container">
//         {/* LEFT SIDE */}
//         <div className="left-side">
//           <h2 className="home-title">Track Leave</h2>

//           <button className="home-btn" onClick={() => setShowLeaveForm(true)}>
//             Apply Leave
//           </button>

//           <button className="home-btn" onClick={() => navigate("/Leav/Employeeleavstatus")}>
//             See Leave Status
//           </button>
//         </div>

//         {/* RIGHT SIDE FORM */}
//         <div className="right-side">
//           {showLeaveForm && (
//             <form className="leave-form" onSubmit={handleLeaveSubmit}>
//               <h3>Apply Leave</h3>

//               <TextField
//                 label="Leave Type"
//                 fullWidth
//                 required
//                 margin="dense"
//                 value={form.leaveType}
//                 onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
//               />

//               <TextField
//                 label="From Date"
//                 type="date"
//                 fullWidth
//                 required
//                 margin="dense"
//                 InputLabelProps={{ shrink: true }}
//                 value={form.fromDate}
//                 onChange={(e) => setForm({ ...form, fromDate: e.target.value })}
//               />

//               <TextField
//                 label="To Date"
//                 type="date"
//                 fullWidth
//                 required
//                 margin="dense"
//                 InputLabelProps={{ shrink: true }}
//                 value={form.toDate}
//                 onChange={(e) => setForm({ ...form, toDate: e.target.value })}
//               />

//               <TextField
//                 label="Reason"
//                 fullWidth
//                 multiline
//                 rows={2}
//                 required
//                 margin="dense"
//                 value={form.reason}
//                 onChange={(e) => setForm({ ...form, reason: e.target.value })}
//               />

//               <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
//                 Submit Leave
//               </Button>
//             </form>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Leave.css";

import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Snackbar,
  Alert,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PaymentsIcon from "@mui/icons-material/Payments";
import HolidayVillageIcon from "@mui/icons-material/HolidayVillage";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import LogoutIcon from "@mui/icons-material/Logout";

// Firebase
import { db } from "./Firebase";
import { collection, addDoc, query, where, onSnapshot } from "firebase/firestore";

export default function LeavePage() {
  const navigate = useNavigate();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [alertOpen, setAlertOpen] = useState(false);

  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [showLeaveStatus, setShowLeaveStatus] = useState(false);

  const [requests, setRequests] = useState([]);

  const [leave, setLeave] = useState({
    name: "",
    email: "",
    empId: "",
    reason: "",
    fromDate: "",
    toDate: "",
  });

  // random colors for leave status cards
  const colors = ["#ff9999", "#99ccff", "#ffcc99", "#c299ff", "#99ffcc"];

  // ----------- Load username + empId ------------ //
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    const empId = localStorage.getItem("empId");

    if (storedUser) setUsername(storedUser);

    setLeave((prev) => ({
      ...prev,
      empId: empId || "",
    }));
  }, []);

  // ----------- Logout ------------ //
  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("empId");
    navigate("/ULogin");
  };

  // ----------- Drawer Control ------------ //
  const handleMenuClick = () => {
    if (!username) {
      setAlertOpen(true);
      return;
    }
    setDrawerOpen(true);
  };

  // ----------- Input Change ------------ //
  const handleChange = (e) => {
    setLeave({ ...leave, [e.target.name]: e.target.value });
  };

  // ----------- Submit Leave ------------ //
  const sendLeaveRequest = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "leaveRequests"), {
        ...leave,
        status: "Pending",
        createdAt: new Date(),
      });

      setAlertOpen(true);
      setShowLeaveForm(false);
    } catch (err) {
      alert("Something went wrong!");
    }
  };

  // ----------- Load Leave Status ------------ //
  const loadLeaveStatus = () => {
    setShowLeaveStatus(true);
    setShowLeaveForm(false);

    const empId = localStorage.getItem("empId");

    const q = query(collection(db, "leaveRequests"), where("empId", "==", empId));

    onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        color: colors[Math.floor(Math.random() * colors.length)],
        ...doc.data(),
      }));

      setRequests(data);
    });
  };

  return (
    <div className="home-mainn">

      {/* ---------------- NAVBAR ---------------- */}
      <nav className="navbar">
        <div className="hamburger" onClick={handleMenuClick}>
          <MenuIcon style={{ fontSize: 32, color: "white" }} />
        </div>

        <div className="logo">HR ADVISOR</div>

        <div className="right-section">
          {username ? (
            <>
              <span className="welcome-text">Welcome, {username}</span>
              <button className="logout-btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="auth-btn" to="/URegister">Register</Link>
              <Link className="auth-btn" to="/ULogin">Login</Link>
            </>
          )}
        </div>
      </nav>

      {/* ---------------- DRAWER ---------------- */}
      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 260 }}>

          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/")}>
              <ListItemIcon><HomeIcon /></ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>
          </ListItem>

          <Divider />

          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/Personal")}>
              <ListItemIcon><PersonIcon /></ListItemIcon>
              <ListItemText primary="Personal Detail" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/Education")}>
              <ListItemIcon><SchoolIcon /></ListItemIcon>
              <ListItemText primary="Education Detail" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/Leav")}>
              <ListItemIcon><CalendarMonthIcon /></ListItemIcon>
              <ListItemText primary="Leave Report" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/Salary")}>
              <ListItemIcon><PaymentsIcon /></ListItemIcon>
              <ListItemText primary="Salary Status" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/Holiday")}>
              <ListItemIcon><HolidayVillageIcon /></ListItemIcon>
              <ListItemText primary="Holiday Status" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/Bank")}>
              <ListItemIcon><AccountBalanceIcon /></ListItemIcon>
              <ListItemText primary="Bank Detail" />
            </ListItemButton>
          </ListItem>

          <Divider />

          {username && (
            <ListItem disablePadding>
              <ListItemButton onClick={handleLogout}>
                <ListItemIcon><LogoutIcon /></ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          )}

        </List>
      </Drawer>

      {/* ---------------- ALERT ---------------- */}
      <Snackbar
        open={alertOpen}
        autoHideDuration={2000}
        onClose={() => setAlertOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled">
          Leave Request Submitted Successfully!
        </Alert>
      </Snackbar>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="home-container">

        {/* LEFT SIDE */}
        <div className="left-side">
          <h2 className="home-title">Track Leave</h2>

          <button
            className="home-btn"
            onClick={() => {
              setShowLeaveForm(true);
              setShowLeaveStatus(false);
            }}
          >
            Apply Leave
          </button>

          <button className="home-btn" onClick={loadLeaveStatus}>
            See Leave Status
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="right-side">

          {/* -------- WHITE FORM CARD -------- */}
          {showLeaveForm && (
            <div className="white-card">
              <h3 className="card-title">Apply Leave</h3>

              <form onSubmit={sendLeaveRequest}>
                <input name="empId" className="input-box" value={leave.empId} readOnly />

                <input name="email" className="input-box" placeholder="Email" value={leave.email} onChange={handleChange} required />

                <input name="name" className="input-box" placeholder="Name" value={leave.name} onChange={handleChange} required />

                <input name="reason" className="input-box" placeholder="Reason for Leave" onChange={handleChange} required />

                <input name="fromDate" className="input-box" type="date" onChange={handleChange} required />

                <input name="toDate" className="input-box" type="date" onChange={handleChange} required />

                <button className="submit-btn" type="submit">Send Request</button>
              </form>
            </div>
          )}

          {/* -------- MULTI-COLOR STATUS CARDS -------- */}
          {showLeaveStatus && (
            
            <div className="leave-status-container">
              <h3>My Leave Status</h3>

              {requests.length === 0 ? (
                <p>No leave request found.</p>
              ) : (
                requests.map((req) => (
                  <div
                    className="color-card"
                    key={req.id}
                    style={{ backgroundColor: req.color }}
                  >
                    <p><strong>Name:</strong> {req.name}</p>
                    <p><strong>Reason:</strong> {req.reason}</p>
                    <p><strong>From:</strong> {req.fromDate}</p>
                    <p><strong>To:</strong> {req.toDate}</p>

                    <p>
                      <strong>Status:</strong>{" "}
                      <span className={
                        req.status === "Approved"
                          ? "status-approved"
                          : req.status === "Rejected"
                            ? "status-rejected"
                            : "status-pending"
                      }>
                        {req.status}
                      </span>
                    </p>
                  </div>
                ))
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
