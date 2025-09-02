const JWTHelper = require('../utils/JWTHelper');
const ApiResponse = require('../utils/ApiResponse');
const User = require('../models/User');

/**
 * Middleware to authenticate JWT tokens
 */
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = JWTHelper.extractToken(authHeader);

    if (!token) {
      return ApiResponse.unauthorized(res, 'Access token is required');
    }

    // Verify the token
    const decoded = JWTHelper.verifyAccessToken(token);
    
    // Fetch user from database to ensure they still exist and are active
    const user = await User.findById(decoded.id);
    if (!user) {
      return ApiResponse.unauthorized(res, 'User not found or account deactivated');
    }

    // Attach user info to request object
    req.user = {
      id: user._id,
      username: user.username,
      email: user.email,
      level: user.level,
      fullName: user.fullName
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error.message);
    
    if (error.message.includes('expired')) {
      return ApiResponse.unauthorized(res, 'Token has expired');
    }
    
    return ApiResponse.unauthorized(res, 'Invalid token');
  }
};

/**
 * Middleware to check if user has required permission level
 */
const requireLevel = (requiredLevels) => {
  return (req, res, next) => {
    if (!req.user) {
      return ApiResponse.unauthorized(res, 'Authentication required');
    }

    const levelHierarchy = ['newbie', 'pupil', 'specialist', 'expert'];
    const userLevelIndex = levelHierarchy.indexOf(req.user.level);
    const hasPermission = requiredLevels.some(level => 
      levelHierarchy.indexOf(level) <= userLevelIndex
    );

    if (!hasPermission) {
      return ApiResponse.forbidden(res, 'Insufficient permission level');
    }

    next();
  };
};

/**
 * Optional authentication - doesn't fail if no token provided
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    const token = JWTHelper.extractToken(authHeader);

    if (!token) {
      req.user = null;
      return next();
    }

    const decoded = JWTHelper.verifyAccessToken(token);
    const user = await User.findById(decoded.id);
    
    if (user) {
      req.user = {
        id: user._id,
        username: user.username,
        email: user.email,
        level: user.level,
        fullName: user.fullName
      };
    } else {
      req.user = null;
    }

    next();
  } catch (error) {
    // In optional auth, we don't return error, just set user to null
    req.user = null;
    next();
  }
};

module.exports = {
  authenticateToken,
  requireLevel,
  optionalAuth
};
