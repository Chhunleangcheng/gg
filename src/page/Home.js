
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Header from "../Header";
import { Outlet } from "react-router-dom";


function Home() {
  return (
    <div>
      <Header />
       <Outlet />
    </div>
  );
}

export default Home;