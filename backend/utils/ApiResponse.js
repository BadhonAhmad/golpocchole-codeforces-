/**
 * Standard API Response Handler
 */
class ApiResponse {
  constructor(statusCode, message, data = null, success = true) {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.success = success;
    this.timestamp = new Date().toISOString();
  }

  static success(res, message = 'Success', data = null, statusCode = 200) {
    return res.status(statusCode).json(
      new ApiResponse(statusCode, message, data, true)
    );
  }

  static error(res, message = 'Something went wrong', statusCode = 500, data = null) {
    return res.status(statusCode).json(
      new ApiResponse(statusCode, message, data, false)
    );
  }

  static validationError(res, errors) {
    return res.status(400).json(
      new ApiResponse(400, 'Validation Error', { errors }, false)
    );
  }

  static unauthorized(res, message = 'Unauthorized access') {
    return res.status(401).json(
      new ApiResponse(401, message, null, false)
    );
  }

  static forbidden(res, message = 'Access forbidden') {
    return res.status(403).json(
      new ApiResponse(403, message, null, false)
    );
  }

  static notFound(res, message = 'Resource not found') {
    return res.status(404).json(
      new ApiResponse(404, message, null, false)
    );
  }

  static conflict(res, message = 'Resource already exists') {
    return res.status(409).json(
      new ApiResponse(409, message, null, false)
    );
  }

  static created(res, message = 'Resource created successfully', data = null) {
    return res.status(201).json(
      new ApiResponse(201, message, data, true)
    );
  }
}

module.exports = ApiResponse;
