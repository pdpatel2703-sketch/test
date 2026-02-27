import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc
} from "firebase/firestore";
import "./App.css";
import { useNavigate, Link } from "react-router-dom";

// ⭐ MATERIAL UI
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

export default function EmployeeEducationPage() {
  const navigate = useNavigate();
  const empId = localStorage.getItem("empId");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [username, setUsername] = useState(localStorage.getItem("username"));

  // ================= SNACKBAR STATES =================
  const [alert, setAlert] = useState({ open: false, severity: "info", message: "" });

  // ================= FORM STATES =================
  const emptyForm = {
    employeeId: empId || "",
    degree: "",
    institute: "",
    yearOfPassing: "",
    percentage: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [educationList, setEducationList] = useState([]);
  const [editId, setEditId] = useState("");
  const [hasSubmittedOnce, setHasSubmittedOnce] = useState(false);

  // ================= FIREBASE FETCH =================
  useEffect(() => {
    if (!empId) return;

    const unsub = onSnapshot(collection(db, "educationDetails"), (snapshot) => {
      const list = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .filter((item) => item.employeeId === empId);

      setEducationList(list);
      if (list.length > 0) setHasSubmittedOnce(true);
    });

    return () => unsub();
  }, [empId]);

  // ================= NAVBAR LOGIC =================
  const handleMenuClick = () => {
    if (!username) {
      setAlert({ open: true, severity: "warning", message: "Login required! Please login first." });
      return;
    }
    setDrawerOpen(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("empId");
    setUsername("");
    navigate("/ULogin");
  };

  // ================= FORM FUNCTIONS =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!form.degree || !form.institute) {
      setAlert({ open: true, severity: "error", message: "Please fill required fields" });
      return;
    }

    if (!editId && hasSubmittedOnce) {
      setAlert({
        open: true,
        severity: "warning",
        message: "You can enter your education details only once. You can only update."
      });
      return;
    }

    try {
      if (editId) {
        await updateDoc(doc(db, "educationDetails", editId), { ...form });
        setAlert({ open: true, severity: "success", message: "Updated successfully!" });
      } else {
        await addDoc(collection(db, "educationDetails"), {
          ...form,
          timestamp: serverTimestamp()
        });
        setAlert({ open: true, severity: "success", message: "Details added successfully!" });
        setHasSubmittedOnce(true);
      }

      setForm(emptyForm);
      setEditId("");
    } catch (error) {
      console.error(error);
      setAlert({ open: true, severity: "error", message: "Error saving data" });
    }
  };

  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.id);
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "educationDetails", id));
      setAlert({ open: true, severity: "success", message: "Deleted successfully!" });
      setHasSubmittedOnce(false);
    } catch {
      setAlert({ open: true, severity: "error", message: "Error deleting" });
    }
  };

  return (
    <div className="edu">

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

      {/* ================= DRAWER MENU ================= */}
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

      {/* ================= SNACKBAR ALERT ================= */}
      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={() => setAlert({ ...alert, open: false })}
          severity={alert.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {alert.message}
        </Alert>
      </Snackbar>

      {/* ================= PAGE CONTENT ================= */}
      <div className="page-container">
        <h2>Employee Education Details</h2>

        <form className="form-card" onSubmit={handleSubmit}>

          <div className="form-row">
            <div className="form-group">
              <label>Employee ID</label>
              <input type="text" name="employeeId" value={form.employeeId} readOnly />
            </div>

            <div className="form-group">
              <label>Degree</label>
              <input type="text" name="degree" value={form.degree} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Institute</label>
              <input type="text" name="institute" value={form.institute} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label>Year of Passing</label>
              <input type="number" name="yearOfPassing" value={form.yearOfPassing} onChange={handleChange} />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Percentage</label>
              <input type="text" name="percentage" value={form.percentage} onChange={handleChange} />
            </div>
          </div>

          <button type="submit">{editId ? "Update" : "Save"}</button>
        </form>

        <h3>Saved Education Details</h3>

        <table className="styled-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Degree</th>
              <th>Institute</th>
              <th>Year</th>
              <th>Percentage</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {educationList.map((item) => (
              <tr key={item.id}>
                <td>{item.employeeId}</td>
                <td>{item.degree}</td>
                <td>{item.institute}</td>
                <td>{item.yearOfPassing}</td>
                <td>{item.percentage}</td>
                <td>
                  <button onClick={() => handleEdit(item)}>Edit</button>
                  <button onClick={() => handleDelete(item.id)} className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}
