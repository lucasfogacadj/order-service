const mongoose = require("mongoose");
const config = require("./env");

async function connectMongo(logger) {
  const mongoUrl = config.mongo.url;
  mongoose.set("strictQuery", true);
  try {
    await mongoose.connect(mongoUrl, {
      serverSelectionTimeoutMS: 5000,
    });
    logger?.info({ mongoUrl }, "MongoDB connected");
  } catch (error) {
    logger?.error({ err: error }, "MongoDB connection failed");
    throw error;
  }
}

async function disconnectMongo(logger) {
  await mongoose.disconnect();
  logger?.info("MongoDB disconnected");
}

module.exports = {
  connectMongo,
  disconnectMongo,
};
