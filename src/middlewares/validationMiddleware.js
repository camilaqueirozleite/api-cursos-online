const AppError = require('../errors/AppError');
const messages = require('../constants/messages');
const { BAD_REQUEST } = require('../constants/statusCodes');

function validateCurso(req, res, next) {
  const { nome, instrutor, cargaHoraria, preco, categoria } = req.body;
  const errors = [];

  if (!nome) {
    errors.push(messages.NAME_REQUIRED);
  }

  if (!instrutor) {
    errors.push(messages.INSTRUCTOR_REQUIRED);
  }

  if (cargaHoraria == null) {
    errors.push(messages.CARGA_HORARIA_INVALID);
  }

  if (preco == null) {
    errors.push(messages.PRECO_INVALIDO);
  }

  if (!categoria) {
    errors.push(messages.CATEGORY_REQUIRED);
  }

  if (errors.length > 0) {
    return next(new AppError(BAD_REQUEST, errors.join(' | ')));
  }

  next();
}

module.exports = {
  validateCurso
};
