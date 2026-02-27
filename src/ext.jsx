import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./App.css";

export default function Home() {
  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false);
  const [username, setUsername] = useState("");

  useEffect(() => {
    const storedUser = localStorage.getItem("username");
    if (storedUser) setUsername(storedUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    setUsername("");
    navigate("/ULogin");
  };

  const handlePagesClick = () => {
    if (!username) {
      alert("Login required! Please login first.");
      return;
    }
    setOpenMenu(!openMenu);
  };

  return (
    <div className={`home-main ${username ? "full-screen" : ""}`}>

      {/* ================= HEADER ================= */}
      <nav className="top-header">

        <div className="header-left">
          <div className="logo">HR ADVISOR</div>

          <div className="header-links">
            <button className="header-link">Home</button>

            <div className="dropdown">
              <button className="header-link" onClick={handlePagesClick}>
                Pages ▼
              </button>

              {openMenu && (
                <div className="dropdown-menu">
                  <button onClick={() => navigate("/Personal")}>Personal Detail</button>
                  <button onClick={() => navigate("/Education")}>Education Detail</button>
                  <button onClick={() => navigate("/Leav")}>Leave Report</button>
                  <button onClick={() => navigate("/Salary")}>Salary Status</button>
                  <button onClick={() => navigate("/Holiday")}>Holiday Status</button>
                  <button onClick={() => navigate("/Bank")}>Bank Detail</button>
                </div>
              )}
            </div>
          </div>
        </div>

  
        <div className="header-right">
          <span className="contact-number">📞 +91 99988 12345</span>

          {username ? (
            <div className="user-info">
              <span className="welcome-text">Welcome, {username}</span>
              <button className="header-btn logout-btn" onClick={handleLogout}>
                Logout/in this code navbar code are replace with this code and give new updated code and alert msg in give matirial ui design also
              </button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/ULogin" className="header-btn">Login</Link>
              <Link to="/URegister" className="header-btn">Register</Link>
            </div>
          )}
        </div>

      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="hero-section">
        <div className="hero-text">
          <h4>EXPERT KNOWLEDGE</h4>
          <h1>Transforming <br /> The Work Place</h1>
        </div>

        <div className="hero-img"></div>
      </section>
    </div>
  );
}
