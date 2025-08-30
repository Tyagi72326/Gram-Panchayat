// File: backend/routes/panchayat.js
const express = require('express');
const router = express.Router();
const pCtrl = require('../controllers/panchayatController');
const auth = require('../middleware/authMiddleware');
const role = require('../middleware/roleMiddleware');

// public overview
router.get('/overview', pCtrl.getOverview);

// members
router.get('/members', pCtrl.getMembers);
router.post('/members', auth, role('admin'), pCtrl.addMember);
router.delete('/members/:id', auth, role('admin'), pCtrl.deleteMember);

// news
router.get('/news', pCtrl.getNews);
router.post('/news', auth, role('admin'), pCtrl.addNews);
router.delete('/news/:id', auth, role('admin'), pCtrl.deleteNews);

// photos
router.get('/photos', pCtrl.getPhotos);
router.post('/photos', auth, role('admin'), pCtrl.addPhoto);
router.delete('/photos/:id', auth, role('admin'), pCtrl.deletePhoto);

module.exports = router;
