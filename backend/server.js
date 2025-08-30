// File: backend/server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Connect DB
connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/panchayat_demo');

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/panchayat', require('./routes/panchayat'));

// Serve static images from frontend public folder
app.use('/images', express.static(path.join(__dirname, '../frontend/public/images')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
