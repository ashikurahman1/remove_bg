"use client";

import React from "react";
import { History, Trash2, X, Clock } from "lucide-react";
import { HistoryItem } from "@/lib/historyStorage";

interface RecentHistoryTrayProps {
  items: HistoryItem[];
  activeId?: string | null;
  onSelect: (item: HistoryItem) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
  onClear: () => void;
}

function formatTimeAgo(timestamp: number): string {
  const diffSec = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSec < 60) return "Just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHour = Math.floor(diffMin / 60);
  return `${diffHour}h ago`;
}

export function RecentHistoryTray({
  items,
  activeId,
  onSelect,
  onDelete,
  onClear,
}: RecentHistoryTrayProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="w-full max-w-3xl mx-auto rounded-xl border border-border bg-surface p-3.5 space-y-3 shadow-xs">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-blue-600 stroke-[2]" />
          <span className="text-xs font-semibold text-foreground">
            Recent Cutouts
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            <Clock className="w-3 h-3" />
            <span>Saved for 3 hrs</span>
          </span>
        </div>

        <button
          type="button"
          onClick={onClear}
          className="text-[11px] text-muted-foreground hover:text-red-600 transition-colors flex items-center gap-1"
          title="Clear all recent cutouts"
        >
          <Trash2 className="w-3 h-3" />
          <span>Clear all</span>
        </button>
      </div>

      {/* Thumbnails Row */}
      <div className="flex items-center gap-3 overflow-x-auto pb-1.5 pt-0.5 scrollbar-thin">
        {items.map((item) => {
          const isActive = activeId === item.id;
          return (
            <div
              key={item.id}
              onClick={() => onSelect(item)}
              className={`group relative shrink-0 w-20 h-20 rounded-lg overflow-hidden border cursor-pointer transition-all ${
                isActive
                  ? "border-blue-600 ring-2 ring-blue-600/30 scale-102 shadow-sm"
                  : "border-border hover:border-zinc-400 hover:shadow-xs"
              }`}
              title="Click to restore this cutout"
            >
              {/* Alpha checkerboard background */}
              <div className="absolute inset-0 alpha-grid" />

              {/* Cutout Thumbnail */}
              {item.thumbnailUrl && (
                <img
                  src={item.thumbnailUrl}
                  alt="Recent cutout"
                  className="w-full h-full object-contain relative z-10 p-1 group-hover:scale-105 transition-transform"
                />
              )}

              {/* Time Badge */}
              <span className="absolute bottom-0 inset-x-0 bg-black/75 text-[9px] text-zinc-100 font-medium py-0.5 text-center truncate z-20">
                {formatTimeAgo(item.createdAt)}
              </span>

              {/* Delete Button (Hover) */}
              <button
                type="button"
                onClick={(e) => onDelete(item.id, e)}
                className="absolute top-1 right-1 w-4.5 h-4.5 rounded-full bg-black/60 hover:bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-30"
                title="Delete from history"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
