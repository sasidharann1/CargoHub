const Driver = require('../models/Driver');

// @desc    Get all drivers
// @route   GET /api/drivers
// @access  Private/Admin
const getDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find({}).populate('assignedVehicle');
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a driver
// @route   POST /api/drivers
// @access  Private/Admin
const createDriver = async (req, res) => {
  const { name, phone, licenseNumber, assignedVehicle, status } = req.body;

  try {
    const licenseExists = await Driver.findOne({ licenseNumber });
    if (licenseExists) {
      return res.status(400).json({ message: 'Driver with this license number already exists' });
    }

    const driver = await Driver.create({
      name,
      phone,
      licenseNumber,
      assignedVehicle: assignedVehicle || null,
      status: status || 'Available'
    });

    res.status(201).json(driver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a driver
// @route   PUT /api/drivers/:id
// @access  Private/Admin
const updateDriver = async (req, res) => {
  const { name, phone, licenseNumber, assignedVehicle, status } = req.body;

  try {
    const driver = await Driver.findById(req.params.id);

    if (driver) {
      driver.name = name || driver.name;
      driver.phone = phone || driver.phone;
      driver.licenseNumber = licenseNumber || driver.licenseNumber;
      driver.assignedVehicle = assignedVehicle !== undefined ? assignedVehicle : driver.assignedVehicle;
      driver.status = status || driver.status;

      const updatedDriver = await driver.save();
      res.json(updatedDriver);
    } else {
      res.status(404).json({ message: 'Driver not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a driver
// @route   DELETE /api/drivers/:id
// @access  Private/Admin
const deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);

    if (driver) {
      await Driver.deleteOne({ _id: req.params.id });
      res.json({ message: 'Driver removed' });
    } else {
      res.status(404).json({ message: 'Driver not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getDrivers,
  createDriver,
  updateDriver,
  deleteDriver
};
