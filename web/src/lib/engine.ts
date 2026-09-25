import type { Config } from "@imgly/background-removal";

export interface ProgressCallback {
  (percentage: number, label: string): void;
}

export const ENGINE_CONFIG: Config = {
  model: "isnet_quint8", // Quantized int8 model: ~40MB vs ~80MB, 2x faster download & CPU SIMD inference
  device: "gpu",         // Auto-uses WebGPU when available; gracefully falls back to multi-threaded WASM CPU
  proxyToWorker: true,   // Offload heavy inference to a Web Worker so the UI never stutters
  output: {
    format: "image/png",
    quality: 1.0,
  },
};

let preloadPromise: Promise<void> | null = null;

/**
 * Preload the AI engine and model weights during browser idle time or on dropzone hover.
 * Once preloaded, background removal starts immediately without network download lag.
 */
export async function preloadEngine(): Promise<void> {
  if (typeof window === "undefined") return;
  if (!preloadPromise) {
    preloadPromise = (async () => {
      try {
        const { preload } = await import("@imgly/background-removal");
        await preload(ENGINE_CONFIG);
      } catch (err) {
        console.warn("Background AI engine preload ignored:", err);
      }
    })();
  }
  return preloadPromise;
}

/**
 * Removes background directly inside the browser using client-side WASM / WebGPU.
 * Progress is monotonic (never jumps backward or resets to 0%).
 */
export async function removeBackgroundClient(
  imageSource: Blob | File | string,
  onProgress?: ProgressCallback
): Promise<Blob> {
  const { removeBackground } = await import("@imgly/background-removal");

  let highestProgress = 10;
  if (onProgress) onProgress(10, "Initializing AI model...");

  return await removeBackground(imageSource, {
    ...ENGINE_CONFIG,
    progress: (key: string, current: number, total: number) => {
      if (!onProgress) return;

      let pct = 0;
      let label = "Removing background...";
      if (total > 0) {
        const stepRatio = current / total;
        // Weighted mapping: fetching models (10% - 65%), computing inference (65% - 95%)
        if (key.includes("fetch")) {
          pct = Math.round(10 + stepRatio * 55);
          label = "Loading AI engine...";
        } else if (key.includes("compute")) {
          pct = Math.round(65 + stepRatio * 30);
          label = "Removing background with AI...";
        } else {
          pct = Math.round(stepRatio * 90);
          label = "Processing image...";
        }
      }

      // Guarantee monotonic progress: never decrease or reset to 0
      if (pct > highestProgress && pct <= 98) {
        highestProgress = pct;
      }

      onProgress(highestProgress, label);
    },
  });
}

