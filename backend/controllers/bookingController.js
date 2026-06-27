const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');
const Driver = require('../models/Driver');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  const {
    customerName,
    phone,
    pickupLocation,
    destination,
    vehicleType,
    bookingDate,
    bookingTime,
    loadDescription,
    notes
  } = req.body;

  try {
    const booking = await Booking.create({
      customer: req.user._id,
      customerName,
      phone,
      pickupLocation,
      destination,
      vehicleType,
      bookingDate,
      bookingTime,
      loadDescription,
      notes: notes || '',
      status: 'Pending'
    });

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user's bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ customer: req.user._id })
      .populate('vehicle')
      .populate('driver')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('customer', 'name email phone')
      .populate('vehicle')
      .populate('driver')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking (status, vehicle assign, driver assign)
// @route   PUT /api/bookings/:id
// @access  Private
const updateBooking = async (req, res) => {
  const { status, vehicleId, driverId } = req.body;

  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Auth check: Admin can update anything, customer can only cancel if pending
    if (req.user.role !== 'admin' && booking.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to modify this booking' });
    }

    if (req.user.role !== 'admin') {
      // Customer cancels
      if (status === 'Rejected' || status === 'Cancelled') {
        booking.status = 'Rejected';
      } else {
        return res.status(400).json({ message: 'Customers can only cancel bookings' });
      }
    } else {
      // Admin update
      if (status) {
        booking.status = status;
      }

      if (vehicleId !== undefined) {
        booking.vehicle = vehicleId || null;
      }

      if (driverId !== undefined) {
        booking.driver = driverId || null;
      }
    }

    const updatedBooking = await booking.save();
    
    // Auto-update vehicle and driver availability if completed or assigned
    if (booking.vehicle && (booking.status === 'Completed' || booking.status === 'Rejected')) {
      await Vehicle.findByIdAndUpdate(booking.vehicle, { availability: true });
    } else if (booking.vehicle && booking.status !== 'Pending') {
      await Vehicle.findByIdAndUpdate(booking.vehicle, { availability: false });
    }

    if (booking.driver && (booking.status === 'Completed' || booking.status === 'Rejected')) {
      await Driver.findByIdAndUpdate(booking.driver, { status: 'Available' });
    } else if (booking.driver && booking.status !== 'Pending') {
      await Driver.findByIdAndUpdate(booking.driver, { status: 'On Trip' });
    }

    // Refresh response
    const populated = await Booking.findById(updatedBooking._id)
      .populate('customer', 'name email phone')
      .populate('vehicle')
      .populate('driver');

    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookings,
  updateBooking
};
