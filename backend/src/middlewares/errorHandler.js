const { StatusCodes } = require('http-status-codes');
const { errorResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // Log error for debugging

  // SQLite constraints (e.g., UNIQUE constraint failure)
  if (err.code === 'SQLITE_CONSTRAINT') {
    return errorResponse(
      res,
      StatusCodes.CONFLICT,
      'Database constraint violated. Likely a duplicate email.'
    );
  }

  // Handle Syntax Errors (e.g. malformed JSON in request)
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return errorResponse(res, StatusCodes.BAD_REQUEST, 'Malformed JSON payload');
  }

  // Default to 500
  const statusCode = err.status || StatusCodes.INTERNAL_SERVER_ERROR;
  const message = err.message || 'Internal Server Error';

  return errorResponse(res, statusCode, message);
};

const notFoundHandler = (req, res, next) => {
  return errorResponse(res, StatusCodes.NOT_FOUND, 'Route not found');
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
