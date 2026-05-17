const dns = require('dns');
const mongoose = require('mongoose');

// Use public DNS servers for SRV resolution when connecting to MongoDB Atlas.
// This can prevent querySrv ECONNREFUSED errors on Windows or restricted DNS setups.
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () => {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/complaint-tracker';

  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    console.error('Verify MONGO_URI in backend/.env and network access to MongoDB Atlas.');
    process.exit(1);
  }
};

module.exports = connectDB;