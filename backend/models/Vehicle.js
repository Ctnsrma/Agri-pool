const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema(
  {
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Driver reference is required'],
    },
    vehicleType: {
      type: String,
      required: [true, 'Please specify vehicle type'],
      enum: ['Auto', 'Truck', 'Van', 'Tempo', 'Lorry'],
    },
    vehicleNumber: {
      type: String,
      required: [true, 'Please provide vehicle number'],
      unique: true,
      uppercase: true,
    },
    capacity: {
      type: Number,
      required: [true, 'Please specify vehicle capacity in kg'],
      min: [100, 'Minimum capacity is 100 kg'],
    },
    currentLoad: {
      type: Number,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: ['Available', 'InTransit', 'Maintenance', 'Inactive'],
      default: 'Available',
    },
    availableFrom: {
      type: Date,
      required: [true, 'Please specify when vehicle is available'],
    },
    description: {
      type: String,
      maxlength: [300, 'Description cannot exceed 300 characters'],
    },
    verificationStatus: {
      type: String,
      enum: ['Pending', 'Verified', 'Rejected'],
      default: 'Pending',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

// Populate driver details
vehicleSchema.pre(/^find/, function (next) {
  this.populate({ path: 'driver', select: 'name email phone' });
  next();
});

// Get available capacity
vehicleSchema.methods.getAvailableCapacity = function () {
  return this.capacity - this.currentLoad;
};

module.exports = mongoose.model('Vehicle', vehicleSchema);
