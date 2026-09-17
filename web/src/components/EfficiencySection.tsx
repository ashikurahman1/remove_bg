"use client";

import React from "react";
import { Check, ArrowRight, Sparkles } from "lucide-react";

// 9 Product cutouts for the 3x3 e-commerce showcase card (Sneakers, jackets, bags, accessories)
const PRODUCT_GRID_ITEMS = [
  {
    name: "Red Running Shoe",
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Yellow Hoodie",
    url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Classic Cap",
    url: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Cosmetic Bottle",
    url: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Designer Handbag",
    url: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Blue Sneakers",
    url: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Red High Heels",
    url: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Vintage Camera",
    url: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Modern Sunglasses",
    url: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=200&q=80",
  },
];

interface EfficiencySectionProps {
  onStartClick?: () => void;
}

export function EfficiencySection({ onStartClick }: EfficiencySectionProps) {
  return (
    <section className="w-full py-16 sm:py-24 border-t border-border bg-surface transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: 3x3 E-Commerce Product Cutouts Card (remove.bg iconic style) */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="p-4 sm:p-5 rounded-2xl border border-border bg-muted/40 shadow-sm space-y-3">
              <div className="flex items-center justify-between px-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  {/* <Sparkles className="w-3.5 h-3.5 text-blue-600" /> */}
                  E-Commerce Batch Cutouts
                </span>
                <span className="text-[11px] font-medium text-blue-600 bg-blue-500/10 px-2 py-0.5 rounded-full">
                  100% Pure White (#FFF)
                </span>
              </div>

              {/* 3x3 Grid of Product Thumbnails on Pure White */}
              <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-white shadow-inner border border-zinc-200/80">
                {PRODUCT_GRID_ITEMS.map((item, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-lg bg-zinc-50 border border-zinc-100 flex items-center justify-center p-2 overflow-hidden hover:scale-105 transition-transform"
                  >
                    <img
                      src={item.url}
                      alt={item.name}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground px-1 pt-1">
                <span>Compliant with Amazon, Daraz & Shopify</span>
                <span className="font-mono text-foreground font-medium">9 / 9 Ready</span>
              </div>
            </div>
          </div>

          {/* Right: Explanatory Copy & Benefits */}
          <div className="space-y-6 text-left">
            <div className="space-y-3">
              <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
                Speed & Scale
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Increase your efficiency with automated background removal
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Whether you have 5 photos or 5,000, RemovBGG eliminates repetitive manual clipping work. Replace backgrounds with marketplace-compliant pure white or transparent PNGs in seconds.
              </p>
            </div>

            <div className="space-y-3.5 text-sm sm:text-base text-foreground">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span>
                  <strong>Save 90% editing time:</strong> Focus on selling and creating rather than dragging lasso tools in Photoshop.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span>
                  <strong>Marketplace Ready:</strong> Direct export in Amazon-standard pure white background (`#FFFFFF`) or transparent alpha PNG.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-4 h-4 stroke-[2.5]" />
                </div>
                <span>
                  <strong>100% Free & Unlimited:</strong> Professional quality cutouts with zero per-image charges or subscription paywalls.
                </span>
              </div>
            </div>

            {onStartClick && (
              <div className="pt-3">
                <button
                  type="button"
                  onClick={onStartClick}
                  className="h-11 px-6 rounded-lg bg-blue-600 text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-blue-700 transition-colors shadow-sm"
                >
                  <span>Remove a background now</span>
                  <ArrowRight className="w-4 h-4 stroke-[2]" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
