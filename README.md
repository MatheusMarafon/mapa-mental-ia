# Mapa Mental IA

Digite um tema e receba um mapa mental interativo com um resumo, gerados pela API do Gemini. Projeto próprio, idealizado e desenvolvido por mim.

Aplicação: https://mapa-mental-ia.vercel.app

## Funcionalidades

- Geração do mapa e do resumo a partir de um tema
- Mapa interativo, com zoom, arraste, minimapa e bloqueio de edição
- Lista dos principais tópicos
- Exportação em PDF com mapa, resumo e tópicos

## Stack

React, Vite, Tailwind CSS, React Flow, Framer Motion, jsPDF e Google Generative AI (modelo `gemini-3.5-flash-lite` por padrão).

## Como rodar

```bash
npm install
```

Crie um arquivo `.env.local` com a sua chave do Gemini:

```
GEMINI_API_KEY=sua_chave
```

```bash
npx vercel dev
```

O `npx vercel dev` é necessário porque `npm run dev` não executa a função de `api/`.

## Segurança

A chamada ao Gemini é feita pela função `api/gerar.js`, no servidor, e a chave não vai para o navegador. Na Vercel, configure `GEMINI_API_KEY` nas variáveis de ambiente do projeto. A rota é pública, então vale definir um limite de cota para a chave.
