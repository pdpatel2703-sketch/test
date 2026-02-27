// // import React, { useState } from "react";
// // import { auth, db } from "./Firebase";
// // import { signInWithEmailAndPassword, signOut } from "firebase/auth";
// // import { collection, query, where, getDocs } from "firebase/firestore";
// // import { useNavigate } from "react-router-dom";
// // import "./App.css";

// // // Material UI
// // import { Snackbar, Alert } from "@mui/material";

// // export default function EmployeeLogin() {
// //   const navigate = useNavigate();

// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [employeeId, setEmployeeId] = useState("");

// //   // MUI Alert states
// //   const [openAlert, setOpenAlert] = useState(false);
// //   const [alertMsg, setAlertMsg] = useState("");
// //   const [alertType, setAlertType] = useState("success"); // success, error, warning

// //   const showAlert = (msg, type = "error") => {
// //     setAlertMsg(msg);
// //     setAlertType(type);
// //     setOpenAlert(true);
// //   };

// //   const login = async () => {
// //     try {
// //       // Step 1 → Firebase Auth login
// //       await signInWithEmailAndPassword(auth, email, password);

// //       // Step 2 → Fetch employee from admin database
// //       const q = query(collection(db, "employees"), where("email", "==", email));
// //       const snap = await getDocs(q);

// //       if (snap.empty) {
// //         await signOut(auth);
// //         showAlert("❌ Employee not found in Admin records! Please contact Admin.", "error");
// //         return;
// //       }

// //       const adminData = snap.docs[0].data();

// //       // Step 3 → Correct ID comparison
// //       const dbEmpId = (adminData.empId || "").toString().trim();
// //       const inputEmpId = (employeeId || "").toString().trim();

// //       if (dbEmpId !== inputEmpId) {
// //         await signOut(auth);
// //         showAlert("❌ Incorrect Employee ID! Please contact Admin.", "error");
// //         return;
// //       }

// //       // Step 4 → SUCCESS login
// //       showAlert("✅ Login Successful! Redirecting...", "success");

// //       localStorage.setItem("username", email);
// //       localStorage.setItem("empId", inputEmpId);

// //       setTimeout(() => navigate("/profile"), 1200);

// //     } catch (err) {
// //       showAlert("Login failed: " + err.message, "error");
// //     }
// //   };

// //   return (
// //     <div>
// //       {/* ================= NAVBAR ================= */}
// //       <nav className="navbar">
// //         <div className="logo">HR ADVISOR</div>
// //       </nav>

// //       {/* ================= LOGIN UI ================= */}
// //       <div className="login-container">
// //         <h2>Employee Login</h2>

// //         <input
// //           placeholder="Email"
// //           onChange={(e) => setEmail(e.target.value)}
// //         />

// //         <input
// //           placeholder="Password"
// //           type="password"
// //           onChange={(e) => setPassword(e.target.value)}
// //         />

// //         <input
// //           placeholder="Employee ID"
// //           onChange={(e) => setEmployeeId(e.target.value)}
// //         />

// //         <button onClick={login} style={{ backgroundColor: "#073b63" }}>
// //           Login
// //         </button>
// //       </div>

// //       {/* ================= MATERIAL UI ALERT ================= */}
// //       <Snackbar
// //         open={openAlert}
// //         autoHideDuration={2000}
// //         onClose={() => setOpenAlert(false)}
// //         anchorOrigin={{ vertical: "top", horizontal: "center" }}
// //       >
// //         <Alert variant="filled" severity={alertType} sx={{ width: "100%" }}>
// //           {alertMsg}
// //         </Alert>
// //       </Snackbar>
// //     </div>
// //   );
// // }


// import React, { useState, useEffect } from "react";
// import { auth, db } from "./Firebase";
// import { signInWithEmailAndPassword, signOut } from "firebase/auth";
// import { collection, query, where, getDocs } from "firebase/firestore";
// import { useNavigate, Link } from "react-router-dom";
// import "./Home.css"; // navbar & layout css
// import "./App.css";  // login css

// // ================= MATERIAL UI =================
// import {
//   Snackbar,
//   Alert,
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Divider,
// } from "@mui/material";

// // ================= ICONS =================
// import MenuIcon from "@mui/icons-material/Menu";
// import HomeIcon from "@mui/icons-material/Home";
// import PersonIcon from "@mui/icons-material/Person";
// import SchoolIcon from "@mui/icons-material/School";
// import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
// import PaymentsIcon from "@mui/icons-material/Payments";
// import HolidayVillageIcon from "@mui/icons-material/HolidayVillage";
// import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
// import LogoutIcon from "@mui/icons-material/Logout";

// export default function EmployeeLogin() {
//   const navigate = useNavigate();

//   // ================= STATES =================
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [employeeId, setEmployeeId] = useState("");

//   const [drawerOpen, setDrawerOpen] = useState(false);
//   const [username, setUsername] = useState("");

//   // Alert states
//   const [alertOpen, setAlertOpen] = useState(false);
//   const [alertMsg, setAlertMsg] = useState("");
//   const [alertType, setAlertType] = useState("success");

//   // ================= LOAD USER =================
//   useEffect(() => {
//     const user = localStorage.getItem("username");
//     if (user) setUsername(user);
//   }, []);

//   const showAlert = (msg, type) => {
//     setAlertMsg(msg);
//     setAlertType(type);
//     setAlertOpen(true);
//   };

//   // ================= LOGIN =================
//   const login = async () => {
//     try {
//       await signInWithEmailAndPassword(auth, email, password);

//       const q = query(collection(db, "employees"), where("email", "==", email));
//       const snap = await getDocs(q);

//       if (snap.empty) {
//         await signOut(auth);
//         showAlert("Employee not found. Please contact Admin.", "error");
//         return;
//       }

//       const adminData = snap.docs[0].data();
//       const dbEmpId = (adminData.empId || "").toString().trim();
//       const inputEmpId = employeeId.toString().trim();

//       if (dbEmpId !== inputEmpId) {
//         await signOut(auth);
//         showAlert("Incorrect Employee ID.", "error");
//         return;
//       }

//       localStorage.setItem("username", email);
//       localStorage.setItem("empId", inputEmpId);

//       showAlert("Login Successful! Redirecting...", "success");

//       setTimeout(() => navigate("/profile"), 1200);

//     } catch (err) {
//       showAlert(err.message, "error");
//     }
//   };

//   // ================= LOGOUT =================
//   const handleLogout = () => {
//     localStorage.clear();
//     setUsername("");
//     navigate("/ULogin");
//   };

//   return (
//     <div>

//       {/* ================= NAVBAR ================= */}
//       <nav className="navbar">

//         <div className="hamburger" onClick={() => setDrawerOpen(true)}>
//           <MenuIcon style={{ fontSize: 32, color: "white" }} />
//         </div>

//         <div className="logo">HR ADVISOR</div>

//         <div className="right-section">
//           {username ? (
//             <>
//               <span className="welcome-text">{username}</span>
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

//       {/* ================= DRAWER ================= */}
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

//       {/* ================= LOGIN FORM ================= */}
//       <div className="login-container">
//         <h2>Employee Login</h2>

//         <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//         <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
//         <input placeholder="Employee ID" onChange={(e) => setEmployeeId(e.target.value)} />

//         <button onClick={login} style={{ backgroundColor: "#073b63" }}>
//           Login
//         </button>
//       </div>

//       {/* ================= MUI ALERT ================= */}
//       <Snackbar
//         open={alertOpen}
//         autoHideDuration={2500}
//         onClose={() => setAlertOpen(false)}
//         anchorOrigin={{ vertical: "top", horizontal: "right" }}
//       >
//         <Alert severity={alertType} variant="filled" sx={{ fontSize: 14 }}>
//           {alertMsg}
//         </Alert>
//       </Snackbar>

//     </div>
//   );
// }


import React, { useState, useEffect } from "react";
import { auth, db } from "./Firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import "./Home.css";
import "./App.css";

// ================= MATERIAL UI =================
import {
  Snackbar,
  Alert,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  TextField,
  IconButton,
  InputAdornment,
} from "@mui/material";

// ================= ICONS =================
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from "@mui/icons-material/School";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PaymentsIcon from "@mui/icons-material/Payments";
import HolidayVillageIcon from "@mui/icons-material/HolidayVillage";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import LogoutIcon from "@mui/icons-material/Logout";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function EmployeeLogin() {
  const navigate = useNavigate();

  // ================= STATES =================
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [employeeId, setEmployeeId] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [username, setUsername] = useState("");

  // Alert states
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("success");

  // ================= LOAD USER =================
  useEffect(() => {
    const user = localStorage.getItem("username");
    if (user) setUsername(user);
  }, []);

  const showAlert = (msg, type) => {
    setAlertMsg(msg);
    setAlertType(type);
    setAlertOpen(true);
  };

  // ================= LOGIN =================
  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      const q = query(collection(db, "employees"), where("email", "==", email));
      const snap = await getDocs(q);

      if (snap.empty) {
        await signOut(auth);
        showAlert("Employee not found. Please contact Admin.", "error");
        return;
      }

      const adminData = snap.docs[0].data();
      const dbEmpId = (adminData.empId || "").toString().trim();
      const inputEmpId = employeeId.toString().trim();

      if (dbEmpId !== inputEmpId) {
        await signOut(auth);
        showAlert("Incorrect Employee ID. Please contact Admin.", "error");
        return;
      }

      localStorage.setItem("username", email);
      localStorage.setItem("empId", inputEmpId);

      showAlert("Login Successful! Redirecting...", "success");
      setTimeout(() => navigate("/profile"), 1200);

    } catch (err) {
      showAlert(err.message, "error");
    }
  };

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.clear();
    setUsername("");
    navigate("/ULogin");
  };

  return (
    <div>

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="hamburger" onClick={() => setDrawerOpen(true)}>
          <MenuIcon style={{ fontSize: 32, color: "white" }} />
        </div>

        <div className="logo">HR ADVISOR</div>

        <div className="right-section">
          {username ? (
            <>
              <span className="welcome-text">{username}</span>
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

      {/* ================= LOGIN FORM ================= */}
      <div className="login-container">
        <h2>Employee Login</h2>

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* 👁 PASSWORD FIELD WITH EYE ICON */}
        <TextField
          fullWidth
          margin="normal"
          label="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setShowPassword(!showPassword)}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Employee ID"
          onChange={(e) => setEmployeeId(e.target.value)}
        />

        <button onClick={login} style={{ backgroundColor: "#073b63" }}>
          Login
        </button>
      </div>

      {/* ================= MUI ALERT ================= */}
      <Snackbar
        open={alertOpen}
        autoHideDuration={2500}
        onClose={() => setAlertOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity={alertType} variant="filled">
          {alertMsg}
        </Alert>
      </Snackbar>

    </div>
  );
}

