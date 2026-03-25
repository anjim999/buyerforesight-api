const { errorResponse } = require('../utils/response');
const { StatusCodes } = require('http-status-codes');

const validateRequest = (schema) => {
  return (req, res, next) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (err) {
      if (err.name === 'ZodError') {
        const errors = err.errors.map(e => ({
          field: e.path.join('.'),
          message: e.message,
        }));
        return errorResponse(res, StatusCodes.BAD_REQUEST, 'Validation failed', errors);
      }
      return next(err);
    }
  };
};

module.exports = validateRequest;
