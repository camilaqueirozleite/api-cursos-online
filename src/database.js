// src/database.js

// Aqui vamos guardar os cursos em memória.
// A aplicação já inicia com alguns cursos cadastrados.
module.exports = [
  {
    id: 1,
    nome: 'JavaScript para Iniciantes',
    instrutor: 'Ana Silva',
    cargaHoraria: 20,
    preco: 149.9,
    categoria: 'Programação'
  },
  {
    id: 2,
    nome: 'Node.js e APIs REST',
    instrutor: 'Carlos Pereira',
    cargaHoraria: 30,
    preco: 199.9,
    categoria: 'Backend'
  },
  {
    id: 3,
    nome: 'Testes Automatizados com Mocha',
    instrutor: 'Mariana Souza',
    cargaHoraria: 15,
    preco: 129.9,
    categoria: 'Qualidade'
  }
];
 