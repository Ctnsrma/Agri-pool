const express = require('express');
const {
  createVehicle,
  getMyVehicles,
  getAvailableVehicles,
  updateVehicleStatus,
  updateVehicleLoad,
  verifyVehicle,
} = require('../controllers/vehicleController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Driver routes
router.post('/', protect, authorize('Driver'), createVehicle);
router.get('/my', protect, authorize('Driver'), getMyVehicles);
router.put('/:id/status', protect, authorize('Driver'), updateVehicleStatus);
router.put('/:id/load', protect, authorize('Driver'), updateVehicleLoad);

// Public for all authenticated users
router.get('/', protect, getAvailableVehicles);

// Admin routes
router.put('/:id/verify', protect, authorize('Admin'), verifyVehicle);

module.exports = router;
