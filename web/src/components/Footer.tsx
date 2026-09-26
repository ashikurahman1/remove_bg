"use client";

import React from "react";
import { Star, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface text-muted-foreground transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-12">
        {/* Top: Trust & Ratings Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-10 border-b border-border text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-sm font-semibold text-foreground">
              Loved by photographers, e-commerce sellers, and creators
            </h4>
            <p className="text-xs text-muted-foreground">
              Processing thousands of images daily with zero server cost and 100% privacy.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-muted/50 border border-border px-3.5 py-2 rounded-lg">
            <div className="flex items-center gap-0.5 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-amber-500 stroke-amber-500"
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-foreground">4.9 / 5</span>
            <span className="text-[11px] text-muted-foreground">
              (50k+ Reviews)
            </span>
          </div>
        </div>

        {/* Ecosystem Sister Products Banner */}
        <div className="py-10 border-b border-border space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Our Sister Products & Free Tools
            </span>
            <span className="text-xs text-muted-foreground hidden sm:inline">
              Built with precision & speed
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href="https://www.streamdrop.top/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-zinc-400/60 bg-background/50 hover:bg-muted/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-md border border-border bg-surface p-1 shrink-0 flex items-center justify-center">
                <img
                  src="/ecosystem/streamdrop.png"
                  alt="StreamDrop"
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-foreground group-hover:text-blue-600 transition-colors truncate">
                    StreamDrop
                  </span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-blue-600 shrink-0" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  Fast video downloader for FB & YT
                </p>
              </div>
            </a>

            <a
              href="https://nongorplay.live/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-zinc-400/60 bg-background/50 hover:bg-muted/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-md border border-border bg-surface p-1 shrink-0 flex items-center justify-center">
                <img
                  src="/ecosystem/nongorplay.png"
                  alt="NongorPlay"
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-foreground group-hover:text-blue-600 transition-colors truncate">
                    NongorPlay
                  </span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-blue-600 shrink-0" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  10K+ movies & live TV streams
                </p>
              </div>
            </a>

            <a
              href="https://usebrando.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-zinc-400/60 bg-background/50 hover:bg-muted/40 transition-colors group"
            >
              <div className="w-10 h-10 rounded-md border border-border bg-surface p-1 shrink-0 flex items-center justify-center">
                <img
                  src="/ecosystem/brando.png"
                  alt="Brando"
                  className="w-full h-full object-contain rounded"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-foreground group-hover:text-blue-600 transition-colors truncate">
                    Brando
                  </span>
                  <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-blue-600 shrink-0" />
                </div>
                <p className="text-[11px] text-muted-foreground truncate">
                  Instant free e-commerce store
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Middle: 5 Columns (remove.bg layout) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 py-12">
          {/* Col 1: How to use */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              How to use
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  For Individuals
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  For Photographers
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  For E-Commerce
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  For Developers
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  For Media
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Products & Tools */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Products
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  Remove Background
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  White Background Tool
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  Portrait Bokeh Blur
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  Drop Shadow Generator
                </a>
              </li>
              <li>
                <a href="#hero" className="hover:text-foreground transition-colors">
                  Photoshop Alternative
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#showcase" className="hover:text-foreground transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-foreground transition-colors">
                  Why RemovBGG
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-foreground transition-colors">
                  Pricing & Free Tier
                </a>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Careers
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Contact Support
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Resources */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Resources
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Help Center
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Developer REST API
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Online Image Editor
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Product Photography Guide
                </span>
              </li>
            </ul>
          </div>

          {/* Col 5: Legal & Privacy */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">
              Legal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Terms of Service
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  Privacy Policy
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  GDPR & Cookie Policy
                </span>
              </li>
              <li>
                <span className="cursor-pointer hover:text-foreground transition-colors">
                  100% In-Browser Privacy
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Dark Bottom Bar (remove.bg signature style) */}
      <div className="w-full bg-[#1e293b] text-zinc-300 py-6 text-xs border-t border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo & Copyright */}
          <div className="flex items-center gap-3">
            <img
              src="/icon.jpg"
              alt="RemovBGG Logo"
              className="w-6 h-6 rounded object-cover"
            />
            <span
              className="font-black tracking-tight text-sm"
              style={{ background: "linear-gradient(135deg, #a78bfa, #60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              RemovBGG
            </span>
            <span className="text-zinc-500">|</span>
            <span className="text-zinc-400 text-[11px]">
              &copy; {new Date().getFullYear()} RemovBGG. All rights reserved.
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-zinc-400 text-xs">
            <span className="hover:text-white cursor-pointer transition-colors">
              Twitter
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Facebook
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              Instagram
            </span>
            <span className="hover:text-white cursor-pointer transition-colors">
              LinkedIn
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
