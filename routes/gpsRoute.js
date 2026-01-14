const express = require('express');
const router = express.Router();

const { saveGPS, getAllGPS } = require('../controllers/GPSController');

// Health check (optional)
router.get('/', (req, res) => {
  res.send('GPS route working');
});

// IoT → Backend
router.post('/gps', saveGPS);

// Frontend → Backend
router.get('/gps', getAllGPS);

module.exports = router;
