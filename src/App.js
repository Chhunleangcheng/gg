import logo from "./logo.svg";
import "./App.css";
import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./page/Home";
import Teacher from "./page/Teacher";
import Student from "./page/Student";
import MainLayout from "./layout/MainLayout";
import Register from "./page/Register";
import Login from "./page/Login";

function App() {
  return (  
    <Routes element={<MainLayout />}>
      <Route path="/" element={<Home />} />
      <Route path="/teacher" element={<Teacher />} />
      <Route path="/student" element={<Student />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
    </Routes>   
  );
}

export default App;
