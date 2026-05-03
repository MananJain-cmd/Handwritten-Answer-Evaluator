
import React from "react";
import { NavLink } from "react-router-dom";
import { FaHome, FaUpload, FaCheckCircle } from "react-icons/fa";

function Sidebar() {
  return (
    <aside className="sidebar">
      <nav>
        <ul>
          <li>
            <NavLink to="/" className="nav-link">
              <FaHome className="nav-icon" /> Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/upload" className="nav-link">
              <FaUpload className="nav-icon" /> Upload Sheets
            </NavLink>
          </li>
          <li>
            <NavLink to="/results" className="nav-link">
              <FaCheckCircle className="nav-icon" /> Results
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;