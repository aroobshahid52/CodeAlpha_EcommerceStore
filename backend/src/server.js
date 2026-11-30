const dotenv = require('dotenv');
const connectDB = require('./config/db');
const app = require('./app');

// Load environment variables for local development
dotenv.config();

const PORT = process.env.PORT || 5000;

// Connect to MongoDB and start listening
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(
        `[Server] running locally on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`
      );
    });
  })
  .catch((err) => {
    console.error(`[Server] Failed to connect to MongoDB: ${err.message}`);
    process.exit(1);
  });
