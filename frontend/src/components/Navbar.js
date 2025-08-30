// File: frontend/src/components/Navbar.js
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ auth, logout }) => {
  return (
    <nav className="navbar container">
      <div className="brand">Gram Panchayat Longwala</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/news">News</Link>
        <Link to="/members">Members</Link>
        <Link to="/contact">Contact</Link>
        {auth ? (
          <>
            {auth.user?.role === 'admin' && <Link to="/admin">Admin</Link>}
            <a href="#!" onClick={logout}>Logout</a>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
