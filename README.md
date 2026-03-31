# Daniela Juliar — Psicóloga Clínica

Landing page desenvolvida em `React + Vite + TypeScript`, com foco em apresentação profissional e conversão via WhatsApp.

## Como rodar localmente

### Pré-requisitos
- `Node.js` 20+ 
- `npm`

### Comandos
```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Build de produção

```bash
npm run build
npm run preview
```

## Publicação no GitHub

Este projeto já está preparado para ser enviado ao GitHub e também pode ser publicado no **GitHub Pages**.

### Fluxo recomendado
```bash
git add .
git commit -m "Preparar site para publicação"
git push -u origin main
```

### GitHub Pages
Após subir o código:
1. Abra o repositório no GitHub.
2. Vá em `Settings` → `Pages`.
3. Em `Build and deployment`, selecione `GitHub Actions`.
4. O workflow fará o deploy automático a cada push na branch `main`.

## Estrutura principal
- `src/components/` — seções da landing page
- `src/App.tsx` — composição da página
- `vite.config.ts` — configuração de build

## Observação
Se quiser trocar a foto principal, basta definir a constante `PROFILE_IMAGE_URL` em `src/components/Hero.tsx`.
