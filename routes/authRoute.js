const express = require('express');
const router = express.Router();
const authController = require('../controllers/AuthController');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

// Signup
router.post('/signup', authController.signup);

// Login
router.post('/login', authController.login);

// Example protected route for admin only
router.get('/admin', verifyToken, isAdmin, (req, res) => {
  res.json({ message: 'Welcome admin!', user: req.user });
});

// Example protected route for any authenticated user
router.get('/profile', verifyToken, (req, res) => {
  res.json({ message: 'User profile', user: req.user });
});

module.exports = router;
