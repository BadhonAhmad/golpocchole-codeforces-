const express = require('express');
const cors = require('cors');
const config = require('./config/config');
const database = require('./config/database');
const { errorHandler, notFoundHandler, requestLogger, securityHeaders } = require('./middleware/common');

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const explanationRoutes = require('./routes/explanations');

const app = express();

// Security headers
app.use(securityHeaders);

// Request logging
app.use(requestLogger);

// CORS configuration
app.use(cors({
  origin: config.CORS_ORIGIN,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/explanations', explanationRoutes);

// Health check route
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    message: 'Golpocchole Codeforces API is running!',
    timestamp: new Date().toISOString(),
    environment: config.NODE_ENV
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Welcome to Golpocchole Codeforces API',
    version: '1.0.0',
    docs: '/api/docs'
  });
});

// 404 handler
app.use(notFoundHandler);

// Global error handler (should be last)
app.use(errorHandler);

// Connect to database and start server
const startServer = async () => {
  try {
    // Connect to MongoDB
    await database.connect();
    
    // Start server
    app.listen(config.PORT, () => {
      console.log(`🚀 Server is running on port ${config.PORT}`);
      console.log(`🌍 Environment: ${config.NODE_ENV}`);
      console.log(`📊 Database: Connected`);
      console.log(`🔗 API URL: http://localhost:${config.PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

// Handle graceful shutdown
process.on('SIGTERM', async () => {
  console.log('SIGTERM received, shutting down gracefully...');
  await database.disconnect();
  process.exit(0);
});

process.on('SIGINT', async () => {
  console.log('SIGINT received, shutting down gracefully...');
  await database.disconnect();
  process.exit(0);
});

// Start the server
startServer();

module.exports = app;
