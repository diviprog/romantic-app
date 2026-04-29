# Romantic App

A slide-based React + TypeScript app for building a playful, interactive relationship wrap-up.

## Stack

- React
- TypeScript
- Vite
- CSS-only animation
- Google Maps JavaScript API for the `landmarks` slide

## Local Development

```bash
source ~/.nvm/nvm.sh
nvm use
npm install
npm run dev
```

The project uses [`.nvmrc`](/Users/devanshmishra/Desktop/Top%20of%20the%20food%20chain/Devansh/UCLA/projects/year_app/.nvmrc:1) to pin the Node version.

## Environment

Create a local `.env` file with:

```bash
VITE_GOOGLE_MAPS_KEY=your_google_maps_key
```

## Project Structure

```text
src/
  App.tsx
  index.css
  slides.config.ts
  types.ts
  components/
    SlideShell.tsx
    slides/
```

## Editing Content

Most content and slide ordering lives in:

- [src/slides.config.ts](/Users/devanshmishra/Desktop/Top%20of%20the%20food%20chain/Devansh/UCLA/projects/year_app/src/slides.config.ts:1)

## Build

```bash
source ~/.nvm/nvm.sh
nvm use
npm run build
```
