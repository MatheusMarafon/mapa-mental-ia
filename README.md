# Mapa Mental IA

Digite um tema e receba um mapa mental interativo com um resumo, gerados pela API do Gemini. Projeto próprio, idealizado e desenvolvido por mim.

Aplicação: https://mapa-mental-ia.vercel.app

## Funcionalidades

- Geração do mapa e do resumo a partir de um tema
- Mapa interativo, com zoom, arraste, minimapa e bloqueio de edição
- Lista dos principais tópicos
- Exportação em PDF com mapa, resumo e tópicos

## Stack

React, Vite, Tailwind CSS, React Flow, Framer Motion, jsPDF e Google Generative AI (modelo `gemini-2.0-flash`).

## Como rodar

```bash
npm install
```

Crie um arquivo `.env.local` com a sua chave do Gemini:

```
VITE_GEMINI_API_KEY=sua_chave
```

```bash
npm run dev
```

## Limitação conhecida

A chamada ao Gemini é feita pelo navegador, então a chave fica visível para quem usa a aplicação. Use apenas uma chave restrita. A solução definitiva é mover a chamada para uma função no servidor.
