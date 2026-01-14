const mongoose = require("mongoose");

const kycSchema = new mongoose.Schema(
  {
    vehicleType: {
      type: String,
      required: true,
      trim: true,
    },
    manufactureYear: {
      type: Number,
      required: true,
    },
    model: {
      type: String,
      required: true,
      trim: true,
    },
    licensePlate: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "Electric", "Hybrid"],
      required: true,
    },
    color: {
      type: String,
      trim: true,
    },
    owner: {
      type: String,
      required: true,
      trim: true,
    },
    deviceId: {
      type: String,
      required: true,
      unique: true,
    },
    photo: {
      type: String, // store image URL or filename
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("KYC", kycSchema);
