const Vehicle = require('../models/Vehicle');

// @desc    Create vehicle
// @route   POST /api/vehicles
// @access  Private/Driver
exports.createVehicle = async (req, res, next) => {
  try {
    const {
      vehicleType,
      vehicleNumber,
      capacity,
      availableFrom,
      description,
    } = req.body;

    // Validate required fields
    if (!vehicleType || !vehicleNumber || !capacity || !availableFrom) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Check if vehicle already exists
    const existingVehicle = await Vehicle.findOne({
      vehicleNumber: vehicleNumber.toUpperCase(),
    });
    if (existingVehicle) {
      return res.status(400).json({
        success: false,
        message: 'Vehicle with this number already registered',
      });
    }

    const vehicle = await Vehicle.create({
      driver: req.user.id,
      vehicleType,
      vehicleNumber: vehicleNumber.toUpperCase(),
      capacity,
      availableFrom,
      description,
    });

    await vehicle.populate('driver', 'name email phone');

    res.status(201).json({
      success: true,
      message: 'Vehicle registered successfully',
      data: vehicle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create vehicle',
    });
  }
};

// @desc    Get driver's vehicles
// @route   GET /api/vehicles/my
// @access  Private/Driver
exports.getMyVehicles = async (req, res, next) => {
  try {
    const vehicles = await Vehicle.find({ driver: req.user.id });

    res.status(200).json({
      success: true,
      count: vehicles.length,
      data: vehicles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch vehicles',
    });
  }
};

// @desc    Get all available vehicles
// @route   GET /api/vehicles
// @access  Private
exports.getAvailableVehicles = async (req, res, next) => {
  try {
    const { status, vehicleType } = req.query;
    let query = { status: 'Available', verificationStatus: 'Verified' };

    if (status) query.status = status;
    if (vehicleType) query.vehicleType = vehicleType;

    const vehicles = await Vehicle.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: vehicles.length,
      data: vehicles,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch vehicles',
    });
  }
};

// @desc    Update vehicle status
// @route   PUT /api/vehicles/:id/status
// @access  Private/Driver
exports.updateVehicleStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const vehicle = await Vehicle.findById(id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found',
      });
    }

    // Check ownership
    if (vehicle.driver.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this vehicle',
      });
    }

    vehicle.status = status;
    await vehicle.save();

    res.status(200).json({
      success: true,
      message: 'Vehicle status updated',
      data: vehicle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update vehicle status',
    });
  }
};

// @desc    Update vehicle load
// @route   PUT /api/vehicles/:id/load
// @access  Private/Driver
exports.updateVehicleLoad = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { currentLoad } = req.body;

    const vehicle = await Vehicle.findById(id);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found',
      });
    }

    if (vehicle.driver.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this vehicle',
      });
    }

    if (currentLoad > vehicle.capacity) {
      return res.status(400).json({
        success: false,
        message: 'Load exceeds vehicle capacity',
      });
    }

    vehicle.currentLoad = currentLoad;
    await vehicle.save();

    res.status(200).json({
      success: true,
      message: 'Vehicle load updated',
      data: vehicle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update vehicle load',
    });
  }
};

// @desc    Verify vehicle (Admin only)
// @route   PUT /api/vehicles/:id/verify
// @access  Private/Admin
exports.verifyVehicle = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { verificationStatus } = req.body;

    const vehicle = await Vehicle.findByIdAndUpdate(
      id,
      { verificationStatus },
      { new: true }
    );

    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Vehicle verification status updated',
      data: vehicle,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to verify vehicle',
    });
  }
};
