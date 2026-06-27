const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
  vehicleName: {
    type: String,
    required: true,
    trim: true
  },
  vehicleType: {
    type: String,
    required: true,
    enum: ['Bore Lorry', 'Water Tanker', 'Goods Transport', 'Construction Material Transport', 'Heavy Vehicle Rental', 'Mini Truck', 'Other'],
    default: 'Mini Truck'
  },
  registrationNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  capacity: {
    type: String,
    required: true,
    trim: true
  },
  availability: {
    type: Boolean,
    default: true
  },
  image: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Vehicle', vehicleSchema);
