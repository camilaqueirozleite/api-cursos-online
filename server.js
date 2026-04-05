// server.js

// Importa a aplicação (nossa API) que criamos no app.js
const app = require('./src/app');

// Inicia o servidor na porta 3000
app.listen(3000, () => {
  console.log('API de cursos rodando na porta 3000');
});
