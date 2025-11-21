const mongoose = require('mongoose');

/**
 * Establishes a connection to MongoDB using the URI provided
 * through the MONGODB_URI environment variable.
 */
const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;

  if (!mongoUri) {
    throw new Error('Missing MONGODB_URI in environment configuration.');
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });

    const { host, port, name } = conn.connection;
    console.log(`MongoDB connected: ${host}:${port}/${name}`);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;

