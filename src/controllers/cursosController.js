const cursosService = require('../services/cursosService');
const { CREATED, OK } = require('../constants/statusCodes');

/**
 * @openapi
 * /cursos:
 *   post:
 *     summary: Cadastra um novo curso
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *               instrutor:
 *                 type: string
 *               cargaHoraria:
 *                 type: number
 *               preco:
 *                 type: number
 *               categoria:
 *                 type: string
 *             required:
 *               - nome
 *               - instrutor
 *               - cargaHoraria
 *               - preco
 *               - categoria
 *     responses:
 *       201:
 *         description: Curso criado com sucesso
 *       400:
 *         description: Dados inválidos
 */
function createCurso(req, res, next) {
  try {
    const novoCurso = cursosService.createCurso(req.body);
    return res.status(CREATED).json(novoCurso);
  } catch (error) {
    next(error);
  }
}

/**
 * @openapi
 * /cursos/{id}:
 *   get:
 *     summary: Recupera um curso pelo ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Curso encontrado
 *       404:
 *         description: Curso não encontrado
 */
function getCursoById(req, res, next) {
  try {
    const curso = cursosService.getCursoById(req.params.id);
    return res.status(OK).json(curso);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  createCurso,
  getCursoById
};
