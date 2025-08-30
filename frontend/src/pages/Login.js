// File: frontend/src/pages/Login.js
import React, { useState } from 'react';
import axios from '../api';
import { useNavigate } from 'react-router-dom';

const Login = ({ setAuth }) => {
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setAuth({ token: res.data.token, user: res.data.user });
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="card">
      <h3>Login</h3>
      <form className="form" onSubmit={submit}>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        <button className="btn">Login</button>
      </form>
      <div style={{marginTop:10}} className="small-muted">
        Demo admin: admin@demo.com / Admin@123 (if you run backend seed). Create account to test user role.
      </div>
    </div>
  );
};

export default Login;
