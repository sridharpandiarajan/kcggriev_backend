const express = require('express');
const apiRoutes = require('./routes');
const fakeAuth = require('./middlewares/auth.middleware');
const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Body parsers
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Debug logger (dev only)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.originalUrl}`);
    console.log('BODY:', req.body);
    next();
  });
}

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Grievance API running' });
});

// Mount API routes
app.use('/api/v1', fakeAuth, apiRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
