// frontend/src/components/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(true);

  // Load theme preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") {
      setDarkMode(false);
      document.body.classList.add("light-mode");
    } else {
      setDarkMode(true);
      document.body.classList.remove("light-mode");
    }
  }, []);

  const toggleTheme = () => {
    if (darkMode) {
      // Switch to light mode
      document.body.classList.add("light-mode");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      // Switch to dark mode
      document.body.classList.remove("light-mode");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/home");
  };

  return (
    <nav>
      <div className="logo-container">
        <Link to="/home">🎮 My Gaming World</Link>
      </div>
      <ul>
        <li>
          <NavLink to="/home">Home</NavLink>
        </li>
        <li>
          <NavLink to="/about">About</NavLink>
        </li>
        {/* Hide Contact page for admin users */}
        {user?.role !== "admin" && (
          <li>
            <NavLink to="/contact">Contact</NavLink>
          </li>
        )}

        {user ? (
          <>
            <li>
              <NavLink to="/create-post">Write Post</NavLink>
            </li>
            <li>
              <NavLink to="/profile">Profile</NavLink>
            </li>
            {user.role === "admin" && (
              <li>
                <NavLink to="/admin">Admin</NavLink>
              </li>
            )}
            <li style={{ color: "var(--accent-color)", marginLeft: "10px" }}>
              👤 {user.name}
            </li>
            <li>
              <button onClick={handleLogout} className="theme-toggle">
                Logout
              </button>
            </li>
          </>
        ) : (
          <>
            <li>
              <NavLink to="/login">Login</NavLink>
            </li>
            <li>
              <NavLink to="/register">Register</NavLink>
            </li>
          </>
        )}

        {/* Dark/Light Mode Toggle Button */}
        <li>
          <button
            onClick={toggleTheme}
            className="theme-toggle"
            style={{
              background: "var(--accent-color)",
              color: "white",
              padding: "8px 12px",
              borderRadius: "50%",
              fontSize: "18px",
              width: "40px",
              height: "40px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {darkMode ? "🌞" : "🌚"}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
