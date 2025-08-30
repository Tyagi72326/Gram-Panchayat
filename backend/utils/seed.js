// File: backend/utils/seed.js
// A small seeder to create an admin user and some sample data
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Member = require('../models/Member');
const News = require('../models/News');
const Photo = require('../models/Photo');
const bcrypt = require('bcryptjs');

const run = async () => {
  await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/panchayat_demo');
  // create admin
  const adminEmail = 'admin@demo.com';
  let admin = await User.findOne({ email: adminEmail });
  if (!admin) {
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash('Admin@123', salt);
    admin = new User({ name: 'Admin Demo', email: adminEmail, password: hashed, role: 'admin' });
    await admin.save();
    console.log('Admin created: admin@demo.com / Admin@123');
  } else {
    console.log('Admin already exists');
  }

  // sample members
  await Member.deleteMany({});
  await Member.insertMany([
    { name: 'Ramesh Kumar', role: 'Sarpanch', contact: '+91-9999999991', photoUrl: '', bio: 'Sarpanch since 2022' },
    { name: 'Sita Devi', role: 'Panchayat Member', contact: '+91-9999999992', photoUrl: '', bio: 'Works on women welfare' }
  ]);
  console.log('Members seeded');

  // sample news
  await News.deleteMany({});
  await News.insertMany([
    { title: 'Road repair initiative', content: 'Road repair started from 1st July 2025. Please cooperate.' },
    { title: 'Health camp organized', content: 'Free health camp on 10th July 2025 at Panchayat Bhavan.' }
  ]);
  console.log('News seeded');

  // photos
  await Photo.deleteMany({});
  await Photo.insertMany([
    { title: 'Panchayat Office', url: 'images/photo1.jpg' },
    { title: 'Village Festival', url: 'images/photo2.jpg' },
    { title: 'Health Camp', url: 'images/photo3.jpg' }
  ]);
  console.log('Photos seeded');

  mongoose.connection.close();
  console.log('Seed finished');
};

run().catch(err => console.error(err));
