// File: backend/models/Photo.js
const mongoose = require('mongoose');

const PhotoSchema = new mongoose.Schema({
  title: { type: String },
  url: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Photo', PhotoSchema);
