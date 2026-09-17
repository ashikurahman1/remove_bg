"use client";

import React from "react";
import { Zap, CheckCircle2, ShieldCheck, Layers } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "100% Automatic & Instant",
      description:
        "Upload any image and get a clean cutout in 5 seconds. No manual lasso or pen tool required.",
    },
    {
      icon: Layers,
      title: "Hair & Fine Detail Separation",
      description:
        "High-definition edge detection captures individual hair wisps, delicate fur, and complex contours.",
    },
    {
      icon: CheckCircle2,
      title: "Amazon & Shopify White Background",
      description:
        "Instantly replace transparent areas with pure white (#FFFFFF) compliant with marketplace standards.",
    },
    {
      icon: ShieldCheck,
      title: "Lossless High-Resolution PNG",
      description:
        "Download full-size transparent PNG files ready for print, web design, or e-commerce storefronts.",
    },
  ];

  return (
    <section id="features" className="w-full py-16 sm:py-20 border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Why choose RemovBGG?
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
            Professional background removal engineered for e-commerce sellers, photographers, and creatives.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="p-6 sm:p-7 rounded-xl border border-border bg-surface hover:border-zinc-400/60 transition-colors space-y-3.5 shadow-xs"
              >
                <div className="w-11 h-11 rounded-lg bg-blue-50 dark:bg-blue-950/40 border border-blue-200/50 dark:border-blue-900/50 text-blue-600 flex items-center justify-center">
                  <Icon className="w-5 h-5 stroke-[2]" />
                </div>
                <h3 className="text-base font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
