"use client";

import React from "react";
import { Store, Camera, Sparkles, Code2 } from "lucide-react";

export function UseCasesSection() {
  const useCases = [
    {
      icon: Store,
      title: "For E-Commerce & Online Stores",
      desc: "Create uniform pure white (#FFFFFF) product cutouts for Amazon, Shopify, eBay, and Etsy listings to increase conversion.",
    },
    {
      icon: Camera,
      title: "For Photographers & Studios",
      desc: "Speed up portrait post-processing. Eliminate hours spent manually masking hair, flyaway strands, and clothing contours.",
    },
    {
      icon: Sparkles,
      title: "For Individuals & Creators",
      desc: "Make standout profile pictures, YouTube thumbnails, stickers, and presentation graphics with clean transparent backdrops.",
    },
    {
      icon: Code2,
      title: "For Developers & Marketers",
      desc: "Integrate automatic background removal into your workflows, batch pipelines, and advertising asset creation.",
    },
  ];

  return (
    <section id="solutions" className="w-full py-16 sm:py-20 border-t border-border bg-surface/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center space-y-2 mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Solutions for every workflow
          </h2>
          <p className="text-sm text-muted-foreground max-w-lg mx-auto">
            From single product photos to high-volume commercial production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {useCases.map((u, i) => {
            const Icon = u.icon;
            return (
              <div
                key={i}
                className="p-6 rounded-lg border border-border bg-surface flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-md bg-muted border border-border flex items-center justify-center text-foreground shrink-0">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-medium text-foreground">
                    {u.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {u.desc}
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
