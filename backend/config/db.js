const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB with URI:', process.env.MONGODB_URI ? 'URI found' : 'URI MISSING');
    // For safer debugging, log the first few characters if it exists
    if (process.env.MONGODB_URI) {
        console.log('URI starts with:', process.env.MONGODB_URI.substring(0, 20) + '...');
    }
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`!!! Kavach Survivor Mode Activated !!!`);
    console.error(`Database Connection Error: ${error.message}`);
    console.error(`Features like "Scan History" and "Reporting" will be disabled, but you can still test Message/URL scanning.`);
  }
};

module.exports = connectDB;
