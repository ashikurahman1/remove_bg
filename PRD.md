# 📋 Product Requirements Document (PRD) — SnapCut AI
**Document Version:** 1.0.0  
**Status:** Approved for Implementation  
**Owner:** Engineering & Design Core  

---

## 1. Product Overview

### 1.1 Problem Statement
Background removal tools on the web are divided into two frustrating extremes:
1. **Commercial Giants (e.g., remove.bg):** Charge high fees ($0.20–$0.90 per image) and lock full-resolution cutouts behind strict paywalls.
2. **Ad-Riddled Free Sites:** Cluttered with deceptive ads, slow processing times, low resolution caps, and poor edge detection around fine details like hair or jewelry.

### 1.2 Solution
SnapCut AI is a high-utility, minimalist background removal studio that:
* Executes high-quality cutouts directly in the user's browser using **WebGPU/WASM** (100% free, unlimited, zero cloud storage footprint).
* Provides a professional **FastAPI backend powered by BiRefNet & BRIA RMBG-1.4** for 4K exports and automated developer APIs.
* Embraces a calm, quiet, distraction-free aesthetic (no visual noise, no aggressive upsells, no robotic marketing jargon).

---

## 2. Target User Personas

| Persona | Primary Goal | Critical Need |
| :--- | :--- | :--- |
| **E-Commerce Merchant** | Remove cluttered backgrounds from 50+ product photos | Pure white (`#FFFFFF`) background, batch processing, zero cost. |
| **Digital Designer** | Extract portrait cutouts for thumbnails, banners, posters | Clean hair strand separation, transparent PNG, before/after check. |
| **Software Developer** | Automate product catalog photo processing | Fast, reliable REST API compatible with remove.bg request syntax. |

---

## 3. Functional Requirements

### 3.1 Upload & Ingestion
* **FR-1.1:** Drag-and-drop zone supporting `image/png`, `image/jpeg`, and `image/webp`.
* **FR-1.2:** Direct clipboard paste support (`Ctrl+V` / `Cmd+V`).
* **FR-1.3:** Client-side file validation (max 25MB, dimension warning if > 4096px).
* **FR-1.4:** Instant low-res thumbnail generation for immediate visual feedback.

### 3.2 In-Browser Inference Engine (Free Tier)
* **FR-2.1:** Uses `@imgly/background-removal` or ONNX Web (`ort-web`) running inside a Web Worker.
* **FR-2.2:** Automatically detects hardware capability (WebGPU preferred; falls back to WASM if WebGPU is unavailable).
* **FR-2.3:** Sub-2-second processing time on standard laptop/desktop hardware.
* **FR-2.4:** 100% private: Image never leaves user's RAM.

### 3.3 Interactive Comparison Stage
* **FR-3.1:** Smooth Before/After split slider with customizable split line position.
* **FR-3.2:** Zoom and pan controls (mouse wheel zoom, spacebar pan).
* **FR-3.3:** Checkerboard pattern underneath transparent areas for clear alpha visibility.

### 3.4 Studio Background Customization
* **FR-4.1 Transparent Mode:** Raw cutout export with intact alpha channel.
* **FR-4.2 Solid Colors:** One-click presets (Pure White `#FFFFFF`, Neutral Gray `#F4F4F5`, Passport Blue `#004080`, Charcoal `#18181B`) plus custom hex color input.
* **FR-4.3 Subtle Gradients:** Curated selection of 6 minimal studio gradients.
* **FR-4.4 Background Blur:** Adjustable bokeh slider (0px to 25px blur radius) using the original background.
* **FR-4.5 Custom Image:** Ability to upload a second image to serve as the new background.

### 3.5 Manual Edge Refinement (Touch-up Brush)
* **FR-5.1 Erase Brush:** Masks out leftover artifacts.
* **FR-5.2 Restore Brush:** Unmasks original pixels if fine details were mistakenly removed.
* **FR-5.3 Brush Controls:** Size slider (5px to 100px), softness slider, and undo/redo history (up to 20 steps).

### 3.6 Export & Download
* **FR-6.1:** 1-click Download in PNG (lossless with alpha) or WebP format.
* **FR-6.2:** Maintains original image dimensions by default.

### 3.7 Developer REST API (Cloud Engine)
* **FR-7.1:** Endpoint `POST /v1/remove-bg`.
* **FR-7.2:** Accepts binary payload (`image_file`) or JSON with image URL.
* **FR-7.3:** Returns raw PNG stream or base64 JSON payload.
* **FR-7.4:** Header-based API key authentication (`X-API-Key`).

---

## 4. Non-Functional Requirements

### 4.1 Performance & Latency
* Initial page load under 1.2 seconds on 4G connections.
* Zero Layout Shift (CLS < 0.05).
* Client-side Web Worker execution must maintain 60fps main-thread responsiveness.

### 4.2 Accessibility & Usability
* Full keyboard navigation support (Tabs, Escape to close modals, Arrow keys for sliders).
* High-contrast ratio (WCAG AA compliant) across light and dark modes.

### 4.3 Privacy & Security
* For client-side tier: No telemetry, no image storage, zero remote transmission.
* For cloud API tier: Images processed in memory only; automatically purged from RAM post-inference.

---

## 5. UI/UX Specifications (Adhering to AGENTS.md)

* **Layout:** Centered, focused canvas stage with floating or docked toolbars.
* **Typography:** Clean sans-serif, restrained weights (`font-normal` 400 for text, `font-medium` 500 for labels, `font-semibold` 600 for titles). No `font-black` or heavy shouting headers.
* **Geometry:** Crisp `rounded-md` (6px) buttons, `rounded-lg` (8px) panels. Strict prohibition of toy-like pill shapes (`rounded-full`) or oversized bubbles (`rounded-3xl`).
* **Microcopy:** Natural, concise English. No promotional AI clichés or robotic buzzwords.
* **Icons:** Minimal, functional Lucide icons at 1.5px stroke width. No decorative icon clutter.
