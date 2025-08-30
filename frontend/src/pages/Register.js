// File: frontend/src/pages/Register.js
import React, { useState } from 'react';
import axios from '../api';
import { useNavigate } from 'react-router-dom';

const Register = ({ setAuth }) => {
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('/auth/register', { name, email, password });
      localStorage.setItem('token', res.data.token);
      setAuth({ token: res.data.token, user: res.data.user });
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Register failed');
    }
  };

  return (
    <div className="card">
      <h3>Register</h3>
      <form className="form" onSubmit={submit}>
        <input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} required/>
        <input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
        <input className="input" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/>
        <button className="btn">Register</button>
      </form>
    </div>
  );
};

export default Register;
