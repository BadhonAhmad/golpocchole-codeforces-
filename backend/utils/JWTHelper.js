const jwt = require('jsonwebtoken');
const config = require('../config/config');

class JWTHelper {
  /**
   * Generate access token
   * @param {Object} payload - User data to encode in token
   * @returns {String} - JWT access token
   */
  static generateAccessToken(payload) {
    return jwt.sign(
      payload,
      config.JWT_SECRET,
      { 
        expiresIn: config.JWT_EXPIRE,
        issuer: 'golpocchole-codeforces',
        audience: 'golpocchole-users'
      }
    );
  }

  /**
   * Generate refresh token
   * @param {Object} payload - User data to encode in token
   * @returns {String} - JWT refresh token
   */
  static generateRefreshToken(payload) {
    return jwt.sign(
      payload,
      config.JWT_REFRESH_SECRET,
      { 
        expiresIn: config.JWT_REFRESH_EXPIRE,
        issuer: 'golpocchole-codeforces',
        audience: 'golpocchole-users'
      }
    );
  }

  /**
   * Generate both access and refresh tokens
   * @param {Object} user - User object
   * @returns {Object} - Object containing both tokens
   */
  static generateTokens(user) {
    const payload = {
      id: user._id,
      username: user.username,
      email: user.email,
      level: user.level
    };

    return {
      accessToken: this.generateAccessToken(payload),
      refreshToken: this.generateRefreshToken({ id: user._id }),
      expiresIn: config.JWT_EXPIRE
    };
  }

  /**
   * Verify access token
   * @param {String} token - JWT token to verify
   * @returns {Object} - Decoded token payload
   */
  static verifyAccessToken(token) {
    try {
      return jwt.verify(token, config.JWT_SECRET, {
        issuer: 'golpocchole-codeforces',
        audience: 'golpocchole-users'
      });
    } catch (error) {
      throw new Error('Invalid or expired access token');
    }
  }

  /**
   * Verify refresh token
   * @param {String} token - JWT refresh token to verify
   * @returns {Object} - Decoded token payload
   */
  static verifyRefreshToken(token) {
    try {
      return jwt.verify(token, config.JWT_REFRESH_SECRET, {
        issuer: 'golpocchole-codeforces',
        audience: 'golpocchole-users'
      });
    } catch (error) {
      throw new Error('Invalid or expired refresh token');
    }
  }

  /**
   * Extract token from Authorization header
   * @param {String} authHeader - Authorization header value
   * @returns {String|null} - Extracted token or null
   */
  static extractToken(authHeader) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }
    return authHeader.substring(7); // Remove 'Bearer ' prefix
  }

  /**
   * Decode token without verification (for debugging)
   * @param {String} token - JWT token to decode
   * @returns {Object} - Decoded token payload
   */
  static decodeToken(token) {
    return jwt.decode(token, { complete: true });
  }
}

module.exports = JWTHelper;
