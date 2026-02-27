import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Bank.css";

// ==== MATERIAL UI ====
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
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

// ==== FIREBASE ====
import {
  collection,
  addDoc,
  onSnapshot,
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "./Firebase";

export default function BankDetailsPage() {
  const navigate = useNavigate();

  // FORM STATES
  const emptyForm = {
    id: "",
    employeeId: "",
    accountHolderName: "",
    bankName: "",
    accountNumber: "",
    confirmAccountNumber: "",
    ifsc: "",
    branch: "",
    upiId: "",
    pan: "",
  };

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [records, setRecords] = useState([]);
  const [locked, setLocked] = useState(false);
  const [message, setMessage] = useState("");

  // MUI STATES
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [snack, setSnack] = useState({
    open: false,
    msg: "",
    severity: "info",
  });

  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    id: "",
  });

  const loginEmail = localStorage.getItem("username");
  const [username, setUsername] = useState("");

  // LOAD USERNAME
  useEffect(() => {
    const stored = localStorage.getItem("username");
    if (stored) setUsername(stored);
  }, []);

  // SNACKBAR MESSAGE
  const showSnack = (msg, severity = "success") => {
    setSnack({ open: true, msg, severity });
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("username");
    navigate("/ULogin");
  };

  // If clicking menu but not logged in → Snackbar
  const handleMenuClick = () => {
    if (!username) {
      showSnack("Login required!", "warning");
      return;
    }
    setDrawerOpen(true);
  };

  // FETCH EMPLOYEE ID
  useEffect(() => {
    async function getEmployeeId() {
      if (!loginEmail) return;
      const q = query(collection(db, "employees"), where("email", "==", loginEmail));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const emp = snap.docs[0].data();
        setForm((p) => ({ ...p, employeeId: emp.empId }));
      }
    }
    getEmployeeId();
  }, [loginEmail]);

  // FETCH ALL BANK DETAILS
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "bankDetails"), (snap) => {
      let arr = [];
      snap.forEach((d) => arr.push({ id: d.id, ...d.data() }));
      setRecords(arr);
    });
    return () => unsub();
  }, []);

  // IF EMPLOYEE HAS RECORD → LOCK FORM & PREFILL
  useEffect(() => {
    if (!form.employeeId) return;

    let exist = records.find((r) => r.employeeId === form.employeeId);

    if (exist) {
      setLocked(true);
      setMessage("You can only edit your details.");
      setForm({
        id: exist.id,
        employeeId: exist.employeeId,
        accountHolderName: exist.accountHolderName,
        bankName: exist.bankName,
        accountNumber: exist.accountNumber,
        confirmAccountNumber: exist.accountNumber,
        ifsc: exist.ifsc,
        branch: exist.branch,
        upiId: exist.upiId,
        pan: exist.pan,
      });
    } else {
      setLocked(false);
      setMessage("");
    }
  }, [records, form.employeeId]);

  // VALIDATION
  function validate(values) {
    const e = {};
    if (!values.accountHolderName) e.accountHolderName = "Account holder name is required.";
    if (!values.bankName) e.bankName = "Bank name is required.";
    if (!values.accountNumber) e.accountNumber = "Account number is required.";
    if (values.accountNumber && !/^\d{6,20}$/.test(values.accountNumber))
      e.accountNumber = "Account number must be 6–20 digits.";
    if (values.accountNumber !== values.confirmAccountNumber)
      e.confirmAccountNumber = "Account numbers do not match.";
    if (!values.ifsc) e.ifsc = "IFSC is required.";
    if (values.ifsc && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(values.ifsc))
      e.ifsc = "Invalid IFSC format";
    if (values.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(values.pan))
      e.pan = "Invalid PAN format";
    return e;
  }

  // SAVE / UPDATE
  async function handleSubmit(e) {
    e.preventDefault();
    const v = { ...form };
    const eobj = validate(v);
    setErrors(eobj);

    if (Object.keys(eobj).length) return;
    setSaving(true);

    try {
      const payload = {
        employeeId: v.employeeId,
        accountHolderName: v.accountHolderName,
        bankName: v.bankName,
        accountNumber: v.accountNumber,
        ifsc: v.ifsc.toUpperCase(),
        branch: v.branch,
        upiId: v.upiId,
        pan: v.pan.toUpperCase(),
        updatedAt: serverTimestamp(),
      };

      if (v.id) {
        await updateDoc(doc(db, "bankDetails", v.id), payload);
        showSnack("Bank details updated!", "success");
      } else {
        await addDoc(collection(db, "bankDetails"), {
          ...payload,
          createdAt: serverTimestamp(),
        });
        showSnack("Bank details saved successfully!", "success");
      }

      setLocked(false);
      setMessage("");

    } catch (error) {
      showSnack("Error saving data", "error");
    } finally {
      setSaving(false);
    }
  }

  // EDIT
  async function handleEdit(id) {
    const snap = await getDoc(doc(db, "bankDetails", id));
    if (!snap.exists()) return;

    const d = snap.data();
    setForm({
      id,
      employeeId: d.employeeId,
      accountHolderName: d.accountHolderName,
      bankName: d.bankName,
      accountNumber: d.accountNumber,
      confirmAccountNumber: d.accountNumber,
      ifsc: d.ifsc,
      branch: d.branch,
      upiId: d.upiId,
      pan: d.pan,
    });
    setLocked(false);
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // OPEN DELETE DIALOG
  const openDeleteDialog = (id) => {
    setDeleteDialog({ open: true, id });
  };

  // DELETE CONFIRM
  async function confirmDelete() {
    await deleteDoc(doc(db, "bankDetails", deleteDialog.id));
    showSnack("Record deleted!", "success");
    setDeleteDialog({ open: false, id: "" });
  }

  return (
    <div>
    <div className="bank-container">

      {/* ======== NAVBAR ======== */}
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

      {/* ======== DRAWER ======== */}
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

      {/* ======== SNACKBAR ======== */}
      <Snackbar
        open={snack.open}
        autoHideDuration={2500}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert variant="filled" severity={snack.severity}>
          {snack.msg}
        </Alert>
      </Snackbar>

      {/* ======== DELETE CONFIRM DIALOG ======== */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false, id: "" })}
      >
        <DialogTitle>Delete Record?</DialogTitle>
        <DialogContent>Are you sure you want to delete this bank record?</DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, id: "" })}>
            Cancel
          </Button>
          <Button color="error" onClick={confirmDelete}>Delete</Button>
        </DialogActions>
      </Dialog>

      {/* ======== FORM CARD ======== */}
      <div className="card">
        <h2 className="card-title">Bank Details</h2>
        {message && <p className="error-text">{message}</p>}

        <form className="bank-form" onSubmit={handleSubmit}>

  {[
    { label: "Employee ID", name: "employeeId" },
    { label: "Account Holder Name", name: "accountHolderName" },
    { label: "Bank Name", name: "bankName" },
    { label: "Branch", name: "branch" },
    { label: "Account Number", name: "accountNumber" },
    { label: "Confirm Account Number", name: "confirmAccountNumber" },
    { label: "IFSC Code", name: "ifsc" },
    { label: "UPI ID (Optional)", name: "upiId" },
    { label: "PAN (Optional)", name: "pan" },
  ].map((f) => (
    <div
      className={`input-group ${
        f.name === "employeeId" ? "full-width" : ""
      }`}
      key={f.name}
    >
      <label>{f.label}</label>

      <input
        name={f.name}
        value={form[f.name]}
        disabled={
          f.name === "employeeId" ||
          (locked && f.name !== "employeeId")
        }
        onChange={(e) =>
          setForm({ ...form, [f.name]: e.target.value })
        }
      />

      {errors[f.name] && (
        <p className="error-text">{errors[f.name]}</p>
      )}
    </div>
  ))}

  <div className="btn-row" style={{ gridColumn: "span 2" }}>
    <button className="btn-primary">
      {saving ? "Saving..." : form.id ? "Update" : "Save"}
    </button>

    <button
      type="button"
      className="btn-secondary"
      onClick={() => {
        setForm(emptyForm);
        setLocked(false);
        setMessage("");
      }}
    >
      Reset
    </button>
  </div>
</form>

      </div>

      {/* ======== RECORD LIST ======== */}
      <div className="card">
        <h3 className="card-title">Saved Bank Details</h3>

        {records.length === 0 ? (
          <p>No bank details saved yet.</p>
        ) : (
          records.map((r) => (
            <div key={r.id} className="record-box">
              <div>
                <p className="record-title">
                  {r.accountHolderName} — {r.bankName}
                </p>
                <p className="record-info">
                  Emp ID: {r.employeeId} | A/C: {r.accountNumber}
                </p>
                <p className="record-info">
                  IFSC: {r.ifsc} | Branch: {r.branch}
                </p>
              </div>

              <div>
                <button className="action-btn edit-btn" onClick={() => handleEdit(r.id)}>
                  Edit
                </button>

                <button
                  className="action-btn delete-btn"
                  onClick={() => openDeleteDialog(r.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
    </div>
  );
}
