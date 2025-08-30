// File: frontend/src/pages/News.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

const News = () => {
  const [news, setNews] = useState([]);

  useEffect(() => {
    axios.get('/panchayat/news').then(res => setNews(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h3>News & Updates</h3>
      <div  className="news-item">
              <h4>Cyber-fraud in Aligarh gram panchayat</h4>
              {/* <div className="small-muted">{new Date(n.date).toLocaleDateString()}</div> */}
              <p>Preparations are underway for the upcoming three-tier panchayat polls. The government has proposed ending the tenure of current gram panchayats established after the 2021 elections. Delimitation and reorganization efforts are in progress following urban expansion, with 512 gram panchayats dissolved and 9 newly created.</p>
            </div>
             <div  className="news-item">
              <h4>Uttar Pradesh gears up for 2026 panchayat elections</h4>
              {/* <div className="small-muted">{new Date(n.date).toLocaleDateString()}</div> */}
              <p>A serious breach occurred when the village panchayat secretary’s login was hacked, resulting in 597 fake birth certificates being issued across multiple states. An FIR has been registered, and investigations are actively underway.</p>
            </div>
<div  className="news-item">
              <h4>Panchayat elections stayed by High Court
</h4>
              {/* <div className="small-muted">{new Date(n.date).toLocaleDateString()}</div> */}
              <p>On August 25, 2025, the Rajasthan High Court's division bench stayed a single-bench order that had mandated holding gram panchayat and municipal elections by August 18. This means the election schedule is now open-ended, pending a new date from the Election Commission.</p>
            </div>


    </div>
  );
};

export default News;
