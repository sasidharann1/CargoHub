const express = require('express');
const router = express.Router();
const {
  getDrivers,
  createDriver,
  updateDriver,
  deleteDriver
} = require('../controllers/driverController');
const { protect, adminOnly } = require('../middleware/auth');

router.route('/')
  .get(protect, adminOnly, getDrivers)
  .post(protect, adminOnly, createDriver);

router.route('/:id')
  .put(protect, adminOnly, updateDriver)
  .delete(protect, adminOnly, deleteDriver);

module.exports = router;
