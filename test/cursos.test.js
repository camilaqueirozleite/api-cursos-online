const request = require('supertest');
const app = require('../src/app');
const cursos = require('../src/database');
const { expect } = require('chai');
const {
  NAME_REQUIRED,
  CARGA_HORARIA_INVALID,
  COURSE_NOT_FOUND
} = require('../src/constants/messages');

const baseCurso = {
  nome: 'Introdução a Testes de API',
  instrutor: 'Camila',
  cargaHoraria: 4,
  preco: 49.9,
  categoria: 'Testes'
};

const buildCurso = (overrides = {}) => ({ ...baseCurso, ...overrides });
const postCurso = (curso) => request(app).post('/cursos').send(curso);
const getCurso = (id) => request(app).get(`/cursos/${id}`);

const initialCursos = cursos.map((curso) => ({ ...curso }));

function resetDatabase() {
  cursos.length = 0;
  cursos.push(...initialCursos.map((curso) => ({ ...curso })));
}

describe('POST /cursos', () => {
  beforeEach(resetDatabase);

  it('deve cadastrar um curso com sucesso', async () => {
    const resposta = await postCurso(buildCurso());

    expect(resposta.status).to.equal(201);
    expect(resposta.body).to.include({ nome: baseCurso.nome });
    expect(resposta.body).to.have.property('id');
  });

  it('deve retornar 400 quando o nome não for informado', async () => {
    const resposta = await postCurso(buildCurso({ nome: undefined }));

    expect(resposta.status).to.equal(400);
    expect(resposta.body.message).to.equal(NAME_REQUIRED);
  });

  it('deve retornar 400 quando a carga horária for menor que 1', async () => {
    const resposta = await postCurso(buildCurso({ cargaHoraria: 0 }));

    expect(resposta.status).to.equal(400);
    expect(resposta.body.message).to.equal(CARGA_HORARIA_INVALID);
  });
});

describe('GET /cursos/:id', () => {
  beforeEach(resetDatabase);

  it('deve recuperar um curso existente por ID', async () => {
    const resposta = await getCurso(1);

    expect(resposta.status).to.equal(200);
    expect(resposta.body).to.have.property('id', 1);
    expect(resposta.body).to.have.property('nome');
  });

  it('deve retornar 404 quando o curso não existir', async () => {
    const resposta = await getCurso(999);

    expect(resposta.status).to.equal(404);
    expect(resposta.body.message).to.equal(COURSE_NOT_FOUND);
  });
});
