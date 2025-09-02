const express = require('express');
const ExplanationController = require('../controllers/explanationController');
const { authenticateToken, optionalAuth } = require('../middleware/auth');
const { validateExplanation, handleValidationErrors } = require('../utils/validators');

const router = express.Router();

// @route   POST /api/explanations
// @desc    Create a new explanation
// @access  Private
router.post('/',
  authenticateToken,
  validateExplanation,
  handleValidationErrors,
  ExplanationController.createExplanation
);

// @route   GET /api/explanations
// @desc    Get all public explanations with pagination and filters
// @access  Public
router.get('/',
  ExplanationController.getAllExplanations
);

// @route   GET /api/explanations/search
// @desc    Search explanations
// @access  Public
router.get('/search',
  ExplanationController.searchExplanations
);

// @route   GET /api/explanations/my
// @desc    Get current user's explanations
// @access  Private
router.get('/my',
  authenticateToken,
  ExplanationController.getUserExplanations
);

// @route   GET /api/explanations/:id
// @desc    Get explanation by ID
// @access  Public (with optional auth for view tracking)
router.get('/:id',
  optionalAuth,
  ExplanationController.getExplanationById
);

// @route   PUT /api/explanations/:id
// @desc    Update explanation
// @access  Private (author only)
router.put('/:id',
  authenticateToken,
  validateExplanation,
  handleValidationErrors,
  ExplanationController.updateExplanation
);

// @route   DELETE /api/explanations/:id
// @desc    Delete explanation
// @access  Private (author only)
router.delete('/:id',
  authenticateToken,
  ExplanationController.deleteExplanation
);

// @route   POST /api/explanations/:id/like
// @desc    Toggle like on explanation
// @access  Private
router.post('/:id/like',
  authenticateToken,
  ExplanationController.toggleLike
);

module.exports = router;
