# RemovBGG: AI Background Remover

Remove the background from any photo **right in your browser**. The image is never uploaded to a server: the AI model runs on your own device.

**Live demo:** https://remove-bg-nine-rho.vercel.app

---

## What it does

- **Upload three ways:** drag and drop, file picker, or paste with `Ctrl+V` (PNG, JPG, WEBP, up to 25 MB)
- **AI cutout in the browser:** uses the ISNet model (quantized, about 40 MB) through [`@imgly/background-removal`](https://github.com/imgly/background-removal-js)
- **Before / after slider** to check the edges
- **New background:** transparent, preset colors, any custom color, or a blurred version of the original photo
- **Soft drop shadow** toggle
- **Full-resolution PNG download:** the final image is composited on a `<canvas>` at the photo's original size
- **Recent history:** your last cutouts are kept in IndexedDB for 3 hours, so a page refresh does not lose them
- Light and dark theme

## How it works

```
image ──> Web Worker ──> ISNet model (WebGPU, falls back to WASM) ──> transparent cutout
                                                                          │
              your background / blur / shadow ──> <canvas> composite ──> PNG download
                                                                          │
                                                          IndexedDB (kept for 3 hours)
```

A few decisions I made:

| Problem | What I did |
| --- | --- |
| The model download makes the first cutout slow | Preload the model when the user hovers the drop zone (`preloadEngine()` in `src/lib/engine.ts`) |
| Heavy inference freezes the page | `proxyToWorker: true` runs the model in a Web Worker |
| The progress bar jumped backward between steps | Map "fetch" and "compute" steps to one bar that only moves forward |
| `localStorage` is limited to about 5 MB and cannot store images | Store the original and cutout as Blobs in IndexedDB (`src/lib/historyStorage.ts`) |
| WASM threads need cross-origin isolation | `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` headers in `next.config.mjs` |

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · `@imgly/background-removal` (ONNX, WebGPU/WASM) · Canvas API · IndexedDB

## Run it locally

```bash
git clone https://github.com/ashikurahman1/remove_bg.git
cd remove_bg/web
npm install
npm run dev
```

Open http://localhost:3000. The first cutout downloads the model once; after that it is cached by the browser.

## Project structure

```
web/src/
├── app/            # page, layout, /api/stats route
├── components/     # Dropzone, CompareSlider, StudioControls, RecentHistoryTray, ...
└── lib/
    ├── engine.ts         # model config, preload, background removal + progress
    ├── canvas.ts         # composite cutout + background, export PNG
    └── historyStorage.ts # IndexedDB history with 3-hour expiry
```

`PRD.md`, `MASTER_BLUEPRINT.md` and `IMPLEMENTATION_PLAN.md` are my planning documents. Some ideas in them (for example a server-side API for 4K exports) are **not built yet**.

## Known limitations and next steps

- [ ] The visit/download counter in `/api/stats` writes to a JSON file, which does not persist on Vercel. It should move to a small database (for example Upstash Redis or Postgres)
- [ ] Manual touch-up brush (erase / restore)
- [ ] Batch processing for many product photos
- [ ] Custom image as the new background
