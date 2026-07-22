# </> DevBlog — Front-end

<p align="center">
  <img src="https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&labelColor=20232a" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/TailwindCSS-3-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License" />
</p>

Plataforma web full-stack criada para a comunidade de tecnologia, voltada ao compartilhamento de artigos, códigos e notas de engenharia — com foco em performance, boa experiência de uso (UX/UI) e design moderno.

<p align="center">
  <img src=".github/preview.jpg" alt="Preview do DevBlog" width="800" />
</p>


## 👩‍💻 Desenvolvedora

Desenvolvida por **Amanda Mayumi** ([Amand4May](https://github.com/Amand4May)) para o processo seletivo da **Mind Group**.

## 📑 Sumário

- [Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [Funcionalidades](#-principais-funcionalidades--diferenciais)
- [Como Executar](#️-como-executar-o-projeto-localmente)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Roadmap](#-roadmap)
- [Licença](#-licença)

---

## 🛠️ Tecnologias Utilizadas

O front-end foi construído com o ecossistema moderno do React e tipagem estática:

| Tecnologia | Finalidade |
|---|---|
| **React.js + Vite** | Biblioteca principal para interfaces reativas e de alta performance |
| **TypeScript** | Tipagem estática para prevenção de bugs e melhor manutenibilidade |
| **React Router DOM** | Gerenciamento de rotas e navegação em SPA |
| **Tailwind CSS** | Estilização utilitária, responsiva e customizável |
| **Lucide React** | Ícones modernos e leves |
| **Axios / Fetch API** | Comunicação assíncrona com a API RESTful do back-end |

---

## ✨ Principais Funcionalidades & Diferenciais

- **📊 Contador de Palavras e Caracteres em Tempo Real**
  No painel de criação/edição de artigos, o editor monitora instantaneamente o texto digitado, calculando a contagem exata de caracteres e palavras.

- **⏱️ Cálculo Dinâmico de Tempo de Leitura**
  Baseado na média padrão da indústria (200 palavras/min), o sistema calcula o tempo de leitura e exibe o resultado tanto na criação do artigo quanto nos cards de listagem (`ArticleCard.tsx`).

- **📝 Resumos Dinâmicos (`Excerpt`)**
  Campo dedicado para introduções curtas, com limite controlado de caracteres, garantindo previews consistentes na listagem principal.

- **🔐 Autenticação e Proteção de Rotas**
  Gerenciamento de tokens JWT armazenados no `localStorage`, controlando o acesso a rotas privadas (Dashboard, criação de posts) e adaptando a UI dinamicamente conforme o estado de login.

- **📱 Design System Responsivo**
  Interface adaptável para mobile e desktop, com suporte a modo escuro e componentes refinados.

---

## ⚙️ Como Executar o Projeto Localmente

> Pré-requisito: **Node.js** (v18+) instalado na máquina.

**1. Clone o repositório e acesse a pasta**
```bash
git clone <url-do-repositorio>
cd <nome-da-pasta-do-front>
```

**2. Instale as dependências**
```bash
npm install
# ou
yarn install
```

**3. Configure as variáveis de ambiente**

Crie um arquivo `.env` na raiz do projeto (veja a seção [Variáveis de Ambiente](#-variáveis-de-ambiente)).

**4. Rode o projeto em modo de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

O projeto estará disponível em `http://localhost:5173` (ou na porta indicada pelo Vite no terminal).

**5. Build de produção**
```bash
npm run build
```

---

## 🔑 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com a URL da API:

```env
VITE_API_URL=http://localhost:3000
```

> Certifique-se de que a instância do Axios/Fetch está lendo essa variável (`import.meta.env.VITE_API_URL`).

---

## 📜 Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run preview` | Pré-visualiza o build de produção localmente |
| `npm run lint` | Executa o linter no projeto |

---

## 📁 Estrutura de Pastas

```
src/
├── components/     # Componentes reutilizáveis (ArticleCard, etc.)
├── pages/          # Páginas/rotas da aplicação
├── hooks/          # Hooks customizados
├── services/       # Configuração de Axios e chamadas à API
├── contexts/       # Contextos (ex: autenticação)
├── types/          # Tipagens TypeScript
└── utils/          # Funções utilitárias
```

---

## 🗺️ Roadmap

- [ ] Migrar armazenamento de token para cookies `httpOnly`
- [ ] Testes automatizados (Vitest + Testing Library)
- [ ] Paginação/infinite scroll na listagem de artigos
- [ ] Editor de markdown com preview ao vivo

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
