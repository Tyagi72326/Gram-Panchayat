// File: backend/controllers/panchayatController.js
// CRUD for members, news, photos and public fetch endpoints
const Member = require('../models/Member');
const News = require('../models/News');
const Photo = require('../models/Photo');

const getOverview = async (req, res) => {
  try {
    // return panchayat basic details + small sample
    const members = await Member.find().limit(5);
    const news = await News.find().sort({ date: -1 }).limit(3);
    const photos = await Photo.find().sort({ uploadedAt: -1 }).limit(5);
    res.json({
      name: 'Gram Panchayat Longwala (Demo)',
      about:
        'This is a demo Gram Panchayat website prototype created for an assignment. We aim to serve our community through transparent governance and efficient public services.',
      members,
      news,
      photos,
      social: {
        facebook: 'https://facebook.com/yourpanchayat',
        twitter: 'https://twitter.com/yourpanchayat',
        instagram: 'https://instagram.com/yourpanchayat'
      },
      contact: {
        phone: '+91-9876543210',
        email: 'info@longwala-panchayat.demo',
        address: 'Village Longwala, District Demo, State Demo, India'
      }
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

// members
const getMembers = async (req, res) => {
  const members = await Member.find();
  res.json(members);
};
const addMember = async (req, res) => {
  const { name, role, contact, photoUrl, bio } = req.body;
  const member = new Member({ name, role, contact, photoUrl, bio });
  await member.save();
  res.json(member);
};
const deleteMember = async (req, res) => {
  await Member.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};

// news
const getNews = async (req, res) => {
  const news = await News.find().sort({ date: -1 });
  res.json(news);
};
const addNews = async (req, res) => {
  const { title, content } = req.body;
  const news = new News({ title, content });
  await news.save();
  res.json(news);
};
const deleteNews = async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};

// photos
const getPhotos = async (req, res) => {
  const photos = await Photo.find().sort({ uploadedAt: -1 });
  res.json(photos);
};
const addPhoto = async (req, res) => {
  const { title, url } = req.body;
  const photo = new Photo({ title, url });
  await photo.save();
  res.json(photo);
};
const deletePhoto = async (req, res) => {
  await Photo.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};

module.exports = {
  getOverview,
  getMembers, addMember, deleteMember,
  getNews, addNews, deleteNews,
  getPhotos, addPhoto, deletePhoto
};
