"use client";

import React, { useState } from "react";
import { User, ShoppingBag, Dog, Car, Shapes } from "lucide-react";

interface CategoryShowcase {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  original: string;
  cutout: string;
  description: string;
}

const CATEGORIES: CategoryShowcase[] = [
  {
    id: "people",
    name: "People",
    icon: User,
    original: "/samples/people-orig.jpg?v=3",
    cutout: "/samples/people-cutout.png?v=3",
    description: "Hair strands and skin contours separated with precision.",
  },
  {
    id: "products",
    name: "Products",
    icon: ShoppingBag,
    original: "/samples/products-orig.jpg?v=3",
    cutout: "/samples/products-cutout.png?v=3",
    description: "Amazon and Shopify ready with pure white or transparent backdrops.",
  },
  {
    id: "animals",
    name: "Animals",
    icon: Dog,
    original: "/samples/animals-orig.jpg?v=3",
    cutout: "/samples/animals-cutout.png?v=3",
    description: "Detailed fur edges and whiskers captured cleanly.",
  },
  {
    id: "cars",
    name: "Cars",
    icon: Car,
    original: "/samples/cars-orig.jpg?v=3",
    cutout: "/samples/cars-cutout.png?v=3",
    description: "Crisp automobile glass, wheel spokes, and metallic reflections.",
  },
  {
    id: "graphics",
    name: "Graphics",
    icon: Shapes,
    original: "/samples/graphics-orig.jpg?v=3",
    cutout: "/samples/graphics-cutout.png?v=3",
    description: "Logos, signatures, and illustrations isolated for designs.",
  },
];

export function ShowcaseSection() {
  const [activeTab, setActiveTab] = useState<string>("people");
  const [sliderPos, setSliderPos] = useState<number>(50);

  const activeCategory =
    CATEGORIES.find((c) => c.id === activeTab) || CATEGORIES[0];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  return (
    <section id="showcase" className="w-full py-16 sm:py-20 border-t border-border bg-surface/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Stunning Quality
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Clean cutouts around complex details like hair, fur, transparent glass, and delicate edges.
          </p>
        </div>

        {/* Category Tabs (remove.bg style) */}
        <div className="flex items-center justify-center flex-wrap gap-2.5 mb-8">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveTab(cat.id);
                  setSliderPos(50);
                }}
                className={`h-10 px-5 rounded-lg text-sm font-medium flex items-center gap-2.5 border transition-all ${
                  isActive
                    ? "bg-foreground text-background border-foreground shadow-sm font-semibold"
                    : "bg-surface border-border text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="w-4 h-4 stroke-[1.75]" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Card with Real Transparent Cutout */}
        <div className="max-w-2xl mx-auto border border-border rounded-xl bg-surface overflow-hidden shadow-sm">
          <div
            className="relative w-full aspect-[16/10] select-none overflow-hidden bg-muted/20"
          >
            {/* Layer 1 (Bottom): Cutout over Checkerboard Alpha Grid (The Removed Background) */}
            <div className="absolute inset-0 w-full h-full alpha-grid">
              <img
                src={activeCategory.cutout}
                alt={`${activeCategory.name} cutout`}
                className="w-full h-full object-cover pointer-events-none select-none"
                draggable={false}
              />
              <span className="absolute bottom-3 right-3 text-[11px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-md bg-surface/90 border border-border text-foreground backdrop-blur-sm z-10 shadow-xs">
                Removed
              </span>
            </div>

            {/* Layer 2 (Top): Original Image with Vibrant Background (Clipped by Slider) */}
            <div
              className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              <img
                src={activeCategory.original}
                alt={`${activeCategory.name} original`}
                className="w-full h-full object-cover pointer-events-none select-none"
                draggable={false}
              />
              <span className="absolute bottom-3 left-3 text-[11px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-md bg-surface/90 border border-border text-foreground backdrop-blur-sm z-10 shadow-xs pointer-events-auto">
                Original
              </span>
            </div>

            {/* Visual Split Handle Line */}
            <div
              className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border border-zinc-300 shadow-lg flex items-center justify-center pointer-events-none text-zinc-700">
                <div className="flex items-center gap-0.5">
                  <div className="w-[2px] h-3 bg-zinc-600 rounded-full" />
                  <div className="w-[2px] h-3 bg-zinc-600 rounded-full" />
                </div>
              </div>
            </div>

            {/* Invisible Range Slider on top for Smooth Dragging */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderPos}
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30 m-0 p-0"
              aria-label="Comparison slider"
            />
          </div>

          <div className="p-4 border-t border-border flex items-center justify-between text-sm text-muted-foreground bg-surface">
            <span>{activeCategory.description}</span>
            <span className="font-mono text-xs font-semibold text-foreground">Slide to compare</span>
          </div>
        </div>
      </div>
    </section>
  );
}
