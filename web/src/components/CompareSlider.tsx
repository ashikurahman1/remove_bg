"use client";

import React, { useState, useEffect } from "react";
import { SlidersHorizontal, Image as ImageIcon, Sparkles } from "lucide-react";

interface CompareSliderProps {
  originalUrl: string;
  cutoutUrl: string;
  backgroundColor?: string;
  blurAmount?: number;
  hasShadow?: boolean;
  aspectRatio?: number | null;
}

export type ViewMode = "slider" | "cutout" | "original";

export function CompareSlider({
  originalUrl,
  cutoutUrl,
  backgroundColor = "transparent",
  blurAmount = 0,
  hasShadow = false,
  aspectRatio: propAspectRatio,
}: CompareSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [viewMode, setViewMode] = useState<ViewMode>("slider");
  const [aspectRatio, setAspectRatio] = useState<number | null>(propAspectRatio || null);

  useEffect(() => {
    if (propAspectRatio) {
      setAspectRatio(propAspectRatio);
      return;
    }
    if (!originalUrl) return;
    const img = new Image();
    img.src = originalUrl;
    img.onload = () => {
      if (img.naturalWidth && img.naturalHeight) {
        setAspectRatio(img.naturalWidth / img.naturalHeight);
      }
    };
  }, [originalUrl, propAspectRatio]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  const cutoutShadowStyle = hasShadow
    ? { filter: "drop-shadow(0 14px 24px rgba(0,0,0,0.28))" }
    : undefined;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-3">
      {/* View Mode Switcher */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1 bg-surface border border-border p-1 rounded-md">
          <button
            type="button"
            onClick={() => setViewMode("slider")}
            className={`px-3 py-1 text-xs font-medium rounded transition-colors flex items-center gap-1.5 ${
              viewMode === "slider"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Compare Slider</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("cutout")}
            className={`px-3 py-1 text-xs font-medium rounded transition-colors flex items-center gap-1.5 ${
              viewMode === "cutout"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Removed Background</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("original")}
            className={`px-3 py-1 text-xs font-medium rounded transition-colors flex items-center gap-1.5 ${
              viewMode === "original"
                ? "bg-foreground text-background shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Original</span>
          </button>
        </div>

        <span className="text-xs text-muted-foreground font-normal hidden sm:inline">
          {viewMode === "slider" && "Drag slider to compare"}
          {viewMode === "cutout" && "Clean subject cutout"}
          {viewMode === "original" && "Original photo"}
        </span>
      </div>

      {/* Main Preview Container — Dynamically adapts to image aspect ratio with zero empty letterbox space */}
      <div
        className={`relative mx-auto rounded-lg border border-border overflow-hidden select-none transition-all duration-200 bg-muted ${
          viewMode === "slider" ? "cursor-ew-resize" : "cursor-default"
        }`}
        style={{
          aspectRatio: aspectRatio ? `${aspectRatio}` : "4/3",
          maxWidth: aspectRatio ? `min(100%, calc(55vh * ${aspectRatio}))` : "100%",
          maxHeight: "55vh",
        }}
      >
        {/* Mode 1: Cutout Only */}
        {viewMode === "cutout" && (
          <div
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{
              backgroundColor: backgroundColor === "transparent" ? undefined : backgroundColor,
            }}
          >
            {blurAmount > 0 ? (
              <img
                src={originalUrl}
                alt="Blurred background"
                className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none"
                style={{ filter: `blur(${blurAmount}px)` }}
              />
            ) : backgroundColor === "transparent" ? (
              <div className="absolute inset-0 alpha-grid" />
            ) : null}

            <img
              src={cutoutUrl}
              alt="Removed background"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={cutoutShadowStyle}
            />
          </div>
        )}

        {/* Mode 2: Original Only */}
        {viewMode === "original" && (
          <div className="absolute inset-0 w-full h-full">
            <img
              src={originalUrl}
              alt="Original photo"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          </div>
        )}

        {/* Mode 3: Interactive Split Slider (Perfect pixel-to-pixel overlay via clip-path) */}
        {viewMode === "slider" && (
          <>
            {/* 1. Base Layer: Processed Cutout with user-chosen background */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden"
              style={{
                backgroundColor:
                  backgroundColor === "transparent" ? undefined : backgroundColor,
              }}
            >
              {blurAmount > 0 ? (
                <img
                  src={originalUrl}
                  alt="Blurred background"
                  className="absolute inset-0 w-full h-full object-cover scale-105 pointer-events-none"
                  style={{ filter: `blur(${blurAmount}px)` }}
                />
              ) : backgroundColor === "transparent" ? (
                <div className="absolute inset-0 alpha-grid" />
              ) : null}

              <img
                src={cutoutUrl}
                alt="Cutout result"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                style={cutoutShadowStyle}
              />
              <span className="absolute bottom-3 right-3 text-[11px] font-medium tracking-wide uppercase px-2 py-0.5 rounded bg-surface/90 border border-border text-foreground backdrop-blur-sm z-10 pointer-events-none shadow-xs">
                Removed
              </span>
            </div>

            {/* 2. Top Layer: Original (IDENTICAL position & scale, cleanly clipped by slider position) */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              <img
                src={originalUrl}
                alt="Original"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <span className="absolute bottom-3 left-3 text-[11px] font-medium tracking-wide uppercase px-2 py-0.5 rounded bg-surface/90 border border-border text-foreground backdrop-blur-sm z-10 pointer-events-none shadow-xs">
                Original
              </span>
            </div>

            {/* 3. High-Contrast Divider Line & Draggable Handle */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_6px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white text-zinc-900 border border-zinc-200 shadow-md flex items-center justify-center pointer-events-none">
                <div className="flex gap-1">
                  <div className="w-[1.5px] h-3 bg-zinc-600" />
                  <div className="w-[1.5px] h-3 bg-zinc-600" />
                </div>
              </div>
            </div>

            {/* 4. Full-Area Range Input for smooth dragging & touch gestures */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0 p-0"
              aria-label="Compare original and cutout"
            />
          </>
        )}
      </div>
    </div>
  );
}
