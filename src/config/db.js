const mongoose = require("mongoose");

const { db } = require("./env");

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(db);

    console.log(`✅ MongoDB Connected: ${connection.host}`);
  } catch (err) {
    console.error(`❌ Database connection failed: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
