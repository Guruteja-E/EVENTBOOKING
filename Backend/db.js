const mongoose = require("mongoose");

async function connectDb(url) {
  try {
    console.log("⏳ Trying to connect to DB...");
    console.log("URL:", url); // Confirm what value is passed
    await mongoose.connect(url);
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ Error inside connectDb():", error.message);
    throw error; // Re-throw so it gets caught in app.js
  }
}

module.exports = connectDb;
