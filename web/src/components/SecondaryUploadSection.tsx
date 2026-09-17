"use client";

import React from "react";
import { Dropzone } from "./Dropzone";
import { Sparkles } from "lucide-react";

interface SecondaryUploadSectionProps {
  onImageSelected: (file: File | Blob) => void;
}

export function SecondaryUploadSection({
  onImageSelected,
}: SecondaryUploadSectionProps) {
  return (
    <section className="w-full py-16 sm:py-24 border-t border-border bg-surface transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-8">
        <div className="space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-blue-600 text-sm font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Instant & Free</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Remove image background
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-md mx-auto">
            100% automatically and in 5 seconds with one click.
          </p>
        </div>

        {/* Centered Dropzone Container (matching remove.bg's bottom CTA) */}
        <div className="max-w-md mx-auto">
          <Dropzone onImageSelected={onImageSelected} />
        </div>
      </div>
    </section>
  );
}
