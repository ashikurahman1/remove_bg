# 🛠️ Implementation Plan — SnapCut AI
**Target Stack:** Next.js 16+ [Turbo], TypeScript, Tailwind CSS, WebGPU/WASM, Python FastAPI  
**Guiding Principle:** Minimalist, high-performance, refined UI/UX as mandated by `AGENTS.md`.

---

## 🗺️ 1. Architecture Overview

```
SnapCut AI Workspace
├── web/                       [Next.js 16 App Router Frontend]
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx       [Home & Single Image Studio]
│   │   │   ├── batch/         [E-Commerce Batch Processing]
│   │   │   ├── api-docs/      [Minimalist Developer Documentation]
│   │   │   └── layout.tsx     [Global Layout, Theme Provider]
│   │   ├── components/
│   │   │   ├── Stage.tsx      [Canvas & Before/After Viewport]
│   │   │   ├── Dropzone.tsx   [Quiet Drag & Drop Area]
│   │   │   ├── Controls.tsx   [Solid Colors, Gradients, Blur Sliders]
│   │   │   ├── Compare.tsx    [Interactive Split Comparison Slider]
│   │   │   └── Toolbar.tsx    [Zoom, Undo, Download, Reset Buttons]
│   │   ├── lib/
│   │   │   ├── engine.ts      [WebGPU / WASM Background Removal Wrapper]
│   │   │   └── canvas.ts      [Compositing, Alpha Matting, Export Helpers]
│   │   └── styles/
│   │       └── globals.css    [Design Tokens: 6-8px radius, refined typography]
│   └── package.json
│
└── api-engine/                [Optional Cloud & High-Res Microservice]
    ├── src/
    │   ├── main.py            [FastAPI Entrypoint with CORS & telemetry]
    │   ├── routers/
    │   │   └── remove.py      [/v1/remove-bg Endpoint]
    │   └── models/
    │       └── rmbg.py        [BRIA RMBG-1.4 / BiRefNet ONNX Pipeline]
    └── requirements.txt
```

---

## 📅 2. Implementation Phases

### Phase 1: Core Web Engine & Minimal Studio (Current Focus)
* **Goal:** A fully functional, in-browser background removal tool with zero server cost, adhering strictly to the minimal design system.
1. **Project Scaffolding:**
   * Initialize Next.js 16 in `web/` with TypeScript, Tailwind CSS, Lucide Icons, and Turbopack.
   * Configure `globals.css` with clean zinc tokens, subtle borders, and subdued typography.
2. **In-Browser Inference Integration:**
   * Integrate `@imgly/background-removal` or ONNX Runtime Web.
   * Configure asset caching in browser service worker / indexedDB so model only downloads once.
3. **Studio Canvas & Viewport:**
   * Build `Stage.tsx` with smooth before/after comparison slider.
   * Implement pure white background toggle, custom color picker, and transparent PNG exporter.
4. **Design Verification:**
   * Verify adherence to `AGENTS.md`: no bubbly radiuses (6–8px only), no screaming bold fonts, natural human copy, minimal icons.

---

### Phase 2: Studio Features & Precision Refinement
* **Goal:** Professional studio controls for e-commerce and creative workflows.
1. **Manual Refinement Brush:**
   * Add Canvas-based Erase and Restore brush tool with adjustable size and feathering.
2. **Background Blur & Presets:**
   * Real-time CSS and Canvas-based background blur for portrait effect.
   * High-contrast product presets (Amazon white, eBay gray, studio warm gradient).
3. **Batch Mode:**
   * Multi-file processing queue in `web/src/app/batch/page.tsx` for e-commerce stores with zip download.

---

### Phase 3: Cloud Microservice & Developer REST API
* **Goal:** High-throughput backend for 4K resolution exports and third-party integrations.
1. **FastAPI Service:**
   * Implement `POST /v1/remove-bg` in `api-engine/`.
   * Load **BRIA RMBG-1.4** or **BiRefNet** using ONNX Runtime.
2. **Remove.bg API Compatibility:**
   * Match exact payload syntax and response headers of remove.bg so developers can switch without code changes.
3. **Docker Packaging:**
   * Create lightweight multi-stage Dockerfile for the Python engine.

---

## 🧪 3. Verification & Quality Assurance Plan

### Automated Checks
* **Type Safety:** `npm run type-check` (Zero TypeScript errors).
* **Build Validation:** `npm run build` with Turbopack.
* **Performance:** Lighthouse audit target score > 95 across Performance, Accessibility, and Best Practices.

### Visual & UX Review (Against AGENTS.md)
* Confirm all containers use `rounded-md` or `rounded-lg` (no `rounded-3xl` or pill buttons).
* Confirm font weights are `font-normal` (400) or `font-medium` (500), max `font-semibold` (600).
* Confirm microcopy is natural and free of robotic AI clichés ("Processing" instead of "Unleashing next-gen synergy").
* Verify 60fps interaction on the before/after slider.
