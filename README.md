# Neon Coast 3D Prototype

An original open-world action game prototype built with Three.js and Vite.

## Requirements

- Node.js 20 or newer
- npm 10 or newer
- VS Code (recommended)

Check your versions:

```bash
node --version
npm --version
```

## Install

Clone the repository and enter the project folder:

```bash
git clone https://github.com/atharvchoudhari123/gta-6-for-scratch.git
cd gta-6-for-scratch
```

Install the dependencies listed in `package.json`:

```bash
npm install
```

This downloads Three.js and Vite into `node_modules/`. The `package-lock.json` file keeps dependency versions consistent.

## Run locally

Start the development server:

```bash
npm run dev
```

Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Build for production

Create the optimized production files:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The generated `dist/` folder and installed `node_modules/` folder are intentionally ignored by Git.

## Controls

- `WASD` or arrow keys: move and drive
- `E`: enter or exit a car
- `F`: interact with a mission marker
- `Space`: target practice
- Blue markers: collect cash

## Project files

- `game.js` — Three.js scene, gameplay systems, missions, NPCs, cars, collision, and minimap
- `index.html` — page structure and HUD
- `style.css` — HUD and layout styling
- `package.json` — scripts and dependencies
- `package-lock.json` — locked dependency versions
