export interface ExportOptions {
  backgroundColor?: string;
  backdropImageUrl?: string;
  blurOriginalUrl?: string;
  blurAmount?: number; // in pixels (e.g. 10)
  hasShadow?: boolean;
  format?: "image/png" | "image/jpeg" | "image/webp";
  quality?: number;
}

/**
 * Composites transparent cutout over desired background (solid color, blurred backdrop, custom image, or raw alpha)
 * and exports at full, uncompressed natural resolution.
 */
export async function compositeAndExport(
  cutoutUrl: string,
  options: ExportOptions = {}
): Promise<Blob> {
  const {
    backgroundColor = "transparent",
    backdropImageUrl,
    blurOriginalUrl,
    blurAmount = 0,
    hasShadow = false,
    format = "image/png",
    quality = 1.0,
  } = options;

  return new Promise((resolve, reject) => {
    const cutoutImg = new Image();
    cutoutImg.crossOrigin = "anonymous";
    cutoutImg.src = cutoutUrl;

    cutoutImg.onload = async () => {
      const width = cutoutImg.naturalWidth;
      const height = cutoutImg.naturalHeight;

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");

      if (!ctx) {
        reject(new Error("Could not get canvas context"));
        return;
      }

      // 1. Draw Background
      if (blurOriginalUrl && blurAmount > 0) {
        // Draw blurred original background behind cutout
        try {
          const bgImg = await loadImage(blurOriginalUrl);
          ctx.save();
          ctx.filter = `blur(${blurAmount}px)`;
          ctx.drawImage(bgImg, -blurAmount * 2, -blurAmount * 2, width + blurAmount * 4, height + blurAmount * 4);
          ctx.restore();
        } catch (e) {
          console.warn("Could not draw blurred background:", e);
        }
      } else if (backdropImageUrl) {
        // Draw custom background image
        try {
          const bgImg = await loadImage(backdropImageUrl);
          ctx.drawImage(bgImg, 0, 0, width, height);
        } catch (e) {
          console.warn("Could not draw backdrop image:", e);
        }
      } else if (backgroundColor && backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, width, height);
      }

      // 2. Draw Soft Studio Drop Shadow if enabled
      if (hasShadow) {
        ctx.save();
        ctx.shadowColor = "rgba(0, 0, 0, 0.22)";
        ctx.shadowBlur = Math.round(width * 0.02);
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = Math.round(height * 0.015);
        ctx.drawImage(cutoutImg, 0, 0, width, height);
        ctx.restore();
      }

      // 3. Draw Cutout Subject
      ctx.drawImage(cutoutImg, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Failed to export canvas to blob"));
        },
        format,
        quality
      );
    };

    cutoutImg.onerror = (err) => reject(err);
  });
}

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
  });
}

/**
 * Triggers a browser download for a Blob
 */
export function triggerDownload(blob: Blob, filename = "RemovBGG-cutout.png") {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
