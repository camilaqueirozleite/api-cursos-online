const cursos = require('../database');
const AppError = require('../errors/AppError');
const messages = require('../constants/messages');
const { BAD_REQUEST, NOT_FOUND } = require('../constants/statusCodes');

function createCurso({ nome, instrutor, cargaHoraria, preco, categoria }) {
  if (cargaHoraria < 1) {
    throw new AppError(BAD_REQUEST, messages.CARGA_HORARIA_INVALID);
  }

  if (preco < 0.01) {
    throw new AppError(BAD_REQUEST, messages.PRECO_INVALIDO);
  }

  const novoCurso = {
    id: cursos.length + 1,
    nome,
    instrutor,
    cargaHoraria,
    preco,
    categoria
  };

  cursos.push(novoCurso);
  return novoCurso;
}

function getCursoById(id) {
  const curso = cursos.find((cursoItem) => cursoItem.id === Number(id));

  if (!curso) {
    throw new AppError(NOT_FOUND, messages.COURSE_NOT_FOUND);
  }

  return curso;
}

module.exports = {
  createCurso,
  getCursoById
};
