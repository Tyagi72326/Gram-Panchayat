// File: frontend/src/pages/Contact.js
import React, { useState } from 'react';

const Contact = () => {
  const [msg, setMsg] = useState('');
  const send = (e) => {
    e.preventDefault();
    alert('Demo: message sent (not really). Message: ' + msg);
    setMsg('');
  };

  return (
    <div className="card">
      <h3>Contact Panchayat</h3>
      <form className="form" onSubmit={send}>
        <input className="input" placeholder="Your name" required/>
        <input className="input" placeholder="Email" type="email" required/>
        <textarea className="input" placeholder="Message" value={msg} onChange={e=>setMsg(e.target.value)} />
        <button className="btn">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
