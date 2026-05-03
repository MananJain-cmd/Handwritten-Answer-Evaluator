import React from "react";
import { FaUserCircle } from "react-icons/fa";

function Header() {
  return (
    <header className="header">
      <h1 className="logo">
        <span className="logo-main">Answer</span>
        <span className="logo-highlight">Eval</span>
      </h1>
      <div className="user-info">
        <FaUserCircle className="user-icon" /> Welcome, Admin
      </div>
    </header>
  );
}

export default Header;