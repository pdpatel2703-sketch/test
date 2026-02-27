import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import { collection, getDocs } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import "./Holiday.css";

// Material UI
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Snackbar,
  Alert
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

const EmployeeHolidayList = () => {
  const navigate = useNavigate();
  const [holidays, setHolidays] = useState([]);
  const [showPast, setShowPast] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [username, setUsername] = useState(localStorage.getItem("username"));
  const [alertOpen, setAlertOpen] = useState(false); // For Material UI Alert

  const holidayCollection = collection(db, "Holiday");

  const fetchHolidays = async () => {
    try {
      const data = await getDocs(holidayCollection);

      const sorted = data.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => new Date(a.date) - new Date(b.date));

      setHolidays(sorted);
    } catch (err) {
      console.error("Error fetching holidays:", err);
    }
  };

  useEffect(() => {
    fetchHolidays();
  }, []);

  const today = new Date();
  const upcomingHolidays = holidays.filter((h) => new Date(h.date) >= today);
  const pastHolidays = holidays.filter((h) => new Date(h.date) < today);

  // Drawer menu click
  const handleMenuClick = () => {
    if (!username) {
      setAlertOpen(true);
      return;
    }
    setDrawerOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
    navigate("/ULogin");
  };

  return (
    <div className="img"> 
    <div className="hh">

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

      {/* ================= LEFT SIDE DRAWER ================= */}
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

      {/* ================= MATERIAL UI ALERT ================= */}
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

      {/* ================= PAGE CONTENT ================= */}
      <div className="img">
      <div className="holiday-container">
        <h2>Upcoming Holidays</h2>

        {upcomingHolidays.length === 0 && <p>No upcoming holidays.</p>}

        <div className="holiday-list">
          {upcomingHolidays.map((holiday, index) => {
            const isHighlight = index === 0;
            return (
              <div
                key={holiday.id}
                className={`holiday-card ${isHighlight ? "highlight" : ""}`}
              >
                <h3>{holiday.name}</h3>
                <p>📅 {new Date(holiday.date).toDateString()}</p>
              </div>
            );
          })}
        </div>

        {/* Dropdown Section */}
        <div
          className="dropdown-title"
          onClick={() => setShowPast(!showPast)}
        >
          Past Holidays {showPast ? "▲" : "▼"}
        </div>

        {showPast && (
          <div className="holiday-list">
            {pastHolidays.map((holiday) => (
              <div key={holiday.id} className="holiday-card past">
                <h3>{holiday.name}</h3>
                <p>📅 {new Date(holiday.date).toDateString()}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
    </div>
    </div>
  );
};

export default EmployeeHolidayList;
