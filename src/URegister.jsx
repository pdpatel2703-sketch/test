// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "./Firebase"; // ✅ Make sure the file name and path match exactly
// import "./App.css";

// function URegister() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (password !== confirmPassword) {
//       setError("Passwords do not match!");
//       return;
//     }
//     alert("Registration Successful!");
//     setError("");
//     setName("");
//     setEmail("");
//     setPassword("");
//     setConfirmPassword("");
//   };

//   return (
//     <div>
//       <nav className="navbar">
//         <div className="navbar-left">
//           <h3>HR Management System</h3>
//         </div>

//         <div className="navbar-right">
//            <div className="nav-right">
//           <Link to="/URegister" className="btn">Register</Link>
//           <Link to="/ULogin" className="btn">Login</Link>
//         </div>
//         </div>
//       </nav>

//       <div className="register-container">
//         <h2>Register</h2>
//         <form onSubmit={handleSubmit} className="register-form">
//           <input
//             type="text"
//             placeholder="Full Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             required
//           />

//           <input
//             type="email"
//             placeholder="Email Address"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             required
//           />

//           <input
//             type="password"
//             placeholder="Create Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             required
//           />

//           <input
//             type="password"
//             placeholder="Confirm Password"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             required
//           />

//           {error && <p className="error">{error}</p>}

//           <button type="submit">Register</button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default URegister;


import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "./Firebase";
import "./App.css";
import "./Home.css";

// ================= MATERIAL UI =================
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

export default function URegister() {
  const navigate = useNavigate();

  // ================= STATES =================
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [username, setUsername] = useState("");

  // Alert
  const [alertOpen, setAlertOpen] = useState(false);
  const [alertMsg, setAlertMsg] = useState("");
  const [alertType, setAlertType] = useState("success");

  // ================= LOAD USER =================
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUsername(storedUser);
  }, []);

  const showAlert = (msg, type = "error") => {
    setAlertMsg(msg);
    setAlertType(type);
    setAlertOpen(true);
  };

  // ================= REGISTER =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      showAlert("Passwords do not match", "warning");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(userCredential.user, {
        displayName: name,
      });

      showAlert("Registration successful! Redirecting to Login...", "success");

      setName("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      setTimeout(() => navigate("/ULogin"), 1500);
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

  // Drawer guard
  const handleMenuClick = () => {
    if (!username) {
      showAlert("Login required! Please login first.", "warning");
      return;
    }
    setDrawerOpen(true);
  };

  return (
    <div>

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">

        <div className="hamburger" onClick={handleMenuClick}>
          <MenuIcon style={{ fontSize: 32, color: "white" }} />
        </div>

        <div className="logo">HR ADVISOR</div>

        <div className="right-section">
          {username ? (
            <>
              <span className="welcome-text">{username}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="auth-btn" to="/URegister">Register</Link>
              <Link className="auth-btn" to="/ULogin">Login</Link>
            </>
          )}
        </div>
      </nav>

      {/* ================= DRAWER ================= */}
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

          {username && (
            <>
              <Divider />
              <ListItem disablePadding>
                <ListItemButton onClick={handleLogout}>
                  <ListItemIcon><LogoutIcon /></ListItemIcon>
                  <ListItemText primary="Logout" />
                </ListItemButton>
              </ListItem>
            </>
          )}
        </List>
      </Drawer>

      {/* ================= REGISTER FORM ================= */}
      <div className="register-container">
        <h2 className="rrr">Register</h2>

        <form onSubmit={handleSubmit} className="register-form">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <button type="submit">Register</button>
        </form>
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
