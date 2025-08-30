// File: frontend/src/App.js
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
import axios, { setAuthToken } from './api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import News from './pages/News';
import Members from './pages/Members';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminPanel from './pages/AdminPanel';
import ProtectedRoute from './components/ProtectedRoute';
import jwtDecode from 'jwt-decode';

function AppWrapper(){
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setAuthToken(token);
        return { token, user: decoded };
      } catch(e){ return null; }
    }
    return null;
  });

  useEffect(()=>{
    if (auth?.token) setAuthToken(auth.token);
  }, [auth]);

  const logout = () => {
    localStorage.removeItem('token');
    setAuthToken(null);
    setAuth(null);
  }

  return (
    <BrowserRouter>
      <Navbar auth={auth} logout={logout}/>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home auth={auth} />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/news" element={<News />} />
          <Route path="/members" element={<Members />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login setAuth={setAuth} />} />
          <Route path="/register" element={<Register setAuth={setAuth} />} />
          <Route path="/admin" element={
            <ProtectedRoute auth={auth} role="admin">
              <AdminPanel />
            </ProtectedRoute>} />
          <Route path="*" element={<div>Page not found. <Link to="/">Go Home</Link></div>} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

export default AppWrapper;
