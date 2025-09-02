const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const AuthController = require('../controllers/authController');

const router = express.Router();

// @route   GET /api/user/profile
// @desc    Get user profile (alias for auth/profile)
// @access  Private
router.get('/profile', authenticateToken, AuthController.getProfile);

// @route   GET /api/user/:username
// @desc    Get user profile by username (public)
// @access  Public
router.get('/:username', async (req, res) => {
  try {
    const User = require('../models/User');
    const { username } = req.params;
    
    const user = await User.findOne({ username }).select('-password -email');
    
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    console.error('Get user error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
