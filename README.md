# API de Cursos Online

Desafio #4 — Mentoria M2.0 (Julio de Lima)

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Mocha](https://img.shields.io/badge/Mocha-8D6748?style=for-the-badge&logo=mocha&logoColor=white)
![Chai](https://img.shields.io/badge/Chai-A30701?style=for-the-badge&logo=chai&logoColor=white)
![Supertest](https://img.shields.io/badge/Supertest-000000?style=for-the-badge)
![Swagger](https://img.shields.io/badge/Swagger-5AA1F2?style=for-the-badge&logo=swagger&logoColor=white)

## Visão Geral

Este repositório contém uma API simples de cadastro de cursos online desenvolvida com JavaScript e Express.
Os dados são armazenados em memória, e o projeto inclui documentação Swagger e testes automatizados com Mocha, Chai e Supertest.

## Tecnologias utilizadas

- Node.js
- Express
- Swagger (swagger-jsdoc + swagger-ui-express)
- Nodemon
- Mocha
- Chai
- Supertest

## Requisitos

- Node.js 18 ou superior
- npm (que acompanha o Node.js)

Se você ainda não tem o Node instalado, baixe em:

https://nodejs.org/

## Estrutura do projeto

```
api-cursos-online/
├── src/
│   ├── app.js
│   └── database.js
├── test/
│   └── cursos.test.js
├── server.js
├── package.json
└── package-lock.json
```

## Endpoints disponíveis

- `GET /` - rota inicial de saúde da API
- `POST /cursos` - cadastrar um novo curso
- `GET /api-docs` - documentação Swagger da API

## Regras de negócio

- `nome`: obrigatório
- `instrutor`: obrigatório
- `cargaHoraria`: deve ser maior que 0
- `preco`: deve ser maior que 0.01
- `categoria`: obrigatório
- `id`: gerado automaticamente
- armazenado em memória durante a execução do servidor

## Instalação e execução

1. Clone o repositório:

```bash
git clone <URL-do-repositório>
cd api-cursos-online
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor em modo de desenvolvimento:

```bash
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3500
```

## Documentação Swagger

Após iniciar o servidor, acesse:

```text
http://localhost:3500/api-docs
```

A documentação exibe os detalhes do endpoint `POST /cursos` e permite testar a API diretamente pelo navegador.

## Executar testes

```bash
npm test
```

## Exemplo de requisição para cadastrar curso

```json
{
  "nome": "API Testing",
  "instrutor": "Camila Leite",
  "cargaHoraria": 10,
  "preco": 99.9,
  "categoria": "Tecnologia"
}
```

## Observações

- Este projeto não persiste dados em banco; os cursos são mantidos em memória enquanto o servidor estiver em execução.
- A porta padrão usada pelo projeto é a `3500`.

## Possíveis melhorias

- persistência em banco de dados
- endpoints adicionais (`GET`, `PUT`, `DELETE`)
- validações mais robustas e tratamento de erros
- integração com CI/CD


