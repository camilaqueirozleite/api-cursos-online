// server.js

const app = require('./src/app');
const port = process.env.PORT || 3500;

app.listen(port, () => {
  console.log(`API de cursos rodando na porta ${port}`);
});
