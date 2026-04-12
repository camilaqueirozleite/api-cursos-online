const { INTERNAL_SERVER_ERROR } = require('../constants/statusCodes');
const messages = require('../constants/messages');

function errorHandler(err, req, res, next) {
  const status = err.status || INTERNAL_SERVER_ERROR;
  return res.status(status).json({
    status: 'error',
    message: err.message || messages.INTERNAL_SERVER_ERROR
  });
}

module.exports = errorHandler;
