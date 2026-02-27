import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { Link, useNavigate } from "react-router-dom";
import "./Salary.css";

// Material UI
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Alert,
  Snackbar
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

export default function EmployeeSalaryPage() {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [alertOpen, setAlertOpen] = useState(false);

  const [salaryData, setSalaryData] = useState([]);

  // Logged-in employee ID
  const loggedInEmpId = localStorage.getItem("empId");

  // Load username
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUsername(storedUser);
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("empId");
    setUsername("");
    navigate("/ULogin");
  };

  // Drawer restriction
  const handleMenuClick = () => {
    if (!username) {
      setAlertOpen(true);
      return;
    }
    setDrawerOpen(true);
  };

  // Fetch salary data
  useEffect(() => {
    const fetchSalary = async () => {
      if (!loggedInEmpId) return;

      try {
        const q = query(
          collection(db, "salary"),
          where("employeeId", "==", loggedInEmpId)
        );

        const snap = await getDocs(q);
        const result = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setSalaryData(result);
      } catch (error) {
        console.error("Error fetching salary:", error);
      }
    };

    fetchSalary();
  }, [loggedInEmpId]);

  return (
    <div className="salary-page-bg">

      {/* ================= NAVBAR ================= */}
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

      {/* ================= LEFT DRAWER ================= */}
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

      {/* ================= ALERT ================= */}
      <Snackbar
        open={alertOpen}
        autoHideDuration={2000}
        onClose={() => setAlertOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="warning" variant="filled">
          Login required! Please login first.
        </Alert>
      </Snackbar>

      {/* ================= SALARY SECTION ================= */}
      <div className="salary-container">
        <h2>Your Salary Details</h2>

        {salaryData.length === 0 ? (
          <p className="no-data">No salary record found for your ID: <b>{loggedInEmpId}</b></p>
        ) : (
          <table className="salary-table">
            <thead>
              <tr>
                <th>Month</th>
                <th>Basic</th>
                <th>Allowances</th>
                <th>Deductions</th>
                <th>Net Salary</th>
                <th>Pay Date</th>
              </tr>
            </thead>

            <tbody>
              {salaryData.map((item) => (
                <tr key={item.id}>
                  <td>{item.month}</td>
                  <td>₹{item.basicSalary}</td>
                  <td>₹{item.allowances}</td>
                  <td>₹{item.deductions}</td>
                  <td><b>₹{item.netSalary}</b></td>
                  <td>{item.payDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}
