"use client";

import React from "react";
import {
  Paintbrush,
  Image as ImageIcon,
  Sliders,
  Sparkles,
  Download,
  RotateCcw,
  Undo2,
  Redo2,
  SlidersHorizontal,
} from "lucide-react";

interface StudioToolbarProps {
  activeTab: "cutout" | "background" | "effects" | null;
  onTabChange: (tab: "cutout" | "background" | "effects" | null) => void;
  onDownload: () => void;
  onReset: () => void;
  isProcessing?: boolean;
  isExporting?: boolean;
  isCompareSliderActive?: boolean;
  onToggleCompareSlider?: () => void;
}

export function StudioToolbar({
  activeTab,
  onTabChange,
  onDownload,
  onReset,
  isProcessing = false,
  isExporting = false,
  isCompareSliderActive = true,
  onToggleCompareSlider,
}: StudioToolbarProps) {
  return (
    <div className="w-full max-w-3xl mx-auto flex items-center justify-between p-2 rounded-xl border border-border bg-surface shadow-xs transition-all">
      {/* Left: Tool Tabs (Cutout, Background, Effects) */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={isProcessing}
          onClick={() => onTabChange(activeTab === "background" ? null : "background")}
          className={`h-8 px-3 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
            activeTab === "background"
              ? "bg-foreground text-background shadow-xs font-semibold"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50 disabled:opacity-50"
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Background</span>
        </button>

        <button
          type="button"
          disabled={isProcessing}
          onClick={() => onTabChange(activeTab === "effects" ? null : "effects")}
          className={`h-8 px-3 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
            activeTab === "effects"
              ? "bg-foreground text-background shadow-xs font-semibold"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50 disabled:opacity-50"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Effects (Blur & Shadow)</span>
        </button>

        {onToggleCompareSlider && (
          <button
            type="button"
            disabled={isProcessing}
            onClick={onToggleCompareSlider}
            className={`h-8 px-3 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors ${
              isCompareSliderActive
                ? "bg-muted text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50 disabled:opacity-50"
            }`}
            title="Toggle Split Comparison Slider"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Compare</span>
          </button>
        )}
      </div>

      {/* Right: Reset & Download CTA */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onReset}
          className="h-8 px-3 rounded-lg border border-border text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors flex items-center gap-1.5"
          title="Upload another image"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">New Image</span>
        </button>

        <button
          type="button"
          disabled={isProcessing || isExporting}
          onClick={onDownload}
          className="h-8 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white text-xs font-semibold transition-colors shadow-xs flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Download className="w-3.5 h-3.5 stroke-[2]" />
          <span>{isExporting ? "Exporting..." : "Download"}</span>
        </button>
      </div>
    </div>
  );
}
