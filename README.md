# 🚗 CarDoctor

<p align="center">
  <strong>Seu veículo em boas mãos.</strong>
</p>

<p align="center">
  🔗 <a href="https://car-doctor-xi.vercel.app/"><strong>Acessar a aplicação na Vercel</strong></a>
</p>

<p align="center">
  Plataforma web desenvolvida para auxiliar motoristas na identificação de possíveis problemas em seus veículos, oferecendo informações e recursos para facilitar o acompanhamento e a manutenção automotiva.
</p>

---

## 📋 Sobre o projeto

O **CarDoctor** é uma plataforma digital voltada para o setor automotivo, criada com o objetivo de tornar o acompanhamento e o diagnóstico de veículos mais simples e acessível.

A aplicação permite que o usuário tenha acesso a informações relacionadas ao seu veículo e utilize recursos de **autodiagnóstico**, reduzindo a necessidade de procurar uma oficina mecânica para identificar problemas básicos.

A proposta é oferecer uma experiência simples e intuitiva, permitindo que o usuário acompanhe seu veículo de forma prática e tenha acesso às informações necessárias para tomar melhores decisões sobre manutenção.

---

## ✨ Funcionalidades

* 🔐 Login e cadastro de usuários
* 🚘 Cadastro de veículos (carro, moto ou caminhão)
* 📋 Listagem e exclusão dos veículos cadastrados, separados por tipo
* 🔎 Autodiagnóstico com assistente virtual (IBM Watson Assistant) na página inicial
* 💬 Página de feedbacks
* 👨‍💻 Página de perfil do usuário, com foto
* ℹ️ Página institucional sobre o projeto
* 📱 Interface responsiva

---

## 🖥️ Tecnologias utilizadas

* **Next.js 16** (App Router)
* **React 18**
* **TypeScript**
* **Tailwind CSS** + arquivos CSS em `src/styles`
* **next/font** (fontes Barlow e Barlow Condensed)
* **IBM Watson Assistant** (chat de autodiagnóstico)

---

## ⚙️ Como executar o projeto

### Pré-requisitos

* [Node.js](https://nodejs.org/) **20.9 ou superior** (exigência do Next.js 16)
* npm
* Git

### 1. Clone o repositório

```bash
git clone https://github.com/G-Souto/CarDoctor.git
cd CarDoctor
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Rode em modo de desenvolvimento

```bash
npm run dev
```

Depois, acesse [http://localhost:3000](http://localhost:3000).

Não é preciso subir nenhum backend separado: a API fica dentro do próprio projeto (pasta `src/app/api`) e os dados são salvos em arquivos JSON em `src/data`.

### Outros comandos

| Comando         | O que faz                                        |
| --------------- | ------------------------------------------------ |
| `npm run dev`   | Inicia o servidor de desenvolvimento             |
| `npm run build` | Gera a versão de produção                        |
| `npm run start` | Roda a versão de produção (depois do `build`)    |
| `npm run lint`  | Verifica o código com o ESLint                   |

---

## 🏗️ Arquitetura

O projeto é uma aplicação **Next.js com App Router**. O front-end (páginas React) e o back-end (rotas de API) ficam no mesmo projeto.

```text
Navegador (páginas React em src/app)
        │  fetch("/api/...")
        ▼
Rotas de API do Next.js (src/app/api)
        │  leitura e escrita com fs
        ▼
Arquivos JSON (src/data)
```

### Estrutura de pastas

```text
CarDoctor/
├── public/                     # Imagens e ícones usados nas páginas
├── src/
│   ├── app/                    # Páginas e rotas (App Router)
│   │   ├── layout.tsx          # Layout raiz: CSS global e fontes
│   │   ├── page.tsx            # Home (com o chat do Watson Assistant)
│   │   ├── login/              # Login
│   │   ├── cadastro/           # Cadastro de usuário
│   │   ├── perfil/             # Perfil do usuário
│   │   ├── sobre/              # Sobre o projeto e equipe
│   │   ├── feedbacks/          # Feedbacks
│   │   ├── veiculos/
│   │   │   ├── page.tsx        # Escolha do tipo + botão "Cadastrar veículo"
│   │   │   ├── cadastroVeiculo/# Formulário de cadastro de veículo
│   │   │   ├── carros/         # Lista de carros cadastrados
│   │   │   ├── motos/          # Lista de motos cadastradas
│   │   │   └── caminhoes/      # Lista de caminhões cadastrados
│   │   └── api/                # Back-end (Route Handlers)
│   │       ├── automoveis/
│   │       ├── login/
│   │       └── usuarios/
│   │
│   ├── components/             # Componentes reutilizáveis
│   │   ├── Header/             # Cabeçalho e navegação
│   │   ├── ListaVeiculos/      # Lista de veículos usada por carros, motos e caminhões
│   │   ├── Input/
│   │   ├── Menu/
│   │   └── Spinner/
│   │
│   ├── styles/                 # Arquivos de estilização (CSS)
│   │   ├── shared.css          # Estilos comuns (cards, banner, botões, animações)
│   │   ├── home.css
│   │   ├── veiculos.css
│   │   ├── cadastroVeiculo.css
│   │   └── feedbacks.css
│   │
│   ├── data/                   # "Banco de dados" em JSON
│   │   ├── automoveis.json
│   │   ├── usuarios.json
│   │   └── logins.json
│   │
│   ├── services/
│   │   └── authService.ts      # Funções de login usadas pelas páginas
│   │
│   └── types.ts                # Tipos TypeScript (AutomovelUsuario, Usuario...)
│
├── tailwind.config.ts
├── next.config.mjs
├── tsconfig.json
└── package.json
```

### Páginas

* Todas as páginas usam o componente `Header` e seguem o mesmo visual escuro com cards "glass".
* As páginas de **carros**, **motos** e **caminhões** usam o componente `ListaVeiculos`, que busca os veículos em `/api/automoveis` e filtra pelo tipo (`CARRO`, `MOTO` ou `CAMINHAO`). Elas só **mostram** os veículos já cadastrados; o cadastro é feito pelo botão **Cadastrar veículo** na página `/veiculos`.

### Estilos

* O **Tailwind CSS** é usado direto nas classes dos componentes.
* Estilos maiores ou repetidos ficam em arquivos `.css` na pasta `src/styles`, em vez de tags `<style>` dentro das páginas.
  * `shared.css` é importado uma vez no `layout.tsx` e vale para todas as páginas.
  * Cada página importa o seu próprio arquivo (por exemplo, `import "@/styles/veiculos.css"`).
* As fontes são carregadas com `next/font` no `layout.tsx` e usadas no CSS pelas variáveis `--font-barlow` e `--font-barlow-condensed`.

### API

| Método   | Rota                     | Descrição                                   |
| -------- | ------------------------ | ------------------------------------------- |
| `GET`    | `/api/automoveis`        | Lista todos os veículos                     |
| `POST`   | `/api/automoveis`        | Cadastra um veículo (placa não pode repetir)|
| `PUT`    | `/api/automoveis/[id]`   | Atualiza um veículo                         |
| `DELETE` | `/api/automoveis/[id]`   | Exclui um veículo                           |
| `GET`    | `/api/login`             | Lista os logins                             |
| `POST`   | `/api/login`             | Autentica o usuário                         |
| `GET`    | `/api/usuarios?id=`      | Busca um usuário pelo ID                    |
| `POST`   | `/api/usuarios`          | Cadastra um usuário                         |

> No Next.js 16, o `params` das rotas dinâmicas (como `/api/automoveis/[id]`) é uma **Promise** e precisa de `await` antes de ser usado.

> Como os dados ficam em arquivos JSON, as alterações feitas pela API só são mantidas quando o projeto roda localmente. Em hospedagens como a Vercel, o sistema de arquivos não guarda as alterações entre requisições.

---

## 🔑 Autenticação

Depois do login, os dados do usuário são guardados no `localStorage` do navegador (`authToken`, `ID_USUARIO`, `DS_USUARIO`, `NM_USUARIO`). O `Header` usa essas informações para mostrar o nome do usuário e o botão **Sair**.

> Para ambientes de produção, recomenda-se utilizar mecanismos de autenticação mais seguros, como cookies HTTP-only e tokens com expiração, em vez de armazenar informações diretamente no `localStorage`.

---

## 🌐 Deploy

O projeto possui uma versão publicada na Vercel:

**CarDoctor:**
https://car-doctor-xi.vercel.app/

---

## 👥 Integrantes

Projeto desenvolvido por:

* **Luisa Danielle**
* **Gustavo de Melo**
* **Michelle Potenza**

---

## 🎯 Objetivo acadêmico

O CarDoctor foi desenvolvido como projeto acadêmico com o objetivo de aplicar conhecimentos de desenvolvimento web, integração entre front-end e backend, gerenciamento de usuários e construção de interfaces modernas.

Além da aplicação prática, o projeto busca demonstrar conceitos de:

* Desenvolvimento web moderno
* Componentização
* TypeScript
* Integração com APIs
* Responsividade
* Organização de projetos
* Experiência do usuário (UX)

---

## 🚀 Próximas melhorias

Algumas funcionalidades que podem ser adicionadas futuramente:

* [ ] Histórico completo de diagnósticos
* [ ] Sistema de recomendações de manutenção
* [ ] Integração com oficinas próximas
* [ ] Notificações de manutenção preventiva
* [ ] Histórico de serviços realizados
* [ ] Dashboard com informações do veículo
* [ ] Melhorias no sistema de autenticação
* [ ] Banco de dados real no lugar dos arquivos JSON
* [ ] Testes automatizados
* [ ] Integração com dispositivos OBD-II

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos e de demonstração de conhecimentos em desenvolvimento de software.
