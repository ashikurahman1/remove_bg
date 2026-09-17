"use client";

import React from "react";
import { Star } from "lucide-react";

const REVIEWS = [
  {
    company: "Sony Music",
    quote:
      "We were impressed by its ability to take an image and cleanly extract fine hair and clothing without making it look clipped.",
    author: "Dan Harris",
    title: "Senior Creative Director",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80",
  },
  {
    company: "Shopify Merchant",
    quote:
      "Background removal used to take us 3-4 hours every single product launch. With RemovBGG, it's literally done before our coffee finishes brewing.",
    author: "Elena Rostova",
    title: "Head of E-Commerce",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
  {
    company: "Creative Studio",
    quote:
      "The edge-to-edge precision and instant processing speed is revolutionary. Unlimited high-res cutouts right inside the browser with 100% privacy.",
    author: "Marcus Chen",
    title: "Lead Digital Designer",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full py-16 sm:py-24 border-t border-border bg-muted/20 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center space-y-12">
        {/* Title & Trustpilot badge */}
        <div className="space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            They love us. You will too.
          </h2>
          <div className="flex items-center justify-center gap-2.5">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-amber-500 stroke-amber-500"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-foreground">
              4.9 out of 5 stars
            </span>
            <span className="text-sm text-muted-foreground">
              by over 50,000+ happy creators
            </span>
          </div>
        </div>

        {/* 3 Testimonial Cards (remove.bg style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-left">
          {REVIEWS.map((r, idx) => (
            <div
              key={idx}
              className="p-7 rounded-xl border border-border bg-surface shadow-xs space-y-5 flex flex-col justify-between hover:border-border/80 transition-colors"
            >
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-mono">
                  {r.company}
                </span>
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed italic">
                  "{r.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3.5 pt-5 border-t border-border">
                <img
                  src={r.avatar}
                  alt={r.author}
                  className="w-10 h-10 rounded-full object-cover border border-border"
                />
                <div className="space-y-0.5">
                  <h4 className="text-sm font-semibold text-foreground">
                    {r.author}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {r.title}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
