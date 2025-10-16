# SP‑Perceptron — Sistem Pakar Hidroponik

A Vue 3 + Vite application for diagnosing hydroponic plant diseases using a Perceptron-based expert system with Softmax activation. It provides a public landing page and a full admin dashboard to manage symptoms (Gejala), diseases (Penyakit), users, and training data.

> Tech highlights: Vue 3, Vite, Tailwind CSS, Pinia, Vue Router, Axios, AOS, SweetAlert2.

## Features

- Expert system for hydroponic disease diagnosis powered by Perceptron + Softmax
- Modern responsive UI with Tailwind CSS and subtle animations (AOS)
- Authentication flows: register, login, account activation, reset
- Admin panel: manage Gejala, Penyakit, Training, Pengguna, and settings
- State management via Pinia; routing with Vue Router
- API integration via Axios with configurable base URL

## Project structure

```
src/
	assets/            # Images and global styles
	components/        # Reusable UI components (Admin, Headers, Navbars, Footers)
	layouts/           # Main layouts (AdminLayout, UserLayout)
	middleware/        # Route middlewares (auth/access/store)
	pages/             # Views: Home, Auth, Admin, Questionnaire, Result
	stores/            # Pinia stores (e.g., AuthStore)
	utils/             # Config, HTTP client, menus, styles, crypto helpers
```

Key configs:

- `vite.config.js`: alias `@` -> `src`
- `tailwind.config.js`: dark mode via class, custom utilities

## Requirements

- Node.js 16+ (LTS recommended)
- npm 8+
- Backend API reachable locally or remotely (default `http://localhost:8080`)

## Setup

1. Install dependencies

```powershell
npm install
```

2. Configure environment

This app reads the API base URL and encryption key from Vite env variables. Create a `.env` file at the project root (or copy from `.env.example`) and set your values:

```env
VITE_API_BASE_URL=http://localhost:8080
VITE_APP_KEY=change-me-32-bytes-secret
```

3. Run the app in development

```powershell
npm run dev
```

Vite will print the local and network URLs in the terminal. Open the local URL in your browser.

## Available scripts

- Start dev server: `npm run dev`
- Lint code: `npm run lint`
- Format code: `npm run format`
- Build for production: `npm run build`
- Preview built app: `npm run preview` (after `npm run build`)

## Usage overview

- Public site: Landing page with overview of Perceptron and Softmax features
- Auth: Register, Login, Activate Account, Reset Password
- Questionnaire: Submit symptoms via `TanyaPage` and view diagnosis on `ResultPage`
- Admin panel: Access `Admin/*` pages to manage Gejala, Penyakit, Training data, and Pengguna

Note: Admin pages require proper authentication and permissions from the backend API.

## Configuration notes

- API base URL: defined in `.env` as `VITE_API_BASE_URL`. The app falls back to `http://localhost:8080` if not provided.
- Crypto key: `src/utils/secured.js` reads `VITE_APP_KEY` for AES encryption of local/session storage values. Do not commit real secrets. For production, inject secrets at build-time and rotate them periodically. Note: front-end env variables are exposed to the client; do not treat them as secure server-side secrets.
- Tailwind customization lives in `src/assets/styles` and `tailwind.config.js`.

## Troubleshooting

- Dev server port in use: Stop other Vite instances or set a custom port via `vite --port 5174` (adjust your start script or run it manually).
- Backend not reachable: Ensure your API server is running at `VITE_API_BASE_URL` and that CORS is configured to allow the dev origin.
- Blank page or network errors: Check the browser console and network tab; verify env variables are loaded (they must be prefixed with `VITE_`).

## Recommended IDE setup

- VS Code with [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) and the [TypeScript Vue Plugin](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin). Disable Vetur.

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.
