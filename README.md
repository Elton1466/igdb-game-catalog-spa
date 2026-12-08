<div align="center">

# IGDb — Interactive Game Catalog SPA

**Responsive Single Page Application built with React 19, Vite 8, React Router v7, and Ant Design v6 — featuring a 119-title catalog, multi-criteria filtering, interactive carousels, dark-mode UI, favorites, and community reviews.**

[🇺🇸 English](#-english) · [🇧🇷 Português](#-português)

[![CI](https://img.shields.io/github/actions/workflow/status/Elton1466/igdb-game-catalog-spa/ci.yml?style=flat-square&label=CI)](https://github.com/Elton1466/igdb-game-catalog-spa/actions)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Ant Design](https://img.shields.io/badge/Ant_Design-6-0170FE?style=flat-square&logo=antdesign&logoColor=white)](https://ant.design/)
[![Docker](https://img.shields.io/badge/Docker-Nginx_SPA-2496ED?style=flat-square&logo=docker&logoColor=white)](#getting-started)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

</div>

---

## 🇺🇸 English

### Problem & Solution

- **Problem:** Gamers want a fast, clean interface to browse top-rated titles across platforms, filter by genre/business model, save favorites, and manage personal reviews in one dark-mode workspace.
- **Solution:** Inspired by IMDb and Steam, **IGDb** is a responsive **React 19 + Ant Design v6** Single Page Application backed by a curated 119-game dataset, React Context session state with `localStorage` persistence, protected user profile routes, and production-ready Nginx / Vercel SPA deployment.

### Key Features

- **Curated 119-Game Catalog & Carousels:** Featured hero carousel, Top 10 showcase, genre category cards (WebP-optimized, ~94% smaller assets), and instant header search.
- **Multi-Criteria Filtering:** Combine genres, platforms (`PC`, `PS5`, `Xbox`, `Switch`, `Mobile`), business models (`Free` / `Paid`), and ratings across the full catalog.
- **Community Reviews & Favorites CRUD:** Authenticated users can create, edit, and delete their own game reviews, manage their favorites list, and edit profile details.
- **Context API Session & Private Routes:** Global `AuthContext` backed by `localStorage` guarding private profile/review views via `PrivateRoute`.

### SPA Architecture

```mermaid
flowchart LR
    Router[React Router v7] --> Layout[MainLayout · Header + Search + Footer]
    Layout --> Public[Home · Catalog · Game Details · Login / Register]
    Layout --> Guard[PrivateRoute · AuthContext]
    Guard --> Profile[Profile · Favorites · Reviews CRUD]
    Public --> Store[(data.json · 119 Games + localStorage)]
    Profile --> Store
```

### Getting Started

```bash
git clone https://github.com/Elton1466/igdb-game-catalog-spa.git
cd igdb-game-catalog-spa
npm ci

# Development server
npm run dev

# Lint, unit tests & production build
npm run lint
npm test
npm run build
```

#### Running with Docker (Nginx SPA)
```bash
docker build -t igdb-game-catalog-spa .
docker run --rm -p 8080:80 igdb-game-catalog-spa
```
Open `http://localhost:8080`.

#### Deploying to Vercel
This repository includes a pre-configured [`vercel.json`](vercel.json) with Vite build settings, asset caching, and SPA history fallback rewrites. Import the repository directly into Vercel with the default root directory — no environment variables are required.

### Academic Context & Contributors

Developed for **Web Development 2** (*Desenvolvimento Web 2*) in the B.Sc. in Information Systems program at **IFSP — Campus São Paulo**, in collaboration with:

- **Elton Lima Araujo** — [GitHub (@Elton1466)](https://github.com/Elton1466) · [LinkedIn](https://www.linkedin.com/in/elton-lima-araujo/)
- **Andrey Gustavo Segantin dos Santos** — [GitHub (@AndreyGustavo267)](https://github.com/AndreyGustavo267) · [LinkedIn](https://linkedin.com/in/andrey-gustavo-s-dos-santos-6691a333a)
- **João Gustavo dos Santos** — [GitHub (@joaogust)](https://github.com/joaogust) · [LinkedIn](https://www.linkedin.com/in/joao-gustavo-dos-santos/)

*Original academic team repository:* [AndreyGustavo267/catalogo-de-jogos](https://github.com/AndreyGustavo267/catalogo-de-jogos) (live original deployment: [catalogo-de-jogos-seven.vercel.app](https://catalogo-de-jogos-seven.vercel.app)). This portfolio edition preserves full team Git history while converting category assets to WebP (4.72 MB → 0.30 MB), fixing production logo imports, adding automated catalog tests, multi-stage Nginx Dockerization, GitHub Actions CI, and bilingual documentation.

### AI Assistance Note

AI coding tools were used as a development assistant during image optimization, production asset fixes, automated test scaffolding, containerization, CI setup, and bilingual documentation. All engineering decisions and validations were reviewed and verified by the author.

### License & Contact

Licensed under the [MIT License](LICENSE).  
**Portfolio Maintainer:** Elton Lima Araujo · [LinkedIn](https://www.linkedin.com/in/elton-lima-araujo/) · [Email](mailto:eltonlimaaraujo@outlook.com) · [Portfolio](https://portfolio-elton-araujo.vercel.app/)

---

## 🇧🇷 Português

### Problema & Solução

- **Problema:** Jogadores precisam de uma interface rápida e intuitiva para explorar títulos bem avaliados, filtrar por gênero/plataforma, salvar favoritos e gerenciar avaliações pessoais.
- **Solução:** Inspirado no IMDb e na Steam, o **IGDb** é uma SPA em **React 19 + Vite 8 + Ant Design v6** com catálogo curado de 119 jogos, estado de sessão via Context API + `localStorage`, rotas privadas e deploy pronto para Vercel ou Docker/Nginx.

### Como Executar

```bash
git clone https://github.com/Elton1466/igdb-game-catalog-spa.git
cd igdb-game-catalog-spa
npm ci
npm run dev

# Lint, testes e build de produção
npm run lint && npm test && npm run build
```

### Contexto Acadêmico & Equipe

Projeto desenvolvido para a disciplina **Desenvolvimento Web 2** no **IFSP — Campus São Paulo**, em conjunto com:

- **Elton Lima Araujo** — [GitHub (@Elton1466)](https://github.com/Elton1466) · [LinkedIn](https://www.linkedin.com/in/elton-lima-araujo/)
- **Andrey Gustavo Segantin dos Santos** — [GitHub (@AndreyGustavo267)](https://github.com/AndreyGustavo267) · [LinkedIn](https://linkedin.com/in/andrey-gustavo-s-dos-santos-6691a333a)
- **João Gustavo dos Santos** — [GitHub (@joaogust)](https://github.com/joaogust) · [LinkedIn](https://www.linkedin.com/in/joao-gustavo-dos-santos/)

*Repositório acadêmico original da equipe:* [AndreyGustavo267/catalogo-de-jogos](https://github.com/AndreyGustavo267/catalogo-de-jogos).

### Nota sobre Uso de IA

Ferramentas de IA foram utilizadas como apoio na otimização de imagens WebP, correção de imports de produção, criação de testes, containerização, CI e documentação bilíngue. Todas as decisões e validações foram revisadas e verificadas pelo autor.

### Licença & Contato

Distribuído sob a licença [MIT](LICENSE).  
**Responsável pelo portfólio:** Elton Lima Araujo · [LinkedIn](https://www.linkedin.com/in/elton-lima-araujo/) · [E-mail](mailto:eltonlimaaraujo@outlook.com) · [Portfólio](https://portfolio-elton-araujo.vercel.app/)

---

<div align="center">

[↑ Back to Top / Voltar ao topo](#igdb--interactive-game-catalog-spa)

</div>
