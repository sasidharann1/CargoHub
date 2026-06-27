const Vehicle = require('../models/Vehicle');

// @desc    Get all vehicles
// @route   GET /api/vehicles
// @access  Public
const getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find({});
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single vehicle by ID
// @route   GET /api/vehicles/:id
// @access  Public
const getVehicleById = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (vehicle) {
      res.json(vehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a vehicle
// @route   POST /api/vehicles
// @access  Private/Admin
const createVehicle = async (req, res) => {
  const { vehicleName, vehicleType, registrationNumber, capacity, availability, image } = req.body;

  try {
    const registrationExists = await Vehicle.findOne({ registrationNumber });
    if (registrationExists) {
      return res.status(400).json({ message: 'Vehicle with this registration number already exists' });
    }

    const vehicle = await Vehicle.create({
      vehicleName,
      vehicleType,
      registrationNumber,
      capacity,
      availability: availability !== undefined ? availability : true,
      image: image || ''
    });

    res.status(201).json(vehicle);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a vehicle
// @route   PUT /api/vehicles/:id
// @access  Private/Admin
const updateVehicle = async (req, res) => {
  const { vehicleName, vehicleType, registrationNumber, capacity, availability, image } = req.body;

  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      vehicle.vehicleName = vehicleName || vehicle.vehicleName;
      vehicle.vehicleType = vehicleType || vehicle.vehicleType;
      vehicle.registrationNumber = registrationNumber || vehicle.registrationNumber;
      vehicle.capacity = capacity || vehicle.capacity;
      vehicle.availability = availability !== undefined ? availability : vehicle.availability;
      vehicle.image = image !== undefined ? image : vehicle.image;

      const updatedVehicle = await vehicle.save();
      res.json(updatedVehicle);
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a vehicle
// @route   DELETE /api/vehicles/:id
// @access  Private/Admin
const deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);

    if (vehicle) {
      await Vehicle.deleteOne({ _id: req.params.id });
      res.json({ message: 'Vehicle removed' });
    } else {
      res.status(404).json({ message: 'Vehicle not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getVehicles,
  getVehicleById,
  createVehicle,
  updateVehicle,
  deleteVehicle
};
