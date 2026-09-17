# 🤖 Agent Instructions & UI/UX Standards (`AGENTS.md`)
> **Project:** RemoveBD (`remove.bd`)  
> **Brand Name:** RemoveBD (SEO Target: "removebd", "remove bd", "remove background")  
> **Core Tenet:** 100% automatic, high quality, clean remove.bg-style experience. Absolute utility, refined minimalism. Zero bloat, zero technical buzzwords.

---

## 💎 1. Design Commandments (The Anti-Clutter Standard)

Every AI agent, developer, and contributor working on this codebase must strictly obey these design laws. Any generated code violating these guidelines will be rejected.

### 1.1 Strictly Banned Copy & Technical Buzzwords (NEVER USE)
The following words and phrases are PERMANENTLY FORBIDDEN from all user-facing copy, headers, badges, footers, and tooltips:
* ❌ "Browser AI"
* ❌ "100% private • No server uploads"
* ❌ "SnapCut AI • Open architecture • Powered by WebGPU & WASM"
* ❌ "First run downloads the AI weights (~40MB)"
* ❌ Any nerd/technical jargon ("WASM", "WebGPU", "Weights", "Neural", "Synergy", "Next-Gen")
* ❌ The name "SnapCut AI" (Use strictly **RemoveBD** or **remove.bd**)

Use ONLY natural, clean, everyday human words:
* ✅ "Remove Image Background"
* ✅ "100% automatically and in 5 seconds with one click"
* ✅ "Upload Image"
* ✅ "or drop a file, paste image or URL"
* ✅ "Removing background..."
* ✅ "Download" / "Download HD"

### 1.2 Border Radius Discipline (Crisp, Not Bubbly)
* **Allowed Radii:**
  * Small elements (inputs, tooltips, tags, buttons): `rounded-md` (6px) or `rounded` (4px).
  * Medium containers (cards, modals, dropdown menus): `rounded-lg` (8px).
  * Large preview frames (canvas viewport, comparison stage): `rounded-xl` (12px max).
* **Strictly Prohibited:**
  * ❌ `rounded-2xl`, `rounded-3xl`, `rounded-full` on cards, panels, or large sections.
  * ❌ Pill-shaped buttons for primary actions.

### 1.3 Typographic Hierarchy & Weight (Restrained, Not Shouting)
* **Font Family:** Clean, neutral sans-serif (Inter, Geist Sans, or system-ui).
* **Font Weights:**
  * Body copy, descriptions, helper text: `font-normal` (400).
  * Labels, metadata, interactive states, table headers: `font-medium` (500).
  * Main headlines and prominent section headers: `font-semibold` (600).
* **Strictly Prohibited:**
  * ❌ `font-bold` (700), `font-extrabold` (800), and `font-black` (900) across standard UI.
  * ❌ All-caps tracking on standard buttons (e.g., avoid `UPLOAD NOW`, use `Upload image`).

### 1.4 Iconography (Functional Utility, Not Icon Soup)
* **Rule of Necessity:** An icon must only exist if it conveys critical spatial or functional meaning (e.g., `Download`, `ZoomIn`, `Undo`, `Sliders`, `Sun`, `Moon`).
* **Strictly Prohibited:**
  * ❌ Placing decorative icons before every heading, bullet point, or tab.
  * ❌ Emojis inside production UI components (no `🚀`, `✨`, `🔥`, `⚡` in buttons or cards).
  * ❌ Inconsistent stroke widths (standardize strictly on 1.5px or 1.75px Lucide icons).

---

## 🎨 2. Visual Palette & Theming

### 2.1 Color Tokens
Adopt a calm, high-contrast, distraction-free neutral slate:
* **Background Canvas:** Neutral 50 (`#FAFAFA`) in light mode; Zinc 950 (`#09090B`) in dark mode.
* **Surface Cards:** White (`#FFFFFF`) with subtle 1px border (`#E4E4E7`); Zinc 900 (`#18181B`) with 1px border (`#27272A`).
* **Text Primary:** Zinc 900 (`#18181B`) in light; Zinc 50 (`#FAFAFA`) in dark.
* **Text Muted:** Zinc 500 (`#71717A`).
* **Accent / Primary Action:** Deep Charcoal / Obsidian (`#18181B` / `#000000`) in light; Crisp White (`#FFFFFF`) in dark. Subtle blue / indigo only for active selection rings (`focus:ring-zinc-400`).

### 2.2 Shadows & Depth
* Rely on crisp **1px borders** rather than diffuse floating drop-shadows.
* Maximum shadow permitted: `shadow-sm` or `shadow-subtle` (`0 1px 2px 0 rgb(0 0 0 / 0.05)`).
* Avoid colorful glow effects, neon halos, or heavy glassmorphic blurs.

---

## ⚙️ 3. Frontend Architecture Standards

### 3.1 Framework & Stack Requirements
* **Framework:** Next.js 16+ with Turbopack (`--turbo`).
* **Routing:** App Router (`src/app/`).
* **Components:** Server Components by default; add `'use client'` only where Canvas, Drag events, or WebGPU state is managed.
* **State Management:** Local React state + lightweight URL query params. No unnecessary heavy state libraries.

### 3.2 In-Browser WebGPU Engine Discipline
* Free client-side processing must initialize gracefully in Web Workers to prevent main-thread UI freezing.
* Provide a clean, subtle progress percentage indicator without intrusive fullscreen blocking modals.
* Canvas rendering must maintain pixel-perfect 1:1 aspect ratio with device pixel ratio (DPR) awareness.

---

## 🛡️ 4. Code Quality & Agent Checklist

Before completing any task or generating components, verify:
- [ ] Are corner radii restrained to 6px–8px (`rounded-md`, `rounded-lg`)?
- [ ] Is typography clean and light (no `font-bold` or `font-black`)?
- [ ] Are all robotic marketing buzzwords removed?
- [ ] Are icons used strictly where functional, with zero decorative clutter?
- [ ] Is layout responsive across mobile (390px), tablet (768px), and desktop (1280px+)?
- [ ] Does the UI feel fast, quiet, professional, and confident?
