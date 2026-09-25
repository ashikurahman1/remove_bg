"use client";

import React, { useState, useRef, useEffect } from "react";
import { Upload, Image as ImageIcon } from "lucide-react";
import { preloadEngine } from "@/lib/engine";

interface DropzoneProps {
  onImageSelected: (file: File | Blob) => void;
  disabled?: boolean;
}

// 4 high-quality remove.bg-style sample images
export const SAMPLE_IMAGES = [
  {
    name: "Person",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Product",
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Animal",
    url: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=120&q=80",
  },
  {
    name: "Car",
    url: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    thumb: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=120&q=80",
  },
];

export function Dropzone({ onImageSelected, disabled = false }: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Global Ctrl+V paste listener
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (disabled) return;
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf("image") !== -1) {
          const file = items[i].getAsFile();
          if (file) {
            onImageSelected(file);
            break;
          }
        }
      }
    };

    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, [onImageSelected, disabled]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith("image/")) {
        onImageSelected(file);
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageSelected(e.target.files[0]);
    }
  };

  const loadSample = async (sampleUrl: string) => {
    if (disabled) return;
    try {
      const res = await fetch(sampleUrl);
      const blob = await res.blob();
      onImageSelected(blob);
    } catch (err) {
      console.error("Failed to load sample image:", err);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* remove.bg style Card */}
      <div
        onMouseEnter={() => preloadEngine()}
        onDragEnter={() => preloadEngine()}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border rounded-lg p-6 sm:p-8 text-center transition-all bg-surface ${
          isDragging
            ? "border-blue-600 bg-blue-50/10 ring-2 ring-blue-600/20"
            : "border-border shadow-xs"
        } ${disabled ? "opacity-50 pointer-events-none" : ""}`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={handleFileChange}
          disabled={disabled}
        />

        <div className="flex flex-col items-center justify-center space-y-3.5">
          {/* Primary Action Button (remove.bg style) */}
          <button
            type="button"
            onClick={() => !disabled && fileInputRef.current?.click()}
            className="h-12 px-8 rounded-lg bg-blue-600 text-white font-semibold text-base flex items-center justify-center gap-2.5 hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-blue-600/30"
          >
            <Upload className="w-5 h-5 stroke-[2.2]" />
            <span>Upload Image</span>
          </button>

          <p className="text-sm text-muted-foreground">
            or drop a file, paste image or <kbd className="px-2 py-0.5 rounded border border-border bg-muted text-xs font-mono">Ctrl+V</kbd>
          </p>
        </div>

        {/* Samples Section */}
        <div className="mt-7 pt-5 border-t border-border">
          <p className="text-sm text-muted-foreground mb-3 font-medium">
            No image? Try one of these:
          </p>

          <div className="flex items-center justify-center gap-3">
            {SAMPLE_IMAGES.map((s) => (
              <button
                key={s.name}
                type="button"
                onClick={() => loadSample(s.url)}
                disabled={disabled}
                className="group relative w-13 h-13 rounded-lg overflow-hidden border border-border hover:border-blue-600 focus:ring-2 focus:ring-blue-600/30 transition-all shadow-xs"
                title={`Try ${s.name}`}
              >
                <img
                  src={s.thumb}
                  alt={s.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[10px] text-white py-0.5 text-center font-medium truncate">
                  {s.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 text-xs text-muted-foreground/80">
          Supports PNG, JPG, WEBP • Max 25 MB
        </div>
      </div>
    </div>
  );
}
