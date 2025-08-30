// File: frontend/src/pages/Home.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

const Home = ({ auth }) => {
  const [overview, setOverview] = useState(null);
  let url = ["https://res.cloudinary.com/dem9abeud/image/upload/v1756456953/photo2_nu2zq3.jpg","https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo1_eyq56j.jpg","https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo3_im5aks.jpg"]; 
  let i = 0;
  useEffect(() => {
    axios.get('/panchayat/overview').then(res => setOverview(res.data)).catch(err => console.error(err));
  }, []);

  if (!overview) return <div className="card">Loading overview...</div>;

  return (
    <>
      <div className="hero card">
        <div className="left">
          <h1>{overview.name}</h1>
          <p>{overview.about}</p>
          <div style={{marginTop:12}}>
            <strong>Contact:</strong> {overview.contact.phone} • {overview.contact.email}
          </div>
          <div style={{marginTop:8}}>
            <a className="btn" href={`mailto:${overview.contact.email}`}>Email Panchayat</a>
          </div>
        </div>
        <div style={{width:260}}>
          <img src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo1_eyq56j.jpg" alt="office" style={{width:'100%',borderRadius:12}} />
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Latest News</h3>
          <div  className="news-item">
              <h4>Cyber-fraud in Aligarh gram panchayat</h4>
              {/* <div className="small-muted">{new Date(n.date).toLocaleDateString()}</div> */}
              <p>A serious breach occurred when the village panchayat secretary’s login was hacked, resulting in 597 fake birth certificates being issued across multiple states. An FIR has been registered, and investigations are actively underway.</p>
            </div>
        </div>

        <div className="card">
          <h3>Photo Gallery</h3>
          <div className="gallery">
                        <img src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456953/photo2_nu2zq3.jpg" alt="sample" />
            <img src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo1_eyq56j.jpg" alt="sample" />
            <img src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo3_im5aks.jpg" alt="sample" />


          </div>
        </div>

        <div className="card">
          <h3>Contact & Social</h3>
          <p><strong>Address:</strong> {overview.contact.address}</p>
          <p><strong>Phone:</strong> {overview.contact.phone}</p>
          <p><strong>Follow:</strong></p>
          <div style={{display:'flex',gap:8}}>
            <a className="btn secondary" href={overview.social.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a className="btn secondary" href={overview.social.instagram} target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
