const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cargohub';
    console.log(`Connecting to MongoDB at: ${connStr}...`);
    
    // Set connection options
    const conn = await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 5000 // 5 seconds timeout
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Seed admin user if it doesn't exist
    const User = require('../models/User');
    const adminExists = await User.findOne({ email: 'sasid2307@gamil.com' });
    if (!adminExists) {
      console.log('Seeding admin user: sasid2307@gamil.com...');
      await User.create({
        name: 'CargoHub Admin',
        email: 'sasid2307@gamil.com',
        password: 'Sasidharan123*',
        phone: '9629768663',
        role: 'admin'
      });
      console.log('Admin user sasid2307@gamil.com seeded successfully!');
    } else {
      console.log('Admin user sasid2307@gamil.com already exists.');
    }
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.warn('WARNING: Running backend without a live MongoDB instance! We will proceed, but database queries will fail. Set MONGODB_URI to connect to MongoDB Atlas.');
    // We do NOT exit the process, so that the backend can still start and show UI/pages.
  }
};

module.exports = connectDB;
