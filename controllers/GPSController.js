const GPS = require('../models/GPS');
const deviceMap = require('../config/deviceMap');

exports.saveGPS = async (req, res) => {
  const gpsData = req.body;

  if (!Array.isArray(gpsData)) {
    return res.status(400).json({ error: 'Payload must be an array' });
  }

  try {
    const saved = [];

    for (const item of gpsData) {
      const { latitude, longitude, infotype, deviceId } = item;

      if (!latitude || !longitude || !infotype || !deviceId) {
        continue; // skip invalid item
      }

      const licenseNo = deviceMap[deviceId] || "UNKNOWN";

      const gps = new GPS({
        latitude: Number(latitude),
        longitude: Number(longitude),
        infotype,
        deviceId,
        licenseNo
      });

      await gps.save();
      saved.push(gps);
    }

    if (saved.length === 0) {
      return res.status(400).json({ error: 'No valid GPS data to save' });
    }

    res.status(201).json({ message: 'GPS data saved', saved });
  } catch (err) {
    console.error('Error saving GPS:', err);
    res.status(500).json({ error: 'Server error' });
  }
};

// GET /gps → Return all devices for map
exports.getAllGPS = async (req, res) => {
  try {
    const gpsList = await GPS.find().sort({ createdAt: -1 });

    // Map only required fields
    const result = gpsList.map(gps => ({
      latitude: gps.latitude,
      longitude: gps.longitude,
      deviceId: gps.deviceId,
      licenseNo: gps.licenseNo,
      infotype: gps.infotype
    }));

    res.json(result);
  } catch (err) {
    console.error('Error fetching GPS:', err);
    res.status(500).json({ error: 'Server error' });
  }
};
