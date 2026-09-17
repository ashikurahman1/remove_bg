"use client";

import React from "react";
import { Eye, Sparkles, Download, Activity, Globe } from "lucide-react";

export interface GlobalStats {
  totalVisits: number;
  totalRemoved: number;
  totalDownloads: number;
}

interface GlobalStatsBarProps {
  stats: GlobalStats;
}

function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + "M+";
  }
  if (num >= 1_000) {
    return num.toLocaleString();
  }
  return num.toString();
}

export function GlobalStatsBar({ stats }: GlobalStatsBarProps) {
  return (
    <section className="w-full py-10 px-4 sm:px-6 bg-surface/50 border-y border-border">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header with Live Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-center sm:text-left">
          <div className="space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              {/* <Globe className="w-4 h-4 text-blue-600 stroke-[2.2]" /> */}
              <h3 className="text-base sm:text-lg font-bold text-foreground tracking-tight">
                Global Platform Activity
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Total cutouts, visits, and downloads across all creators worldwide.
            </p>
          </div>


        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Metric 1: Visits */}
          <div className="p-5 rounded-xl border border-border bg-surface hover:border-blue-500/40 transition-all shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center shrink-0">
              <Eye className="w-6 h-6 stroke-[2]" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight font-mono">
                {formatNumber(stats.totalVisits)}
              </div>
              <div className="text-xs font-semibold text-foreground/80">
                Total Page Visits
              </div>
              <div className="text-[11px] text-muted-foreground">
                From creators & designers
              </div>
            </div>
          </div>

          {/* Metric 2: Images Processed */}
          <div className="p-5 rounded-xl border border-border bg-surface hover:border-blue-500/40 transition-all shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 stroke-[2]" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight font-mono">
                {formatNumber(stats.totalRemoved)}
              </div>
              <div className="text-xs font-semibold text-foreground/80">
                Images Processed
              </div>
              <div className="text-[11px] text-muted-foreground">
                High-precision AI cutouts
              </div>
            </div>
          </div>

          {/* Metric 3: HD Downloads */}
          <div className="p-5 rounded-xl border border-border bg-surface hover:border-blue-500/40 transition-all shadow-xs flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center shrink-0">
              <Download className="w-6 h-6 stroke-[2]" />
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight font-mono">
                {formatNumber(stats.totalDownloads)}
              </div>
              <div className="text-xs font-semibold text-foreground/80">
                HD Downloads
              </div>
              <div className="text-[11px] text-muted-foreground">
                Free full-resolution PNGs
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
