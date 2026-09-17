export interface ProgressCallback {
  (percentage: number, label: string): void;
}

/**
 * Removes background directly inside the browser.
 * Progress is monotonic (never jumps backward or resets to 0%).
 */
export async function removeBackgroundClient(
  imageSource: Blob | File | string,
  onProgress?: ProgressCallback
): Promise<Blob> {
  const { removeBackground } = await import("@imgly/background-removal");

  let highestProgress = 10;
  if (onProgress) onProgress(10, "Removing background...");

  return await removeBackground(imageSource, {
    progress: (key: string, current: number, total: number) => {
      if (!onProgress) return;

      let pct = 0;
      if (total > 0) {
        const stepRatio = current / total;
        // Weighted mapping: fetching models (10% - 65%), computing inference (65% - 95%)
        if (key.includes("fetch")) {
          pct = Math.round(10 + stepRatio * 55);
        } else if (key.includes("compute")) {
          pct = Math.round(65 + stepRatio * 30);
        } else {
          pct = Math.round(stepRatio * 90);
        }
      }

      // Guarantee monotonic progress: never decrease or reset to 0
      if (pct > highestProgress && pct <= 98) {
        highestProgress = pct;
      }

      onProgress(highestProgress, "Removing background...");
    },
    output: {
      format: "image/png",
      quality: 1.0,
    },
  });
}
