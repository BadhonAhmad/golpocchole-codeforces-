const AuthService = require('../services/authService');
const ApiResponse = require('../utils/ApiResponse');

class AuthController {
  /**
   * Register a new user
   */
  static async register(req, res, next) {
    try {
      const {
        username,
        email,
        password,
        fullName,
        level,
        institution,
        bio
      } = req.body;

      const result = await AuthService.register({
        username,
        email,
        password,
        fullName,
        level,
        institution,
        bio
      });

      return ApiResponse.created(res, 'User registered successfully', result);
    } catch (error) {
      console.error('Registration error:', error.message);
      
      // Handle specific error messages
      if (error.message.includes('already registered') || 
          error.message.includes('already taken')) {
        return ApiResponse.conflict(res, error.message);
      }
      
      next(error);
    }
  }

  /**
   * Login user
   */
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;

      const result = await AuthService.login(email, password);

      return ApiResponse.success(res, 'Login successful', result);
    } catch (error) {
      console.error('Login error:', error.message);
      
      if (error.message.includes('Invalid email or password')) {
        return ApiResponse.unauthorized(res, 'Invalid email or password');
      }
      
      next(error);
    }
  }

  /**
   * Refresh access token
   */
  static async refreshToken(req, res, next) {
    try {
      const { refreshToken } = req.body;

      if (!refreshToken) {
        return ApiResponse.error(res, 'Refresh token is required', 400);
      }

      const result = await AuthService.refreshToken(refreshToken);

      return ApiResponse.success(res, 'Token refreshed successfully', result);
    } catch (error) {
      console.error('Token refresh error:', error.message);
      
      if (error.message.includes('Invalid') || error.message.includes('expired')) {
        return ApiResponse.unauthorized(res, 'Invalid or expired refresh token');
      }
      
      next(error);
    }
  }

  /**
   * Get current user profile
   */
  static async getProfile(req, res, next) {
    try {
      const userId = req.user.id;
      const user = await AuthService.getProfile(userId);

      return ApiResponse.success(res, 'Profile retrieved successfully', { user });
    } catch (error) {
      console.error('Get profile error:', error.message);
      
      if (error.message.includes('not found')) {
        return ApiResponse.notFound(res, 'User not found');
      }
      
      next(error);
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(req, res, next) {
    try {
      const userId = req.user.id;
      const updateData = req.body;

      const user = await AuthService.updateProfile(userId, updateData);

      return ApiResponse.success(res, 'Profile updated successfully', { user });
    } catch (error) {
      console.error('Update profile error:', error.message);
      
      if (error.message.includes('not found')) {
        return ApiResponse.notFound(res, 'User not found');
      }
      
      next(error);
    }
  }

  /**
   * Change password
   */
  static async changePassword(req, res, next) {
    try {
      const userId = req.user.id;
      const { currentPassword, newPassword } = req.body;

      const result = await AuthService.changePassword(userId, currentPassword, newPassword);

      return ApiResponse.success(res, 'Password changed successfully', result);
    } catch (error) {
      console.error('Change password error:', error.message);
      
      if (error.message.includes('incorrect')) {
        return ApiResponse.error(res, 'Current password is incorrect', 400);
      }
      
      if (error.message.includes('not found')) {
        return ApiResponse.notFound(res, 'User not found');
      }
      
      next(error);
    }
  }

  /**
   * Logout user (client-side token removal)
   */
  static async logout(req, res) {
    // Since we're using JWT, logout is handled client-side
    // Server can implement token blacklisting if needed
    return ApiResponse.success(res, 'Logged out successfully');
  }

  /**
   * Verify account
   */
  static async verifyAccount(req, res, next) {
    try {
      const userId = req.user.id;
      const user = await AuthService.verifyAccount(userId);

      return ApiResponse.success(res, 'Account verified successfully', { user });
    } catch (error) {
      console.error('Verify account error:', error.message);
      
      if (error.message.includes('not found')) {
        return ApiResponse.notFound(res, 'User not found');
      }
      
      next(error);
    }
  }
}

module.exports = AuthController;
