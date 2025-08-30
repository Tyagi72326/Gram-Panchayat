// File: frontend/src/pages/AdminPanel.js
import React, { useEffect, useState } from 'react';
import axios from '../api';

const AdminPanel = () => {
  const [members, setMembers] = useState([]);
  const [news, setNews] = useState([]);
  const [photos, setPhotos] = useState([]);

  const [memberForm, setMemberForm] = useState({name:'', role:'', contact:'', photoUrl:'', bio:''});
  const [newsForm, setNewsForm] = useState({title:'', content:''});
  const [photoForm, setPhotoForm] = useState({title:'', url:''});

  const fetchAll = async () => {
    const [mRes, nRes, pRes] = await Promise.all([
      axios.get('/panchayat/members'),
      axios.get('/panchayat/news'),
      axios.get('/panchayat/photos')
    ]);
    setMembers(mRes.data); setNews(nRes.data); setPhotos(pRes.data);
  };

  useEffect(()=>{ fetchAll(); }, []);

  const addMember = async (e) => {
    e.preventDefault();
    await axios.post('/panchayat/members', memberForm);
    setMemberForm({name:'', role:'', contact:'', photoUrl:'', bio:''});
    fetchAll();
  };

  const addNews = async (e) => {
    e.preventDefault();
    await axios.post('/panchayat/news', newsForm);
    setNewsForm({title:'', content:''});
    fetchAll();
  };

  const addPhoto = async (e) => {
    e.preventDefault();
    await axios.post('/panchayat/photos', photoForm);
    setPhotoForm({title:'', url:''});
    fetchAll();
  };

  const remove = async (type,id) => {
    if (!confirm('Delete item?')) return;
    await axios.delete(`/panchayat/${type}/${id}`);
    fetchAll();
  };

  return (
    <>
      <div className="card">
        <h3>Admin Panel</h3>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
          <div>
            <h4>Add Member</h4>
            <form className="form" onSubmit={addMember}>
              <input className="input" placeholder="Name" value={memberForm.name} onChange={e=>setMemberForm({...memberForm,name:e.target.value})} required/>
              <input className="input" placeholder="Role" value={memberForm.role} onChange={e=>setMemberForm({...memberForm,role:e.target.value})} required/>
              <input className="input" placeholder="Contact" value={memberForm.contact} onChange={e=>setMemberForm({...memberForm,contact:e.target.value})}/>
              <input className="input" placeholder="Photo URL (e.g., photo1.jpg or /images/photo1.jpg)" value={memberForm.photoUrl} onChange={e=>setMemberForm({...memberForm,photoUrl:e.target.value})}/>
              <textarea className="input" placeholder="Bio" value={memberForm.bio} onChange={e=>setMemberForm({...memberForm,bio:e.target.value})}/>
              <button className="btn">Add Member</button>
            </form>
          </div>

          <div>
            <h4>Add News</h4>
            <form className="form" onSubmit={addNews}>
              <input className="input" placeholder="Title" value={newsForm.title} onChange={e=>setNewsForm({...newsForm,title:e.target.value})} required/>
              <textarea className="input" placeholder="Content" value={newsForm.content} onChange={e=>setNewsForm({...newsForm,content:e.target.value})} required/>
              <button className="btn">Add News</button>
            </form>
          </div>

          <div>
            <h4>Add Photo</h4>
            <form className="form" onSubmit={addPhoto}>
              <input className="input" placeholder="Title" value={photoForm.title} onChange={e=>setPhotoForm({...photoForm,title:e.target.value})}/>
              <input className="input" placeholder="URL (e.g., photo1.jpg or /images/photo1.jpg)" value={photoForm.url} onChange={e=>setPhotoForm({...photoForm,url:e.target.value})} required/>
              <button className="btn">Add Photo</button>
            </form>
          </div>

          <div>
            <h4>Existing Members</h4>
            <table className="table">
              <thead><tr><th>Name</th><th>Role</th><th>Actions</th></tr></thead>
              <tbody>{members.map(m=>(
                <tr key={m._id}><td>{m.name}</td><td>{m.role}</td><td><button className="btn" onClick={()=>remove('members',m._id)}>Delete</button></td></tr>
              ))}</tbody>
            </table>
          </div>

          <div>
            <h4>Existing News</h4>
            <table className="table">
              <thead><tr><th>Title</th><th>Actions</th></tr></thead>
              <tbody>{news.map(n=>(
                <tr key={n._id}><td>{n.title}</td><td><button className="btn" onClick={()=>remove('news',n._id)}>Delete</button></td></tr>
              ))}</tbody>
            </table>
          </div>

          <div>
            <h4>Existing Photos</h4>
            <table className="table">
              <thead><tr><th>Title</th><th>URL</th><th>Actions</th></tr></thead>
              <tbody>{photos.map(p=>(
                <tr key={p._id}><td>{p.title}</td><td>{p.url}</td><td><button className="btn" onClick={()=>remove('photos',p._id)}>Delete</button></td></tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminPanel;
