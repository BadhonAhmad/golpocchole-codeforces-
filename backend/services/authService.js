const User = require('../models/User');
const JWTHelper = require('../utils/JWTHelper');
const bcrypt = require('bcryptjs');

class AuthService {
  /**
   * Register a new user
   */
  static async register(userData) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({
        $or: [
          { email: userData.email },
          { username: userData.username }
        ]
      });

      if (existingUser) {
        if (existingUser.email === userData.email) {
          throw new Error('Email already registered');
        }
        if (existingUser.username === userData.username) {
          throw new Error('Username already taken');
        }
      }

      // Create new user
      const newUser = new User({
        username: userData.username,
        email: userData.email,
        password: userData.password,
        fullName: userData.fullName,
        level: userData.level || 'newbie',
        institution: userData.institution || '',
        bio: userData.bio || ''
      });

      // Save user (password will be hashed by pre-save middleware)
      const savedUser = await newUser.save();

      // Generate tokens
      const tokens = JWTHelper.generateTokens(savedUser);

      // Return user without sensitive data
      const userResponse = savedUser.toJSON();

      return {
        user: userResponse,
        tokens
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Login user
   */
  static async login(email, password) {
    try {
      // Find user by email
      const user = await User.findOne({ email }).select('+password');
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Check password
      const isPasswordValid = await user.comparePassword(password);
      
      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      // Update last login date
      user.lastLoginDate = new Date();
      await user.save();

      // Generate tokens
      const tokens = JWTHelper.generateTokens(user);

      // Return user without sensitive data
      const userResponse = user.toJSON();

      return {
        user: userResponse,
        tokens
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Refresh access token
   */
  static async refreshToken(refreshToken) {
    try {
      // Verify refresh token
      const decoded = JWTHelper.verifyRefreshToken(refreshToken);
      
      // Find user
      const user = await User.findById(decoded.id);
      
      if (!user) {
        throw new Error('User not found');
      }

      // Generate new tokens
      const tokens = JWTHelper.generateTokens(user);

      return {
        user: user.toJSON(),
        tokens
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Change user password
   */
  static async changePassword(userId, currentPassword, newPassword) {
    try {
      // Find user with password
      const user = await User.findById(userId).select('+password');
      
      if (!user) {
        throw new Error('User not found');
      }

      // Verify current password
      const isCurrentPasswordValid = await user.comparePassword(currentPassword);
      
      if (!isCurrentPasswordValid) {
        throw new Error('Current password is incorrect');
      }

      // Update password
      user.password = newPassword;
      await user.save();

      return { message: 'Password changed successfully' };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get user profile
   */
  static async getProfile(userId) {
    try {
      const user = await User.findById(userId);
      
      if (!user) {
        throw new Error('User not found');
      }

      return user.toJSON();
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(userId, updateData) {
    try {
      // Remove sensitive fields that shouldn't be updated via this method
      const allowedUpdates = ['fullName', 'level', 'institution', 'bio', 'avatar'];
      const filteredData = {};
      
      allowedUpdates.forEach(field => {
        if (updateData[field] !== undefined) {
          filteredData[field] = updateData[field];
        }
      });

      const user = await User.findByIdAndUpdate(
        userId,
        filteredData,
        { new: true, runValidators: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user.toJSON();
    } catch (error) {
      throw error;
    }
  }

  /**
   * Verify user account (for future email verification)
   */
  static async verifyAccount(userId) {
    try {
      const user = await User.findByIdAndUpdate(
        userId,
        { isVerified: true },
        { new: true }
      );

      if (!user) {
        throw new Error('User not found');
      }

      return user.toJSON();
    } catch (error) {
      throw error;
    }
  }
}

module.exports = AuthService;
