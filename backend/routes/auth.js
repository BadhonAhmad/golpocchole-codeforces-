const express = require('express');
const AuthController = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');
const {
  validateRegister,
  validateLogin,
  validatePasswordChange,
  validateProfileUpdate,
  handleValidationErrors
} = require('../utils/validators');

const router = express.Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post('/register', 
  ...validateRegister,
  handleValidationErrors,
  AuthController.register
);

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login',
  ...validateLogin,
  handleValidationErrors,
  AuthController.login
);

// @route   POST /api/auth/refresh
// @desc    Refresh access token
// @access  Public
router.post('/refresh', AuthController.refreshToken);

// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Private
router.post('/logout', authenticateToken, AuthController.logout);

// @route   GET /api/auth/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', authenticateToken, AuthController.getProfile);

// @route   PUT /api/auth/profile
// @desc    Update user profile
// @access  Private
router.put('/profile',
  authenticateToken,
  ...validateProfileUpdate,
  handleValidationErrors,
  AuthController.updateProfile
);

// @route   PUT /api/auth/change-password
// @desc    Change user password
// @access  Private
router.put('/change-password',
  authenticateToken,
  ...validatePasswordChange,
  handleValidationErrors,
  AuthController.changePassword
);

// @route   POST /api/auth/verify
// @desc    Verify user account
// @access  Private
router.post('/verify', authenticateToken, AuthController.verifyAccount);

module.exports = router;
