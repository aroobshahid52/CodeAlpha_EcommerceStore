const dotenv = require('dotenv');
dotenv.config();

const connectDB = require('../src/config/db');
const app = require('../src/app');

module.exports = async (req, res) => {
  try {
    await connectDB();
  } catch (error) {
    console.error('[Vercel Serverless] Database connection error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Database connection failed. Please ensure MONGODB_URI is configured in Vercel environment variables.',
      error: process.env.NODE_ENV === 'production' ? undefined : error.message,
    });
  }

  return app(req, res);
};
