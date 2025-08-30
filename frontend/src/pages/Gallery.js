// File: frontend/src/pages/Gallery.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

const Gallery = () => {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    axios.get('/panchayat/photos').then(res => setPhotos(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h3>Photo Gallery</h3>
      <div className="gallery">
        {photos.map((p) => (
          <img key={p._id} src={p.url.startsWith('http') ? p.url : p.url.startsWith('/images/') ? p.url : `/images/${p.url}`} alt={p.title}/>
        ))}
        {photos.length===0 && (
          <>
            <img className="card" src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456953/photo2_nu2zq3.jpg" alt="sample" />
            <img className="card" src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo1_eyq56j.jpg" alt="sample" />
            <img className="card" src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo3_im5aks.jpg" alt="sample" />
          </>
        )}
      </div>
    </div>
  );
};

export default Gallery;
