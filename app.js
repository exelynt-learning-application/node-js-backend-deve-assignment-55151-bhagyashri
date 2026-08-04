require("dotenv").config();

const mongoose = require("mongoose");
const winston = require("winston");

// Logger Configuration
const logger = winston.createLogger({
  level: "info",
  transports: [
    new winston.transports.Console()
  ]
});

const connectDB = async (retries = 5) => {
  try {
    await mongoose.connect(process.env.MONGO_URL);

    logger.info("MongoDB Connected Successfully!");
  } catch (error) {
    logger.error(`Database Connection Failed: ${error.message}`);

    if (retries > 0) {
      logger.info(`Retrying... (${retries} attempts left)`);

      setTimeout(() => {
        connectDB(retries - 1);
      }, 5000);
    } else {
      logger.error("Maximum retry attempts reached.");
      process.exit(1);
    }
  }
};

connectDB();
