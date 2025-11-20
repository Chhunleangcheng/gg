import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";


function Header() {
  return (
    <nav class="navbar">
      <div class="nav-left">
        <a href="#" class="profile">
          Profile
        </a>
      </div>

      <div class="nav-center">
        <Link to="/teacher">Teacher</Link>
        <Link to="/student">Student</Link>
      </div>

      <div class="nav-right">
        <Link to="/register" className="btn">Register</Link>
        <Link to="/login" className="btn">Login</Link>
      </div>
    </nav>
  );
}

export default Header;