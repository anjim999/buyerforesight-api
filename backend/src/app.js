const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const userRoutes = require('./routes/userRoutes');
const { errorHandler, notFoundHandler } = require('./middlewares/errorHandler');

const app = express();

// Security HTTP headers
app.use(helmet());

// Apply CORS
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Logger
// In real-world, might want stream to write to files
app.use(morgan('dev'));

// Main API Router
app.use('/users', userRoutes);

// Catch unhandled routes
app.use(notFoundHandler);

// Global Error Handler
app.use(errorHandler);

module.exports = app;
