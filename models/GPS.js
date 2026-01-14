const mongoose = require('mongoose');
const gpsSchema = new mongoose.Schema({
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  },
  infotype: {
    type: String,
    required: true
  },
  deviceId: {
    type: String,
    required: true
  },
  licenseNo: {
    type: String,
  }
}, { timestamps: true });
module.exports = mongoose.model('GPS', gpsSchema);
