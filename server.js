const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const gpsRoutes = require('./routes/GPSRoute');
const userRoutes = require('./routes/userRoute');
const authRoutes = require('./routes/authRoute');
const kycRoute = require("./routes/kycRoute");

const app = express();

   // ✅ CORS (IMPORTANT FIX)
app.use(cors({
  origin: "http://localhost:5173", // frontend (Vite)
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));

// JSON Middleware
app.use(express.json());

// DB
connectDB();

// Routes
app.get('/', (req, res) => {
  res.send('YatriTech GPS Location Service is running.');
});

app.use('/', gpsRoutes);
app.use('/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use("/api/kyc", kycRoute);

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
