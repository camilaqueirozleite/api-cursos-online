// test/cursos.test.js

// Importa o supertest para fazer requisições na API em teste
const request = require('supertest');

// Importa a aplicação (app.js)
const app = require('../src/app');

// Importa o expect do Chai para fazer asserções (comparações)
const { expect } = require('chai');

describe('Cadastro de Cursos Online', () => {
  it('Deve cadastrar um curso com sucesso (201)', async () => {
    const resposta = await request(app)
      .post('/cursos')
      .send({
        nome: "Introdução a Testes de API",
        instrutor: "Camila",
        cargaHoraria: 4,
        preco: 49.9,
        categoria: "Testes"
      });

    expect(resposta.status).to.equal(201);
    expect(resposta.body).to.have.property('id');
  });

  it('Deve falhar quando o nome não for informado', async () => {
    const resposta = await request(app)
      .post('/cursos')
      .send({
        instrutor: "Camila",
        cargaHoraria: 4,
        preco: 49.9,
        categoria: "Testes"
      });

    expect(resposta.status).to.equal(400);
    expect(resposta.body.erro).to.equal("Nome é obrigatório");
  });

  it('Deve falhar quando a carga horária for menor que 1', async () => {
    const resposta = await request(app)
      .post('/cursos')
      .send({
        nome: "Curso X",
        instrutor: "Camila",
        cargaHoraria: 0,
        preco: 49.9,
        categoria: "Testes"
      });

    expect(resposta.status).to.equal(400);
    expect(resposta.body.erro).to.equal("Carga horária inválida");
  });
});
