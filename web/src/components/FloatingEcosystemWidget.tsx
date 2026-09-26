"use client";

import React, { useState } from "react";
import { ExternalLink, X, ChevronUp, ChevronDown, Layers } from "lucide-react";

export function FloatingEcosystemWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const products = [
    {
      name: "StreamDrop",
      badge: "Fast Video Downloader",
      desc: "Fast Facebook & YouTube video downloads",
      url: "https://www.streamdrop.top/",
      logo: "/ecosystem/streamdrop.png",
    },
    {
      name: "NongorPlay",
      badge: "10K+ Movies & Live TV",
      desc: "Watch 10,000+ movies & live TV streams",
      url: "https://nongorplay.live/",
      logo: "/ecosystem/nongorplay.png",
    },
    {
      name: "Brando",
      badge: "Free E-Commerce Store",
      desc: "Create your store with free hosting & courier",
      url: "https://usebrando.com/",
      logo: "/ecosystem/brando.png",
    },
  ];

  return (
    <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start font-sans">
      {/* Expanded Popover Card */}
      {isOpen && (
        <div className="mb-2 w-80 sm:w-88 rounded-xl border border-border bg-surface/98 backdrop-blur-md p-4 shadow-subtle space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span className="text-xs font-semibold text-foreground tracking-tight">
                Recommended Apps by Us
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
              aria-label="Close apps panel"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            {products.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 p-2.5 rounded-lg border border-border/70 hover:border-blue-500/50 hover:bg-muted/40 transition-all duration-150"
              >
                <div className="w-10 h-10 rounded-md overflow-hidden border border-border bg-muted/30 p-1 flex items-center justify-center shrink-0">
                  <img
                    src={item.logo}
                    alt={`${item.name} logo`}
                    className="w-full h-full object-contain rounded"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs font-semibold text-foreground group-hover:text-blue-600 transition-colors truncate">
                      {item.name}
                    </h4>
                    <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-blue-600 shrink-0 transition-colors" />
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate font-normal">
                    {item.desc}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="pt-1 text-center">
            <a
              href="#ecosystem"
              onClick={() => setIsOpen(false)}
              className="text-[11px] text-muted-foreground hover:text-blue-600 transition-colors"
            >
              View detailed ecosystem breakdown &rarr;
            </a>
          </div>
        </div>
      )}

      {/* Floating Trigger Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 h-9 px-3.5 rounded-lg border border-border bg-surface hover:bg-muted text-foreground text-xs font-medium shadow-xs transition-colors group"
      >
        {/* Overlapping Mini Brand Logos */}
        <div className="flex items-center -space-x-1.5 shrink-0">
          <img
            src="/ecosystem/streamdrop.png"
            alt="StreamDrop"
            className="w-4 h-4 rounded-full border border-background object-cover"
          />
          <img
            src="/ecosystem/nongorplay.png"
            alt="NongorPlay"
            className="w-4 h-4 rounded-full border border-background object-cover"
          />
          <img
            src="/ecosystem/brando.png"
            alt="Brando"
            className="w-4 h-4 rounded-full border border-background object-cover"
          />
        </div>

        <span>More Free Tools</span>

        <span className="text-[10px] font-semibold bg-blue-600 text-white px-1.5 py-0.2 rounded">
          3
        </span>

        {isOpen ? (
          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground" />
        ) : (
          <ChevronUp className="w-3.5 h-3.5 text-muted-foreground group-hover:text-foreground" />
        )}
      </button>
    </div>
  );
}
