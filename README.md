📚 API de Cadastro de Cursos Online
Desafio #4 — Mentoria M2.0 (Julio de Lima)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Mocha](https://img.shields.io/badge/Mocha-8D6748?style=for-the-badge&logo=mocha&logoColor=white)
![Chai](https://img.shields.io/badge/Chai-A30701?style=for-the-badge&logo=chai&logoColor=white)
![Supertest](https://img.shields.io/badge/Supertest-000000?style=for-the-badge)
![Mochawesome](https://img.shields.io/badge/Mochawesome-5A5A5A?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Ativo-success?style=for-the-badge)


📘 Visão Geral
Este repositório apresenta a implementação do Desafio #4 — Construindo e Testando uma API de Cadastro, proposto na Mentoria M2.0.
O objetivo é desenvolver uma API simples de cadastro utilizando JavaScript, Express e armazenamento em memória, acompanhada de testes automatizados criados com apoio de IA generativa.

A solução foi construída com foco em qualidade, padronização, rastreabilidade e clareza, refletindo práticas adotadas em ambientes corporativos.

🎯 Objetivo do Desafio
Criar uma API de cadastro (tema livre).
Definir regras de negócio claras e validadas.
Implementar a API usando Express e salvar dados em memória.
Criar testes automatizados cobrindo cenários positivos e negativos.
Utilizar IA generativa como apoio no desenvolvimento.
Versionar o projeto no GitHub e entregar o link conforme solicitado.

🛠️ Tecnologias Utilizadas
Node.js
Express
dotenv
Nodemon
Mocha
Chai
Supertest
Mochawesome

📁 Estrutura do Projeto
Código
src/
 ├── app.js
 ├── database.js
test/
 └── cursos.test.js
server.js
package.json
package-lock.json

📌 Regras de Negócio
nome: obrigatório
instrutor: obrigatório
cargaHoraria: deve ser maior que 0
preco: deve ser maior que 0.01
categoria: obrigatória
ID gerado automaticamente
Dados armazenados em memória

▶️ Como Executar o Projeto
Instalar dependências
bash
npm install
Iniciar o servidor
bash
npm run dev
A API estará disponível em:

Código
http://localhost:3000
Executar os testes
bash
npm test
Acessar o relatório Mochawesome
Código
/mochawesome-report/mochawesome.html

🧪 Testes Automatizados
A suíte de testes cobre:
Cadastro bem-sucedido
Validações de regras de negócio
Retorno de erros para dados inválidos
Estrutura da resposta da API
O relatório Mochawesome consolida os resultados de forma clara e profissional.

🌱 Variáveis de Ambiente
Crie um arquivo .env na raiz:

Código
PORT=3000
📬 Endpoint Disponível
Criar um curso
POST /cursos

Exemplo de corpo da requisição:

json
{
  "nome": "API Testing",
  "instrutor": "Camila Leite",
  "cargaHoraria": 10,
  "preco": 99.9,
  "categoria": "Tecnologia"
}

📈 Roadmap (Melhorias Futuras)
Persistência em banco de dados
Endpoints adicionais (GET, PUT, DELETE)
Validações avançadas
Pipeline de CI/CD


