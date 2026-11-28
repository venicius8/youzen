# YouZen

**YouZen** é uma plataforma de bem-estar e mindfulness construída com Next.js, focada em ajudar os usuários a encontrarem equilíbrio e paz interior através de práticas guiadas.

## 🚀 Demo

[Acesse a demo ao vivo](https://youzen.vercel.app)

## ✨ Funcionalidades

- 💬 **Phrases** – Leitura de frase positivas e motivacionais
- 🫁 **Breathing** – Exercícios de respiração guiada por um círculo
- 🎧 **Soundscape** – Combinações de sons naturais e relaxantes
- 📝 **Gratitude** – Diário de agradecimento
- 👤 **Perfil do Usuário** – Estatítica do usuário e tempo de tela do usuário
- 📱 **Design Responsivo** – Perfeito para desktop e mobile
- 🔍 **Explorar Técnicas** – Descubra novas práticas de mindfulness
  (... muito mais)

## 🛠️ Tecnologias

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

</div>

- **Framework**: Next.js (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Linting**: ESLint

## 🚀 Começando Localmente

Pré-requisitos: Node.js ≥ 18

```bash
# Clone o repositório
git clone https://github.com/venicius8/youzen.git

# Entre na pasta
cd youzen

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse a aplicação em http://localhost:3000.

## 🐳 Docker

A aplicação é totalmente containerizada utilizando Docker Compose com práticas de segurança avançadas:

- **Multi-stage Build:** Otimiza o tamanho da imagem de produção.
- **Non-Root User:** Roda a aplicação com privilégios mínimos de usuário.
- **Read-Only Filesystem:** Previne escritas indevidas no sistema de arquivos.

### Como rodar com Docker

```bash
# Construir e iniciar o container
docker compose up --build

# Ou em modo detached (segundo plano)
docker compose up -d
```

Acesse a aplicação em http://localhost:3000.

## 📬 Contato & Issues

Encontrou um bug ou tem uma ideia? Abra uma issue ou me mande uma mensagem!

Feito com dedicação por Venícius.
