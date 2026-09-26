"use client";

import React from "react";
import { ExternalLink, ArrowRight, Video, Tv, ShoppingBag, Check } from "lucide-react";

interface ProductCard {
  name: string;
  tagline: string;
  description: string;
  category: string;
  badge: string;
  url: string;
  logo: string;
  icon: React.ComponentType<{ className?: string }>;
  features: string[];
  ctaText: string;
  accentColor: string;
}

export function EcosystemSection() {
  const products: ProductCard[] = [
    {
      name: "StreamDrop",
      tagline: "Ultra-Fast Social Video Downloader",
      description:
        "Download videos from Facebook, YouTube, TikTok, and popular platforms in seconds with pristine HD & 4K quality.",
      category: "Video Utility",
      badge: "Fast & Free",
      url: "https://www.streamdrop.top/",
      logo: "/ecosystem/streamdrop.png",
      icon: Video,
      features: [
        "Download Facebook & YouTube videos",
        "Lossless HD and 4K resolution support",
        "Instant URL extraction with zero wait time",
      ],
      ctaText: "Open StreamDrop",
      accentColor: "from-blue-500/10 to-cyan-500/10 hover:border-blue-500/40",
    },
    {
      name: "NongorPlay",
      tagline: "10K+ Movies, Series & Live TV",
      description:
        "Unlimited entertainment streaming with thousands of cinema movies, trending series, and real-time live television channels.",
      category: "Entertainment",
      badge: "10K+ Titles",
      url: "https://nongorplay.live/",
      logo: "/ecosystem/nongorplay.png",
      icon: Tv,
      features: [
        "Watch 10,000+ Movies & series on-demand",
        "Stream live TV channels 24/7",
        "High-definition buffer-free video player",
      ],
      ctaText: "Watch on NongorPlay",
      accentColor: "from-rose-500/10 to-red-500/10 hover:border-rose-500/40",
    },
    {
      name: "Brando",
      tagline: "Instant E-Commerce Website Builder",
      description:
        "Build and launch a complete e-commerce store for your online business in minutes. Includes free hosting, subdomain, and courier integration.",
      category: "E-Commerce",
      badge: "Free Hosting & Subdomain",
      url: "https://usebrando.com/",
      logo: "/ecosystem/brando.png",
      icon: ShoppingBag,
      features: [
        "Launch your online store in under 5 minutes",
        "Free cloud hosting and branded subdomain included",
        "Automated product, order, and courier management",
      ],
      ctaText: "Create Store on Brando",
      accentColor: "from-purple-500/10 to-pink-500/10 hover:border-purple-500/40",
    },
  ];

  return (
    <section id="ecosystem" className="w-full py-16 sm:py-20 border-t border-border bg-background transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-border bg-surface text-xs font-medium text-muted-foreground shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Recommended Sister Products</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
            Explore More Digital Tools by Us
          </h2>

          <p className="text-base text-muted-foreground max-w-2xl mx-auto font-normal">
            A curated suite of high-performance tools designed to accelerate your workflow, entertain your day, and grow your online business.
          </p>
        </div>

        {/* 3 Featured Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.name}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-xl border border-border bg-surface hover:shadow-subtle transition-all duration-200"
              >
                <div className="space-y-5">
                  {/* Top: Logo & Category Badge */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-14 h-14 rounded-lg overflow-hidden border border-border bg-muted/40 p-1.5 flex items-center justify-center shrink-0 shadow-xs">
                      <img
                        src={item.logo}
                        alt={`${item.name} logo`}
                        className="w-full h-full object-contain rounded-md"
                      />
                    </div>
                    <span className="text-[11px] font-medium text-foreground bg-muted px-2.5 py-1 rounded-md border border-border">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-semibold text-foreground tracking-tight group-hover:text-blue-600 transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      {item.tagline}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground font-normal leading-relaxed">
                    {item.description}
                  </p>

                  {/* Feature Checklist */}
                  <ul className="space-y-2 pt-2 border-t border-border/60">
                    {item.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-foreground/80 font-normal"
                      >
                        <Check className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA */}
                <div className="pt-6 mt-6 border-t border-border">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 h-10 px-4 rounded-md bg-foreground text-background hover:bg-foreground/90 text-xs font-medium transition-all shadow-xs group-hover:bg-blue-600 group-hover:text-white"
                  >
                    <span>{item.ctaText}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
