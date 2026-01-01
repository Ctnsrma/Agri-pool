const mongoose = require('mongoose');

const transportRequestSchema = new mongoose.Schema(
  {
    farmer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Farmer reference is required'],
    },
    produceType: {
      type: String,
      required: [true, 'Please specify produce type'],
      enum: [
        'Vegetables',
        'Fruits',
        'Grains',
        'Dairy',
        'Spices',
        'Other',
      ],
    },
    quantity: {
      type: Number,
      required: [true, 'Please specify quantity'],
      min: [1, 'Quantity must be at least 1 kg'],
    },
    unit: {
      type: String,
      required: true,
      enum: ['kg', 'tons', 'bags', 'boxes'],
      default: 'kg',
    },
    pickupLocation: {
      type: String,
      required: [true, 'Please specify pickup location'],
    },
    destinationMarket: {
      type: String,
      required: [true, 'Please specify destination market'],
    },
    preferredDate: {
      type: Date,
      required: [true, 'Please specify preferred date'],
    },
    estimatedCost: {
      type: Number,
      required: true,
    },
    status: {
      type: String,
      enum: ['Open', 'Pooled', 'Assigned', 'InTransit', 'Completed', 'Cancelled'],
      default: 'Open',
    },
    pooledWith: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TransportRequest',
      },
    ],
    assignedDriver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    assignedVehicle: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Vehicle',
      default: null,
    },
    totalPooledQuantity: {
      type: Number,
      default: 0,
    },
    description: {
      type: String,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Populate farmer details before returning
transportRequestSchema.pre(/^find/, function (next) {
  if (this.options.lean) {
    next();
  } else {
    this.populate({ path: 'farmer', select: 'name email phone location' });
    this.populate({ path: 'assignedDriver', select: 'name phone' });
    this.populate({ path: 'assignedVehicle' });
    this.populate({ path: 'pooledWith' });
    next();
  }
});

module.exports = mongoose.model('TransportRequest', transportRequestSchema);
