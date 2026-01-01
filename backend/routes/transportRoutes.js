const express = require('express');
const {
  createTransportRequest,
  getMyTransportRequests,
  getAllTransportRequests,
  joinTransportRequest,
  updateTransportStatus,
  assignDriver,
} = require('../controllers/transportController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Farmer routes
router.post('/', protect, authorize('Farmer'), createTransportRequest);
router.get('/my', protect, authorize('Farmer'), getMyTransportRequests);
router.put('/:id/join', protect, authorize('Farmer'), joinTransportRequest);

// Driver routes
router.put('/:id/assign-driver', protect, authorize('Driver'), assignDriver);

// Public for drivers and farmers
router.get('/', protect, getAllTransportRequests);
router.put('/:id/status', protect, updateTransportStatus);

module.exports = router;
