// src/app.js

// Importa o Express, que é o framework para criar a API
const express = require('express');

// Cria a aplicação (nossa API)
const app = express();

// Diz para a API entender JSON no corpo das requisições
app.use(express.json());

// Importa o "banco de dados" em memória (array de cursos)
const cursos = require('./database');

// Rota para cadastrar cursos: POST /cursos
app.post('/cursos', (req, res) => {
  // Pega os dados enviados pelo usuário
  const { nome, instrutor, cargaHoraria, preco, categoria } = req.body;

  // Validações (regras de negócio)
  if (!nome) {
    return res.status(400).json({ erro: "Nome é obrigatório" });
  }

  if (!instrutor) {
    return res.status(400).json({ erro: "Instrutor é obrigatório" });
  }

  if (cargaHoraria == null || cargaHoraria < 1) {
    return res.status(400).json({ erro: "Carga horária inválida" });
  }

  if (preco == null || preco < 0.01) {
    return res.status(400).json({ erro: "Preço inválido" });
  }

  if (!categoria) {
    return res.status(400).json({ erro: "Categoria é obrigatória" });
  }

  // Cria um novo curso com ID automático
  const novoCurso = {
    id: cursos.length + 1,
    nome,
    instrutor,
    cargaHoraria,
    preco,
    categoria
  };

  // Salva o curso no array em memória
  cursos.push(novoCurso);

  // Retorna o curso criado com status 201 (criado)
  return res.status(201).json(novoCurso);
});

// Exporta a aplicação para ser usada em outros arquivos (server.js, testes, etc.)
module.exports = app;
