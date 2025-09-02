const express = require('express');
const cors = require('cors');
const config = require('./config/config');

console.log('✓ Basic imports loaded');

// Test routes import
try {
  const authRoutes = require('./routes/auth');
  console.log('✓ Auth routes loaded');
} catch (error) {
  console.log('✗ Auth routes error:', error.message);
}

try {
  const userRoutes = require('./routes/user');
  console.log('✓ User routes loaded');
} catch (error) {
  console.log('✗ User routes error:', error.message);
}

const app = express();

// Basic middleware
app.use(cors());
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Test server running' });
});

const PORT = config.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Test server running on port ${PORT}`);
});

module.exports = app;
