const express = require('express');
const {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  deactivateUser,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Private routes
router.get('/me', protect, getUserProfile);
router.put('/me', protect, updateUserProfile);

// Admin routes
router.get('/', protect, authorize('Admin'), getAllUsers);
router.get('/:id', protect, authorize('Admin'), getUserById);
router.put('/:id/deactivate', protect, authorize('Admin'), deactivateUser);

module.exports = router;
