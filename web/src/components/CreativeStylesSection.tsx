"use client";

import React, { useState } from "react";
import { Sparkles, Layers } from "lucide-react";

interface StyleVariation {
  id: string;
  category: string;
  label: string;
  items: {
    title: string;
    styleDesc: string;
    bgClass: string;
    imgUrl: string;
  }[];
}

const STYLE_PREVIEWS: Record<string, {
  title: string;
  styleDesc: string;
  bgType: "transparent" | "solid" | "blur" | "scene";
  bgStyle?: React.CSSProperties;
  imgUrl: string;
}[]> = {
  people: [
    {
      title: "Original",
      styleDesc: "With natural studio backdrop",
      bgType: "transparent",
      imgUrl: "/samples/people-orig.jpg",
    },
    {
      title: "Transparent Cutout",
      styleDesc: "Pure alpha channel for design",
      bgType: "transparent",
      imgUrl: "/samples/people-cutout.png",
    },
    {
      title: "Portrait Bokeh",
      styleDesc: "Cinematic depth blur behind subject",
      bgType: "blur",
      bgStyle: { backgroundColor: "#fef08a" },
      imgUrl: "/samples/people-cutout.png",
    },
    {
      title: "New Creative Scene",
      styleDesc: "Transport anywhere in seconds",
      bgType: "scene",
      bgStyle: {
        backgroundImage: "linear-gradient(135deg, #60a5fa 0%, #c084fc 100%)",
      },
      imgUrl: "/samples/people-cutout.png",
    },
  ],
  products: [
    {
      title: "Original",
      styleDesc: "Cluttered studio backdrop",
      bgType: "transparent",
      imgUrl: "/samples/products-orig.jpg",
    },
    {
      title: "Amazon Pure White",
      styleDesc: "Strict #FFFFFF compliant",
      bgType: "solid",
      bgStyle: { backgroundColor: "#ffffff" },
      imgUrl: "/samples/products-cutout.png",
    },
    {
      title: "Studio Gray (#F4F4F5)",
      styleDesc: "Contemporary e-commerce showcase",
      bgType: "solid",
      bgStyle: { backgroundColor: "#f4f4f5" },
      imgUrl: "/samples/products-cutout.png",
    },
    {
      title: "Vibrant Ad Gradient",
      styleDesc: "High-CTR social media ad creative",
      bgType: "scene",
      bgStyle: {
        backgroundImage: "linear-gradient(135deg, #fbbf24 0%, #f43f5e 100%)",
      },
      imgUrl: "/samples/products-cutout.png",
    },
  ],
};

export function CreativeStylesSection() {
  const [activeTab, setActiveTab] = useState<"people" | "products">("people");
  const items = STYLE_PREVIEWS[activeTab];

  return (
    <section className="w-full py-16 sm:py-24 border-t border-border bg-surface transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-10">
        <div className="space-y-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 flex items-center justify-center gap-1.5">
            <Layers className="w-4 h-4" />
            Studio Magic
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground">
            Just picture it
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            See how one cutout instantly adapts to transparent exports, e-commerce solid colors, portrait bokeh, or creative advertising backdrops.
          </p>

          {/* Category Toggle Tabs (remove.bg style) */}
          <div className="inline-flex items-center gap-2 p-1.5 rounded-xl border border-border bg-muted/40 text-sm font-medium">
            <button
              type="button"
              onClick={() => setActiveTab("people")}
              className={`px-5 py-2 rounded-lg transition-colors ${
                activeTab === "people"
                  ? "bg-foreground text-background shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              People
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`px-5 py-2 rounded-lg transition-colors ${
                activeTab === "products"
                  ? "bg-foreground text-background shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Products
            </button>
          </div>
        </div>

        {/* 4 Cards Side-by-Side (remove.bg iconic showcase) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {items.map((card, idx) => (
            <div
              key={idx}
              className="group rounded-xl border border-border overflow-hidden bg-surface hover:shadow-md transition-all flex flex-col"
            >
              {/* Image Viewport */}
              <div
                className={`relative h-56 sm:h-64 w-full overflow-hidden flex items-center justify-center p-4 ${
                  idx === 1 ? "alpha-grid" : ""
                }`}
                style={card.bgStyle}
              >
                <img
                  src={card.imgUrl}
                  alt={card.title}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105 select-none pointer-events-none"
                />
              </div>

              {/* Title & Subtitle */}
              <div className="p-4 text-left border-t border-border bg-surface/90 space-y-1">
                <h4 className="text-sm sm:text-base font-semibold text-foreground tracking-tight">
                  {card.title}
                </h4>
                <p className="text-xs sm:text-sm text-muted-foreground leading-snug">
                  {card.styleDesc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
