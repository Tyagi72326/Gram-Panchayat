// File: frontend/src/pages/Members.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

const Members = () => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    axios.get('/panchayat/members').then(res => setMembers(res.data)).catch(err => console.error(err));
  }, []);

  return (
    <div className="card">
      <h3>Panchayat Members</h3>
 <div className="member" style={{marginBottom:12}}>
            <img src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456953/photo2_nu2zq3.jpg" alt="sample" />
          <div>
            <div style={{fontWeight:600}}>Ansh Tyagi</div>
            <div className="small-muted">Student • 9897251816</div>
            <div style={{marginTop:6}}>Ansh Tyagi is a motivated and detail-oriented professional with a strong interest in software development and problem-solving. Skilled in JavaScript, React, Node.js, and modern web technologies, Ansh is continuously building projects to strengthen both frontend and backend expertise. With experience in preparing for competitive exams like SSC CGL while balancing technical learning, Ansh brings persistence, adaptability, and a results-driven mindset to every challenge.</div>
          </div>
        </div>

         <div className="member" style={{marginBottom:12}}>
            <img src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456953/photo2_nu2zq3.jpg" alt="sample" />
          <div>
            <div style={{fontWeight:600}}>Shubham</div>
            <div className="small-muted">Student • 9897251816</div>
            <div style={{marginTop:6}}>Shubham is a motivated and detail-oriented professional with a strong interest in software development and problem-solving. Skilled in JavaScript, React, Node.js, and modern web technologies, Shubham is continuously building projects to strengthen both frontend and backend expertise. With experience in preparing for competitive exams like SSC CGL while balancing technical learning, Shubham brings persistence, adaptability, and a results-driven mindset to every challenge.</div>
          </div>
        </div>

        <div className="member" style={{marginBottom:12}}>
            <img src="https://res.cloudinary.com/dem9abeud/image/upload/v1756456952/photo3_im5aks.jpg" alt="sample" />
          <div>
            <div style={{fontWeight:600}}>Shivam</div>
            <div className="small-muted">Student • 9897251816</div>
            <div style={{marginTop:6}}>Shivam is a motivated and detail-oriented professional with a strong interest in software development and problem-solving. Skilled in JavaScript, React, Node.js, and modern web technologies, Shivam is continuously building projects to strengthen both frontend and backend expertise. With experience in preparing for competitive exams like SSC CGL while balancing technical learning, Shivam brings persistence, adaptability, and a results-driven mindset to every challenge.</div>
          </div>
        </div>
    </div>

    
  );
};

export default Members;
