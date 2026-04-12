const express = require('express');
const { createCurso, getCursoById } = require('../controllers/cursosController');
const { validateCurso } = require('../middlewares/validationMiddleware');

const router = express.Router();
router.get('/:id', getCursoById);
router.post('/', validateCurso, createCurso);

module.exports = router;
