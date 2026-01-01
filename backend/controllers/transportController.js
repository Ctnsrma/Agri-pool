const TransportRequest = require('../models/TransportRequest');
const Vehicle = require('../models/Vehicle');

// @desc    Create transport request
// @route   POST /api/transport
// @access  Private/Farmer
exports.createTransportRequest = async (req, res, next) => {
  try {
    const {
      produceType,
      quantity,
      unit,
      pickupLocation,
      destinationMarket,
      preferredDate,
      estimatedCost,
      description,
    } = req.body;

    // Validate required fields
    if (
      !produceType ||
      !quantity ||
      !pickupLocation ||
      !destinationMarket ||
      !preferredDate ||
      !estimatedCost
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const transportRequest = await TransportRequest.create({
      farmer: req.user.id,
      produceType,
      quantity,
      unit: unit || 'kg',
      pickupLocation,
      destinationMarket,
      preferredDate,
      estimatedCost,
      description,
      totalPooledQuantity: quantity,
    });

    await transportRequest.populate('farmer', 'name email phone location');

    res.status(201).json({
      success: true,
      message: 'Transport request created successfully',
      data: transportRequest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create transport request',
    });
  }
};

// @desc    Get user's transport requests
// @route   GET /api/transport/my
// @access  Private
exports.getMyTransportRequests = async (req, res, next) => {
  try {
    const requests = await TransportRequest.find({ farmer: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch requests',
    });
  }
};

// @desc    Get all open transport requests
// @route   GET /api/transport
// @access  Private
exports.getAllTransportRequests = async (req, res, next) => {
  try {
    const { status, produceType, location } = req.query;
    let query = {};

    if (status) query.status = status;
    if (produceType) query.produceType = produceType;
    if (location) query.destinationMarket = { $regex: location, $options: 'i' };

    // Exclude user's own requests
    if (req.user.role === 'Farmer') {
      query.farmer = { $ne: req.user.id };
    }

    const requests = await TransportRequest.find(query)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to fetch requests',
    });
  }
};

// @desc    Join pooled transport request
// @route   PUT /api/transport/:id/join
// @access  Private/Farmer
exports.joinTransportRequest = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid quantity',
      });
    }

    // Get the pooled request
    const pooledRequest = await TransportRequest.findById(id);
    if (!pooledRequest) {
      return res.status(404).json({
        success: false,
        message: 'Transport request not found',
      });
    }

    if (pooledRequest.farmer.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: 'Cannot join your own request',
      });
    }

    if (pooledRequest.status === 'Assigned' || pooledRequest.status === 'InTransit' || pooledRequest.status === 'Completed') {
      return res.status(400).json({
        success: false,
        message: 'Cannot join a request that is already in progress',
      });
    }

    // Create new transport request for joining farmer
    const newRequest = await TransportRequest.create({
      farmer: req.user.id,
      produceType: pooledRequest.produceType,
      quantity,
      unit: pooledRequest.unit,
      pickupLocation: pooledRequest.pickupLocation,
      destinationMarket: pooledRequest.destinationMarket,
      preferredDate: pooledRequest.preferredDate,
      estimatedCost: (pooledRequest.estimatedCost / pooledRequest.totalPooledQuantity) * quantity,
      status: 'Pooled',
      pooledWith: [pooledRequest._id],
      totalPooledQuantity: quantity,
    });

    // Update original request
    pooledRequest.pooledWith.push(newRequest._id);
    pooledRequest.totalPooledQuantity += quantity;
    pooledRequest.status = 'Pooled';
    await pooledRequest.save();

    await newRequest.populate('farmer', 'name email phone location');

    res.status(200).json({
      success: true,
      message: 'Successfully joined pooled transport',
      data: newRequest,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to join transport request',
    });
  }
};

// @desc    Update transport request status
// @route   PUT /api/transport/:id/status
// @access  Private/Driver or Farmer
exports.updateTransportStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['Open', 'Pooled', 'Assigned', 'InTransit', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status provided',
      });
    }

    const request = await TransportRequest.findById(id);
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Transport request not found',
      });
    }

    // Only farmer or assigned driver can update
    if (
      request.farmer.toString() !== req.user.id &&
      request.assignedDriver?.toString() !== req.user.id &&
      req.user.role !== 'Admin'
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this request',
      });
    }

    request.status = status;
    await request.save();

    res.status(200).json({
      success: true,
      message: 'Status updated successfully',
      data: request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to update status',
    });
  }
};

// @desc    Assign driver to transport request
// @route   PUT /api/transport/:id/assign-driver
// @access  Private/Driver
exports.assignDriver = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { vehicleId } = req.body;

    // Get request
    const request = await TransportRequest.findById(id);
    if (!request) {
      return res.status(404).json({
        success: false,
        message: 'Transport request not found',
      });
    }

    // Get vehicle
    const vehicle = await Vehicle.findById(vehicleId);
    if (!vehicle) {
      return res.status(404).json({
        success: false,
        message: 'Vehicle not found',
      });
    }

    // Check if vehicle belongs to driver
    if (vehicle.driver.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Vehicle does not belong to you',
      });
    }

    // Check vehicle capacity
    if (vehicle.getAvailableCapacity() < request.totalPooledQuantity) {
      return res.status(400).json({
        success: false,
        message: 'Vehicle capacity is not sufficient',
      });
    }

    // Update request
    request.assignedDriver = req.user.id;
    request.assignedVehicle = vehicleId;
    request.status = 'Assigned';
    await request.save();

    // Update vehicle load
    vehicle.currentLoad += request.totalPooledQuantity;
    vehicle.status = 'InTransit';
    await vehicle.save();

    res.status(200).json({
      success: true,
      message: 'Driver assigned successfully',
      data: request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to assign driver',
    });
  }
};
