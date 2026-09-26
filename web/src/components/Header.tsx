"use client";

import React from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Upload } from "lucide-react";

interface HeaderProps {
  onUploadClick?: () => void;
}

export function Header({ onUploadClick }: HeaderProps) {
  return (
    <header className="w-full border-b border-border bg-surface/90 backdrop-blur-md sticky top-0 z-40 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-2 group">
          <img
            src="/icon.jpg"
            alt="RemovBGG Logo"
            className="w-8 h-8 rounded-lg object-cover shadow-sm transition-opacity group-hover:opacity-90"
          />
          <span
            className="text-xl font-black tracking-tight"
            style={{ background: "linear-gradient(135deg, #7C3AED, #2563EB)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            RemovBGG
          </span>
        </a>

        {/* Navigation Links (remove.bg style) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          <a
            href="#hero"
            className="text-foreground hover:text-blue-600 transition-colors"
          >
            Remove Background
          </a>
          <a
            href="#showcase"
            className="hover:text-foreground transition-colors"
          >
            Showcase
          </a>
          <a
            href="#features"
            className="hover:text-foreground transition-colors"
          >
            Features
          </a>
          <a
            href="#ecosystem"
            className="hover:text-foreground transition-colors flex items-center gap-1.5"
          >
            <span>More Tools</span>
            <span className="text-[10px] font-semibold text-blue-600 bg-blue-500/10 px-1.5 py-0.2 rounded">
              New
            </span>
          </a>
          <a
            href="#solutions"
            className="hover:text-foreground transition-colors"
          >
            For Business
          </a>
          <a
            href="#pricing"
            className="hover:text-foreground transition-colors"
          >
            Pricing
          </a>
        </nav>

        {/* Right Actions: Theme Toggle & Quick Upload */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {onUploadClick && (
            <button
              type="button"
              onClick={onUploadClick}
              className="hidden sm:inline-flex items-center gap-2 h-9 px-4 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-sm"
            >
              <Upload className="w-4 h-4 stroke-[2]" />
              <span>Upload Image</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
