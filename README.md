# 🏷️ Promoções Avaré

<div align="center">

### Plataforma de Promoções para Potencializar o Comércio Local

Uma plataforma web desenvolvida para conectar consumidores a ofertas
e estabelecimentos comerciais da cidade de Avaré.

<br>

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

---

## 📌 Sobre o projeto

O **Promoções Avaré** é uma plataforma web criada para facilitar a
divulgação de produtos e promoções de estabelecimentos comerciais da
cidade de Avaré.

A proposta é aproximar dois públicos:

- 🛍️ **Consumidores**, interessados em encontrar ofertas e produtos;
- 🏪 **Comerciantes**, interessados em divulgar seus produtos e ampliar
  sua visibilidade.

O projeto foi desenvolvido como **Trabalho de Conclusão de Curso (TCC)**
do curso de Tecnologia em Análise e Desenvolvimento de Sistemas da
Faculdade Eduvale de Avaré.

O objetivo principal foi desenvolver uma solução capaz de centralizar
ofertas de estabelecimentos locais, facilitando o acesso dos consumidores
e contribuindo para o fortalecimento do comércio da cidade. :contentReference[oaicite:1]{index=1}

---

## 🎯 Problema

Pequenos e médios estabelecimentos comerciais enfrentam dificuldades
para divulgar seus produtos e alcançar seu público em meio à
concorrência.

Ao mesmo tempo, consumidores nem sempre possuem um ambiente
centralizado para encontrar promoções disponíveis nos estabelecimentos
da própria cidade.

A plataforma foi criada para aproximar esses dois lados, oferecendo um
ambiente digital direcionado ao comércio local de Avaré. :contentReference[oaicite:2]{index=2}

---

## 💡 Solução

A plataforma permite que comerciantes cadastrem seus estabelecimentos e
produtos, enquanto consumidores podem navegar pelas ofertas disponíveis,
pesquisar produtos, utilizar filtros, favoritar itens e demonstrar
interesse.

Também são disponibilizadas informações do estabelecimento, incluindo
endereço, telefone, Instagram e localização no mapa.

O sistema ainda permite visualizar a distância entre o consumidor e o
estabelecimento do produto selecionado. :contentReference[oaicite:3]{index=3}

---

# 🚀 Funcionalidades

## 👤 Consumidor

- Cadastro de usuário
- Login e autenticação
- Visualização das ofertas
- Navegação pelos produtos
- Pesquisa de produtos
- Filtro por categoria
- Visualização dos detalhes do produto
- Favoritar produtos
- Remover produtos dos favoritos
- Demonstrar interesse em produtos
- Visualizar produtos de interesse
- Acompanhar disponibilidade dos produtos
- Visualizar informações do estabelecimento
- Visualizar endereço e telefone
- Visualizar Instagram do estabelecimento
- Visualização de mapa
- Cálculo da distância até o estabelecimento
- Compartilhamento da página do produto

---

## 🏪 Comerciante

- Cadastro de usuário
- Login e autenticação
- Cadastro de estabelecimento
- Visualização de empresas
- Edição de informações do estabelecimento
- Exclusão de estabelecimento
- Cadastro de produtos
- Edição de produtos
- Exclusão de produtos
- Gerenciamento de produtos
- Visualização de consumidores interessados
- Atualização da disponibilidade dos produtos

O comerciante possui uma área específica para gerenciamento dos
estabelecimentos e produtos cadastrados. 

---

# 🏗️ Arquitetura

O projeto utiliza uma arquitetura separada em **Frontend**, **Backend**
e **Banco de Dados**.

```text
┌──────────────────────────────────────┐
│              FRONTEND                │
│                                      │
│        React + Vite + Tailwind       │
│                                      │
│  Components • Redux • Router • UI    │
└──────────────────┬───────────────────┘
                   │
                   │ HTTP / REST API
                   ▼
┌──────────────────────────────────────┐
│               BACKEND                │
│                                      │
│          Node.js + Express           │
│                                      │
│ Controllers • Routes • Middleware    │
│ Models • Authentication • Upload     │
└───────────────┬───────────┬──────────┘
                │           │
                ▼           ▼
        ┌────────────┐  ┌─────────────┐
        │  MongoDB   │  │ Cloudinary  │
        │  Database  │  │   Images    │
        └────────────┘  └─────────────┘
                │
                │
                ▼
        ┌─────────────────┐
        │  Maps / Geo API │
        └─────────────────┘

# 🖥️ Frontend

O frontend foi desenvolvido utilizando **React.js** com **Vite**.

A aplicação utiliza uma estrutura baseada em componentes, permitindo organizar as diferentes funcionalidades da plataforma de forma modular.

### Principais tecnologias

- React 18
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Redux Toolkit
- React Redux
- Redux Persist
- Axios
- Lucide React
- React Icons
- React Leaflet
- Leaflet
- React Google Maps
- Swiper
- Embla Carousel
- Sonner
- React Toastify

O projeto utiliza **Redux Toolkit** e **Redux Persist** para gerenciamento e persistência do estado global da aplicação.

---

# ⚙️ Backend

O backend foi desenvolvido utilizando **Node.js** e **Express**, sendo responsável pela lógica da aplicação, autenticação, processamento dos dados e comunicação com o banco de dados.

### Principais tecnologias

- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Bcrypt
- CORS
- Multer
- Cloudinary
- Nodemailer
- Dotenv
- Cookie Parser

A API é organizada através de:

```text
Routes
   ↓
Controllers
   ↓
Models
   ↓
MongoDB
```

---

# 🗄️ Banco de dados

O projeto utiliza **MongoDB** como banco de dados.

A escolha do MongoDB foi relacionada à sua flexibilidade para modelagem dos dados da plataforma e armazenamento das informações de usuários, produtos, empresas e interesses.

Entre as principais entidades utilizadas estão:

```text
Usuario
   │
   ├── Empresa
   │
   ├── Produto
   │
   └── Interesse
```

---

# 📁 Estrutura do projeto

```text
promocoes/
│
├── backend/
│   │
│   ├── bd/
│   │   └── connect.js
│   │
│   ├── controllers/
│   │   ├── empresa.controller.js
│   │   ├── interesse.controller.js
│   │   ├── produto.controller.js
│   │   └── usuario.controller.js
│   │
│   ├── middlewares/
│   │   ├── isAuthenticated.js
│   │   └── multer.js
│   │
│   ├── models/
│   │   ├── empresa.model.js
│   │   ├── interesse.model.js
│   │   ├── produto.model.js
│   │   └── usuario.model.js
│   │
│   ├── routes/
│   │   ├── empresa.route.js
│   │   ├── interesse.route.js
│   │   ├── produto.route.js
│   │   └── usuario.route.js
│   │
│   ├── utils/
│   │   ├── cloudinary.js
│   │   └── datauri.js
│   │
│   ├── index.js
│   └── package.json
│
├── frontend/
│   │
│   ├── public/
│   │
│   ├── src/
│   │   ├── assets/
│   │   │
│   │   ├── components/
│   │   │   ├── admin/
│   │   │   ├── auth/
│   │   │   ├── map/
│   │   │   ├── shared/
│   │   │   ├── ui/
│   │   │   └── ...
│   │   │
│   │   ├── hooks/
│   │   ├── lib/
│   │   ├── redux/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── .gitignore
```

---

# 🔐 Autenticação

A aplicação possui autenticação de usuários e controle de acesso às funcionalidades da plataforma.

O backend utiliza:

- JWT para autenticação;
- Bcrypt para tratamento de senhas;
- Middleware de autenticação;
- Cookies para gerenciamento da sessão.

O frontend possui componentes específicos para:

```text
Cadastro
Login
Esqueci minha senha
Redefinição de senha
Rotas protegidas
```

---

# 🖼️ Gerenciamento de imagens

O armazenamento das imagens é realizado através do **Cloudinary**.

O backend utiliza **Multer** e **Data URI** para processar os arquivos enviados pela aplicação antes da integração com o serviço de armazenamento.

O banco de dados mantém as referências das imagens, evitando depender do armazenamento local do servidor.

---

# 🗺️ Localização

A plataforma possui recursos de localização para auxiliar o consumidor na descoberta dos estabelecimentos.

O sistema permite:

- Exibir a localização do estabelecimento;
- Visualizar o estabelecimento no mapa;
- Calcular a distância;
- Traçar o caminho até a loja.

A documentação do projeto descreve a utilização da API do **Google Maps** para esses recursos geoespaciais.

A implementação atual do frontend também possui integração com **Leaflet / React Leaflet**.

---

# 🔄 Fluxo principal

O fluxo principal da plataforma pode ser representado da seguinte forma:

```text
                 USUÁRIO
                    │
          ┌─────────┴─────────┐
          │                   │
          ▼                   ▼
     CONSUMIDOR           COMERCIANTE
          │                   │
          │                   ▼
          │             Cadastra empresa
          │                   │
          │                   ▼
          │             Cadastra produtos
          │                   │
          │                   ▼
          │              Oferta publicada
          │                   │
          └──────────┬────────┘
                     │
                     ▼
              Visualização
               do produto
                     │
          ┌──────────┼──────────┐
          │          │          │
          ▼          ▼          ▼
       Favoritar  Interesse   Compartilhar
                     │
                     ▼
              Comerciante
              visualiza
              interessados
```

---

# 🧪 Testes

Durante o desenvolvimento, o **Postman** foi utilizado para testar e validar as rotas da API, auxiliando na verificação das requisições e respostas do backend.

---

# ▶️ Como executar

## Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js
- MongoDB
- Conta/configuração do Cloudinary
- Configuração das integrações de mapas
- Git

---

## 1. Clone o repositório

```bash
git clone https://github.com/ThaynaAlvarenga/promocoes.git
cd promocoes
```

---

## 2. Backend

```bash
cd backend
npm install
```

Configure as variáveis de ambiente no arquivo:

```text
backend/.env
```

Depois execute:

```bash
npm run dev
```

ou:

```bash
npm start
```

O script atual do backend utiliza:

```json
"start": "nodemon index.js",
"dev": "nodemon index.js"
```

---

## 3. Frontend

Em outro terminal:

```bash
cd frontend
npm install
```

Execute o ambiente de desenvolvimento:

```bash
npm run dev
```

Para gerar uma build:

```bash
npm run build
```

Para visualizar a build:

```bash
npm run preview
```

---

# 🔑 Variáveis de ambiente

As credenciais e configurações privadas não devem ser versionadas.

Utilize arquivos `.env` localmente.

Exemplo conceitual:

```env
# Backend
MONGO_URI=...
JWT_SECRET=...
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

> Os nomes exatos das variáveis devem seguir a configuração utilizada no código do projeto.

**Nunca publique senhas, tokens, chaves de API ou credenciais no repositório.**

---

# 📚 Contexto acadêmico

Este projeto foi desenvolvido como **Trabalho de Conclusão de Curso** do curso de **Tecnologia em Análise e Desenvolvimento de Sistemas** da Faculdade Eduvale de Avaré.

### Projeto

**Plataforma de Promoções para Potencializar o Comércio Local da Cidade de Avaré**

### Autora

**Thayna Nunes de Alvarenga**

### Orientador

**Prof. Esp. Luís Alexandre de Oliveira**

### Instituição

**Faculdade Eduvale de Avaré**

### Ano

**2024**

---

# 📈 Resultados

Após o desenvolvimento e realização dos testes, a plataforma atingiu seu objetivo principal de oferecer uma solução para divulgação das promoções dos estabelecimentos comerciais de Avaré.

A aplicação foi estruturada para atender tanto consumidores quanto comerciantes, facilitando o acesso às ofertas e contribuindo para o fortalecimento do comércio local.

O projeto também possui possibilidades de evolução relacionadas à segurança, usabilidade e expansão das funcionalidades.

---

# 🚧 Possíveis evoluções

Entre os pontos que podem ser explorados futuramente estão:

- Melhorias de segurança;
- Melhorias de usabilidade;
- Expansão das funcionalidades;
- Evolução da experiência do consumidor;
- Novos recursos para comerciantes;
- Novas integrações;
- Evolução dos recursos de localização.

Esses pontos estão alinhados às possibilidades de evolução mencionadas na conclusão do projeto acadêmico.

---

# 👩‍💻 Autora

<div align="center">

### Thayna Nunes de Alvarenga

**Software Engineer · Full Stack Developer**

Desenvolvimento de aplicações web, APIs, integração de sistemas, automação e soluções orientadas a tecnologia.

<br>

<a href="https://github.com/ThaynaAlvarenga">
  <img src="https://img.shields.io/badge/GitHub-ThaynaAlvarenga-181717?style=for-the-badge&logo=github" alt="GitHub">
</a>

</div>

---

<div align="center">

⭐ Se este projeto foi interessante para você, considere deixar uma estrela no repositório.

</div>