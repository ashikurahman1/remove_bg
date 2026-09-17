"use client";

import React from "react";
import {
  User,
  Camera,
  ShoppingBag,
  Code2,
  Newspaper,
  Megaphone,
  Car,
  Home,
  Building2,
} from "lucide-react";

const USE_CASES = [
  {
    icon: User,
    label: "Individuals",
    desc: "Stunning profile photos, resumes & ID cards",
  },
  {
    icon: Camera,
    label: "Photographers",
    desc: "Speed up portrait studio editing by 10x",
  },
  {
    icon: ShoppingBag,
    label: "E-Commerce",
    desc: "Amazon, Shopify & Daraz white backgrounds",
  },
  {
    icon: Code2,
    label: "Developers & Apps",
    desc: "Easy integration for automated workflow pipelines",
  },
  {
    icon: Newspaper,
    label: "Media & Press",
    desc: "Clean PNG cutouts for publications & news",
  },
  {
    icon: Megaphone,
    label: "Marketing",
    desc: "High-CTR banners, ads & promotional graphics",
  },
  {
    icon: Car,
    label: "Car Dealerships",
    desc: "Clean virtual showroom automobile photos",
  },
  {
    icon: Home,
    label: "Real Estate",
    desc: "Crisp agent portraits and property assets",
  },
  {
    icon: Building2,
    label: "Enterprise",
    desc: "High-volume automated image pipelines",
  },
];

export function EndlessUsesSection() {
  return (
    <section className="w-full py-16 sm:py-24 border-t border-border bg-muted/25 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-12">
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            One tool, endless uses
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Whether you want to create stunning portraits, boost your e-commerce conversion rates, or build your next app, RemovBGG has you covered.
          </p>
        </div>

        {/* 3x3 Responsive Pill Grid (remove.bg style) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 text-left">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-4 p-5 rounded-xl border border-border bg-surface hover:border-blue-500/50 hover:shadow-sm transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-6 h-6 stroke-[1.75]" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h4 className="text-base font-semibold text-foreground tracking-tight group-hover:text-blue-600 transition-colors">
                    {item.label}
                  </h4>
                  <p className="text-sm text-muted-foreground truncate">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
