const express = require('express');
const router = express.Router();

const userController = require('../controllers/UserCotroller');
const { verifyToken, isAdmin } = require('../middlewares/authMiddleware');

/**
 * 🔐 CREATE USER
 * (Admin only)
 */
router.post('/',verifyToken,isAdmin,userController.createUser);

/**
 * 🔐 GET ALL USERS
 * (Admin only)
 */
router.get('/',verifyToken,isAdmin,userController.getAllUsers);

/**
 * 🔐 GET USER BY ID
 * (Any authenticated user)
 */
router.get('/:id',verifyToken,userController.getUserById);

/**
 * 🔐 UPDATE USER
 * (Any authenticated user)
 */
router.put('/:id',verifyToken,userController.updateUser);

/**
 * 🔐 DELETE USER
 * (Admin only)
 */
router.delete('/:id',verifyToken,isAdmin,userController.deleteUser);

module.exports = router;
