# Porfolio Of Sigit Wa

Interactive 3D floating island portfolio built with **React**, **Vite**, **Three.js**, **React Three Fiber**, **@react-three/drei**, and **Zustand**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

Output directory: `dist`

## Cloudflare Pages Deployment (Free Plan)

1. Push this repository to GitHub (`main` branch).
2. Open **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select this repository (`GittIsBoy/Portfolio`).
4. Configure build settings:
   - **Framework preset:** Vite (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. SPA fallback is handled automatically via `public/_redirects`.
