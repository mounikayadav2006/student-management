import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div>
      <h1>Student Management System</h1>
      <Link to="/">Home</Link> | 
      <Link to="/login"> Login</Link> | 
      <Link to="/register"> Register</Link> | 
      <Link to="/contact"> Contact</Link> | 
      <Link to="/about"> About</Link>
      <hr />
    </div>
  );
}

export default Navbar;