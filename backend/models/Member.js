// File: backend/models/Member.js
const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true }, // ex: Sarpanch, Member
  contact: { type: String },
  photoUrl: { type: String },
  bio: { type: String }
});

module.exports = mongoose.model('Member', MemberSchema);
