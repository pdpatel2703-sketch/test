

// import React, { useEffect, useState } from "react";
// import { db } from "./Firebase";
// import {
//   collection,
//   query,
//   where,
//   getDocs,
//   addDoc,
//   updateDoc,
//   doc,
// } from "firebase/firestore";
// import "./App.css";

// export default function PersonalDetails() {
  
//   const loginUsername = localStorage.getItem("username");

//   const [employeeId, setEmployeeId] = useState("");

//   const [form, setForm] = useState({
//     name: "",
//     email: loginUsername || "",
//     alternateEmail: "",
//     phone: "",
//     birthDate: "",
//     gender: "",
//     address: "",
//   });

//   const [existingDocId, setExistingDocId] = useState(null);

//   // Fetch employee ID
//   const fetchEmployeeId = async () => {
//     if (!loginUsername) return;

//     const q = query(
//       collection(db, "employees"),
//       where("email", "==", loginUsername)
//     );

//     const snap = await getDocs(q);

//     if (!snap.empty) {
//       const emp = snap.docs[0].data();
//       setEmployeeId(emp.empId);
//       localStorage.setItem("empId", emp.empId);
//     }
//   };

//   // Fetch personal details
//   const fetchPersonalDetails = async (empId) => {
//     if (!empId) return;

//     const q = query(
//       collection(db, "personalDetails"),
//       where("employeeId", "==", empId)
//     );

//     const snap = await getDocs(q);

//     if (!snap.empty) {
//       const data = snap.docs[0].data();
//       setForm(data);
//       setExistingDocId(snap.docs[0].id);
//     }
//   };

//   useEffect(() => {
//     fetchEmployeeId();
//   }, []);

//   useEffect(() => {
//     if (employeeId) fetchPersonalDetails(employeeId);
//   }, [employeeId]);

//   const handleSubmit = async () => {
//     if (!employeeId) {
//       alert("Employee ID missing!");
//       return;
//     }

//     try {
//       if (existingDocId) {
//         await updateDoc(doc(db, "personalDetails", existingDocId), form);
//         alert("✔ Details updated successfully!");
//       } else {
//         await addDoc(collection(db, "personalDetails"), {
//           ...form,
//           employeeId,
//         });
//         alert("✔ Details saved successfully!");
//       }
//     } catch (error) {
//       alert("❌ Error saving details: " + error.message);
//     }
//   };

//   return (
//     <div className="pbb">
//       <nav className="navbar">
//   <div className="logo">HR ADVISOR</div>
//   </nav>
//     <div className="personal-wrapper">
//       <div className="personal-card">
//         <h2 className="title">Personal Details</h2>

//         <div className="row">
//           <div className="form-group">
//             <label>Login Email</label>
//             <input type="text" value={loginUsername} readOnly />
//           </div>

//           <div className="form-group">
//             <label>Employee ID</label>
//             <input type="text" value={employeeId} readOnly />
//           </div>
//         </div>

//         <div className="row">
//           <div className="form-group">
//             <label>Full Name</label>
//             <input
//               type="text"
//               value={form.name}
//               onChange={(e) => setForm({ ...form, name: e.target.value })}
//             />
//           </div>

//           <div className="form-group">
//             <label>Alternate Email</label>
//             <input
//               type="text"
//               value={form.alternateEmail}
//               onChange={(e) =>
//                 setForm({ ...form, alternateEmail: e.target.value })
//               }
//             />
//           </div>
//         </div>

//         <div className="row">
//           <div className="form-group">
//             <label>Phone</label>
//             <input
//               type="text"
//               value={form.phone}
//               onChange={(e) => setForm({ ...form, phone: e.target.value })}
//             />
//           </div>

//           <div className="form-group">
//             <label>Date of Birth</label>
//             <input
//               type="date"
//               value={form.birthDate}
//               onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
//             />
//           </div>
//         </div>

//         <div className="row">
//           <div className="form-group">
//             <label>Gender</label>
//             <select
//               value={form.gender}
//               onChange={(e) => setForm({ ...form, gender: e.target.value })}
//             >
//               <option value="">Select Gender</option>
//               <option value="Male">Male</option>
//               <option value="Female">Female</option>
//               <option value="Other">Other</option>
//             </select>
//           </div>

//           <div className="form-group full">
//             <label>Address</label>
//             <textarea
//               value={form.address}
//               onChange={(e) => setForm({ ...form, address: e.target.value })}
//             ></textarea>
//           </div>
//         </div>

//         <button className="submit-btn" onClick={handleSubmit}>
//           {existingDocId ? "Update Details" : "Save Details"}
//         </button>
//       </div>

//       {existingDocId && (
//         <div className="details-preview-card">
//           <center style={{ fontSize: "150%" }}>{form.name}</center>
//           <br />
//           <p><strong>Email:</strong> {form.email}</p>
//           <p><strong>Alternate Email:</strong> {form.alternateEmail}</p>
//           <p><strong>Phone:</strong> {form.phone}</p>
//           <p><strong>Date of Birth:</strong> {form.birthDate}</p>
//           <p><strong>Gender:</strong> {form.gender}</p>
//           <p><strong>Address:</strong> {form.address}</p>
//           <p><strong>Employee ID:</strong> {employeeId}</p>
//         </div>
//       )}
//     </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from "react";
import { db } from "./Firebase";
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import "./App.css";

// Navbar imports
import { Link, useNavigate } from "react-router-dom";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Alert,
  Snackbar,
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

export default function PersonalDetails() {
  const navigate = useNavigate();

  // Navbar States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [alertOpen, setAlertOpen] = useState(false);

  // Load username
  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUsername(storedUser);
  }, []);

  // Drawer open only if logged in
  const handleMenuClick = () => {
    if (!username) {
      setAlertOpen(true);
      return;
    }
    setDrawerOpen(true);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
    navigate("/ULogin");
  };

  // ================================
  // PERSONAL DETAILS LOGIC
  // ================================
  const loginUsername = localStorage.getItem("username");

  const [employeeId, setEmployeeId] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: loginUsername || "",
    alternateEmail: "",
    phone: "",
    birthDate: "",
    gender: "",
    address: "",
  });

  const [existingDocId, setExistingDocId] = useState(null);

  // Fetch Employee ID
  const fetchEmployeeId = async () => {
    if (!loginUsername) return;

    const q = query(
      collection(db, "employees"),
      where("email", "==", loginUsername)
    );

    const snap = await getDocs(q);

    if (!snap.empty) {
      const emp = snap.docs[0].data();
      setEmployeeId(emp.empId);
      localStorage.setItem("empId", emp.empId);
    }
  };

  // Fetch personal details
  const fetchPersonalDetails = async (empId) => {
    if (!empId) return;

    const q = query(
      collection(db, "personalDetails"),
      where("employeeId", "==", empId)
    );

    const snap = await getDocs(q);

    if (!snap.empty) {
      const data = snap.docs[0].data();
      setForm(data);
      setExistingDocId(snap.docs[0].id);
    }
  };

  useEffect(() => {
    fetchEmployeeId();
  }, []);

  useEffect(() => {
    if (employeeId) fetchPersonalDetails(employeeId);
  }, [employeeId]);

  const handleSubmit = async () => {
    if (!employeeId) {
      alert("Employee ID missing!");
      return;
    }

    try {
      if (existingDocId) {
        await updateDoc(doc(db, "personalDetails", existingDocId), form);
        alert("✔ Details updated successfully!");
      } else {
        await addDoc(collection(db, "personalDetails"), {
          ...form,
          employeeId,
        });
        alert("✔ Details saved successfully!");
      }
    } catch (error) {
      alert("❌ Error: " + error.message);
    }
  };

  return (
    <div className="pbb">

      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        {/* Left → Hamburger */}
        <div className="hamburger" onClick={handleMenuClick}>
          <MenuIcon style={{ fontSize: 32, color: "white" }} />
        </div>

        {/* Center → LOGO */}
        <div className="logo">HR ADVISOR</div>

        {/* Right → Login / Logout */}
        <div className="right-section">
          {username ? (
            <>
              <span className="welcome-text">Welcome, {username}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="auth-btn" to="/URegister">
                Register
              </Link>
              <Link className="auth-btn" to="/ULogin">
                Login
              </Link>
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

      {/* ================= FORM ================= */}
      <div className="personal-wrapper">
        <div className="personal-card">
          <h2 className="title">Personal Details</h2>

          <div className="row">
            <div className="form-group">
              <label>Login Email</label>
              <input type="text" value={loginUsername} readOnly />
            </div>

            <div className="form-group">
              <label>Employee ID</label>
              <input type="text" value={employeeId} readOnly />
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Alternate Email</label>
              <input
                type="text"
                value={form.alternateEmail}
                onChange={(e) =>
                  setForm({ ...form, alternateEmail: e.target.value })
                }
              />
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label>Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>Date of Birth</label>
              <input
                type="date"
                value={form.birthDate}
                onChange={(e) =>
                  setForm({ ...form, birthDate: e.target.value })
                }
              />
            </div>
          </div>

          <div className="row">
            <div className="form-group">
              <label>Gender</label>
              <select
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group full">
              <label>Address</label>
              <textarea
                value={form.address}
                onChange={(e) =>
                  setForm({ ...form, address: e.target.value })
                }
              ></textarea>
            </div>
          </div>

          <button className="submit-btn" onClick={handleSubmit}>
            {existingDocId ? "Update Details" : "Save Details"}
          </button>
        </div>

        {existingDocId && (
          <div className="details-preview-card">
            <center style={{ fontSize: "150%" }}>{form.name}</center>
            <br />
            <p>
              <strong>Email:</strong> {form.email}
            </p>
            <p>
              <strong>Alternate Email:</strong> {form.alternateEmail}
            </p>
            <p>
              <strong>Phone:</strong> {form.phone}
            </p>
            <p>
              <strong>Date of Birth:</strong> {form.birthDate}
            </p>
            <p>
              <strong>Gender:</strong> {form.gender}
            </p>
            <p>
              <strong>Address:</strong> {form.address}
            </p>
            <p>
              <strong>Employee ID:</strong> {employeeId}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}


