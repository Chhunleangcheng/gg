import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";


function Login() {
  return (

    <div className="container mt-5" style={{ maxWidth: "450px" }}>
      <div className="card p-4 shadow-sm">

        <h3 className="text-center mb-4">Login</h3>

        <form>
          {/* Full Name */}
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your full name"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              required
            />
          </div>

          {/* Button */}
          <button className="btn btn-primary w-100">Login</button>

          {/* Link */}
          <p className="text-center mt-3">
            Already have an account? <a href="/login">Login</a>
          </p>
        </form>

      </div>
    </div>
  );
}

export default Login;