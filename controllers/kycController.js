const KYC = require("../models/Kyc");

// CREATE KYC
exports.createKYC = async (req, res) => {
  try {
    const {
      vehicleType,
      manufactureYear,
      model,
      licensePlate,
      fuelType,
      color,
      owner,
      deviceId,
    } = req.body;

    const photo = req.file ? req.file.filename : null;

    const newKYC = new KYC({
      vehicleType,
      manufactureYear,
      model,
      licensePlate,
      fuelType,
      color,
      owner,
      deviceId,
      photo,
    });

    await newKYC.save();

    res.status(201).json({
      success: true,
      message: "KYC submitted successfully",
      data: newKYC,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL KYC
exports.getAllKYC = async (req, res) => {
  try {
    const kycs = await KYC.find().sort({ createdAt: -1 });
    res.status(200).json(kycs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET KYC BY DEVICE ID
exports.getKYCByDeviceId = async (req, res) => {
  try {
    const kyc = await KYC.findOne({ deviceId: req.params.deviceId });
    if (!kyc) {
      return res.status(404).json({ message: "KYC not found" });
    }
    res.status(200).json(kyc);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
