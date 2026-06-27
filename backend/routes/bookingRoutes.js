const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getBookings,
  updateBooking
} = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middleware/auth');

router.route('/')
  .post(protect, createBooking)
  .get(protect, adminOnly, getBookings);

router.route('/mybookings')
  .get(protect, getMyBookings);

router.route('/:id')
  .put(protect, updateBooking);

module.exports = router;
