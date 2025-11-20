import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';


function Nav() {
return (
<nav className="bg-slate-800 text-white p-4 flex gap-4">
<Link to="/" className="font-semibold">Home</Link>
<Link to="/teacher" className="hover:underline">Teacher</Link>
<Link to="/student" className="hover:underline">Student</Link>
</nav>
);
}