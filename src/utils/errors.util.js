/**
 * Base application error class for handling custom API exceptions.
 * @extends Error
 */
class AppError extends Error {
  /**
   * Creates an instance of AppError.
   * @param {string} message - Error explanation message
   * @param {number} statusCode - HTTP response status code to return
   */
  constructor(message, statusCode) {
    super(message)
    this.statusCode = statusCode
    this.name = this.constructor.name
  }
}

/**
 * Error class representing a 404 Not Found exception.
 * @extends AppError
 */
class NotFoundError extends AppError {
  /**
   * Creates a NotFoundError instance.
   * @param {string} m - Error message details
   */
  constructor(m) { super(m, 404) }
}

/**
 * Error class representing a 401 Unauthorized exception.
 * @extends AppError
 */
class UnauthorizedError extends AppError {
  /**
   * Creates an UnauthorizedError instance.
   * @param {string} m - Error message details
   */
  constructor(m) { super(m, 401) }
}

/**
 * Error class representing a 409 Conflict exception.
 * @extends AppError
 */
class ConflictError extends AppError {
  /**
   * Creates a ConflictError instance.
   * @param {string} m - Error message details
   */
  constructor(m) { super(m, 409) }
}

module.exports = {
  AppError,
  NotFoundError,
  UnauthorizedError,
  ConflictError
};
