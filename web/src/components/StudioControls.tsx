"use client";

import React, { useRef } from "react";
import { Download, Upload, Palette, Check, Wand2, SunMedium } from "lucide-react";

interface StudioControlsProps {
  selectedBg: string;
  onBgChange: (color: string) => void;
  blurAmount: number;
  onBlurChange: (amount: number) => void;
  hasShadow: boolean;
  onShadowToggle: () => void;
  onDownload: () => void;
  onReset: () => void;
  isExporting?: boolean;
}

const COLOR_PRESETS = [
  { label: "Transparent", value: "transparent", isGrid: true },
  { label: "White (E-commerce)", value: "#ffffff" },
  { label: "Studio Gray", value: "#f4f4f5" },
  { label: "Deep Slate", value: "#18181b" },
  { label: "Soft Blue", value: "#eff6ff" },
  { label: "Warm Sand", value: "#fef3c7" },
];

export function StudioControls({
  selectedBg,
  onBgChange,
  blurAmount,
  onBlurChange,
  hasShadow,
  onShadowToggle,
  onDownload,
  onReset,
  isExporting = false,
}: StudioControlsProps) {
  const customColorInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-5 rounded-lg border border-border bg-surface shadow-xs space-y-4">
      {/* Row 1: Backdrop & Advanced Effects */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Background Presets */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-foreground">
              Backdrop:
            </span>
            <span className="text-[11px] text-muted-foreground">
              {blurAmount > 0
                ? "Portrait Bokeh (Blur)"
                : COLOR_PRESETS.find((p) => p.value === selectedBg)?.label || "Custom"}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {COLOR_PRESETS.map((p) => {
              const isSelected = selectedBg === p.value && blurAmount === 0;
              return (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => {
                    onBlurChange(0);
                    onBgChange(p.value);
                  }}
                  title={p.label}
                  className={`w-7 h-7 rounded-md border transition-all relative flex items-center justify-center ${
                    isSelected
                      ? "border-blue-600 ring-2 ring-blue-600/20 scale-105"
                      : "border-border hover:border-zinc-400"
                  }`}
                  style={{
                    backgroundColor: p.isGrid ? undefined : p.value,
                  }}
                >
                  {p.isGrid && (
                    <div className="absolute inset-0 alpha-grid rounded-md" />
                  )}
                  {isSelected && (
                    <Check
                      className={`w-3.5 h-3.5 stroke-[2] z-10 ${
                        p.value === "#ffffff" ||
                        p.value === "#f4f4f5" ||
                        p.value === "#eff6ff" ||
                        p.value === "#fef3c7"
                          ? "text-zinc-900"
                          : "text-white"
                      }`}
                    />
                  )}
                </button>
              );
            })}

            {/* Custom Hex Color Picker — positioned directly over the swatch so native browser picker anchors right here */}
            <label
              title="Pick custom color"
              className={`w-7 h-7 rounded-md border border-border hover:border-zinc-400 bg-muted flex items-center justify-center transition-all relative cursor-pointer overflow-hidden ${
                blurAmount === 0 && !COLOR_PRESETS.some((p) => p.value === selectedBg)
                  ? "border-blue-600 ring-2 ring-blue-600/20 scale-105 shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{
                backgroundColor:
                  blurAmount === 0 && !COLOR_PRESETS.some((p) => p.value === selectedBg)
                    ? selectedBg
                    : undefined,
              }}
            >
              <Palette
                className={`w-3.5 h-3.5 stroke-[1.5] pointer-events-none transition-colors ${
                  blurAmount === 0 && !COLOR_PRESETS.some((p) => p.value === selectedBg)
                    ? "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
                    : "text-muted-foreground"
                }`}
              />
              <input
                ref={customColorInputRef}
                type="color"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer p-0 m-0 border-0"
                value={selectedBg.startsWith("#") ? selectedBg : "#ffffff"}
                onChange={(e) => {
                  onBlurChange(0);
                  onBgChange(e.target.value);
                }}
              />
            </label>
          </div>
        </div>

        {/* Studio Effects: Blur Bokeh & Studio Shadow */}
        <div className="flex items-center gap-2 pt-1 sm:pt-0">
          {/* Bokeh / Blur Effect Button */}
          <button
            type="button"
            onClick={() => onBlurChange(blurAmount > 0 ? 0 : 12)}
            className={`h-8 px-2.5 rounded-md border text-xs font-medium flex items-center gap-1.5 transition-colors ${
              blurAmount > 0
                ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600"
                : "border-border bg-surface text-muted-foreground hover:text-foreground"
            }`}
            title="Blur original background (Portrait Bokeh)"
          >
            <SunMedium className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Blur Backdrop</span>
          </button>

          {/* Drop Shadow Button */}
          <button
            type="button"
            onClick={onShadowToggle}
            className={`h-8 px-2.5 rounded-md border text-xs font-medium flex items-center gap-1.5 transition-colors ${
              hasShadow
                ? "border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-600"
                : "border-border bg-surface text-muted-foreground hover:text-foreground"
            }`}
            title="Add realistic ambient shadow for e-commerce products"
          >
            <Wand2 className="w-3.5 h-3.5 stroke-[1.5]" />
            <span>Studio Shadow</span>
          </button>
        </div>
      </div>

      {/* Row 2: Actions & Full-Resolution Download */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-border">
        <button
          type="button"
          onClick={onReset}
          className="w-full sm:w-auto h-9 px-3.5 rounded-md border border-border hover:bg-muted text-foreground text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
        >
          <Upload className="w-3.5 h-3.5 stroke-[1.5]" />
          <span>Upload Another Image</span>
        </button>

        <button
          type="button"
          onClick={onDownload}
          disabled={isExporting}
          className="w-full sm:w-auto h-9 px-5 rounded-md bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 text-xs font-medium flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50"
        >
          <Download className="w-4 h-4 stroke-[1.75]" />
          <span>
            {isExporting ? "Exporting Full Resolution..." : "Download Free HD (Full Resolution)"}
          </span>
        </button>
      </div>
    </div>
  );
}
