import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./nav.css";

export default function Navbar({ username, handleLogout }) {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);

  return (
    <nav className="navbar">

      {/* LEFT - Hamburger Menu */}
      <div className="hamburger" onClick={() => setOpenMenu(!openMenu)}>
        ☰
      </div>

      {/* CENTER - Logo */}
      <div className="logo">HR ADVISOR</div>

      {/* RIGHT - Auth Buttons */}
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

      {/* DROPDOWN MENU */}
      {openMenu && (
        <div className="dropdown-menu">
          <button onClick={() => navigate("/")}>Home</button>
          <button onClick={() => navigate("/Personal")}>Personal Detail</button>
          <button onClick={() => navigate("/Education")}>Education Detail</button>
          <button onClick={() => navigate("/Leav")}>Leave Report</button>
          <button onClick={() => navigate("/Salary")}>Salary Status</button>
          <button onClick={() => navigate("/Holiday")}>Holiday Status</button>
          <button onClick={() => navigate("/Bank")}>Bank Detail</button>
        </div>
      )}

    </nav>
  );
}
