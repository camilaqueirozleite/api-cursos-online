// src/app.js

const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const cursosRouter = require('./routes/cursos');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(express.json());

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Cursos Online',
      version: '1.0.0',
      description: 'Documentação Swagger da API de cursos online'
    },
    servers: [
      { url: 'http://localhost:3500' }
    ]
  },
  apis: ['./src/controllers/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use('/cursos', cursosRouter);

app.get('/', (req, res) => {
  res.send('API de cursos online funcionando. Acesse /api-docs para a documentação Swagger.');
});

app.use(errorHandler);

module.exports = app;
