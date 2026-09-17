"use client";

import React from "react";

// Curated sparkle positions around and across the subject for remove.bg magic look
const SPARKLES = [
  { top: "14%", left: "22%", size: 30, delay: "0.0s", duration: "1.2s" },
  { top: "12%", left: "72%", size: 24, delay: "0.25s", duration: "1.3s" },
  { top: "28%", left: "38%", size: 34, delay: "0.5s", duration: "1.1s" },
  { top: "25%", left: "62%", size: 28, delay: "0.15s", duration: "1.4s" },
  { top: "38%", left: "18%", size: 36, delay: "0.7s", duration: "1.2s" },
  { top: "42%", left: "82%", size: 26, delay: "0.4s", duration: "1.3s" },
  { top: "52%", left: "48%", size: 38, delay: "0.85s", duration: "1.15s" },
  { top: "62%", left: "28%", size: 28, delay: "0.3s", duration: "1.35s" },
  { top: "65%", left: "70%", size: 32, delay: "0.6s", duration: "1.25s" },
  { top: "78%", left: "42%", size: 30, delay: "0.95s", duration: "1.2s" },
  { top: "82%", left: "20%", size: 24, delay: "0.2s", duration: "1.4s" },
  { top: "80%", left: "80%", size: 28, delay: "0.55s", duration: "1.3s" },
  { top: "18%", left: "50%", size: 22, delay: "0.75s", duration: "1.1s" },
  { top: "48%", left: "32%", size: 26, delay: "1.05s", duration: "1.25s" },
  { top: "55%", left: "66%", size: 24, delay: "0.1s", duration: "1.3s" },
  { top: "72%", left: "54%", size: 32, delay: "0.45s", duration: "1.2s" },
];

export function MagicSparklesOverlay() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl z-20">
      {/* Self-contained GPU-accelerated Keyframe Styles */}
      <style>{`
        @keyframes magicStarTwinkle {
          0% {
            transform: translate3d(0, 0, 0) scale(0) rotate(0deg);
            opacity: 0;
          }
          20% {
            transform: translate3d(0, 0, 0) scale(1.35) rotate(35deg);
            opacity: 1;
          }
          45% {
            transform: translate3d(0, 0, 0) scale(0.8) rotate(70deg);
            opacity: 0.8;
          }
          70% {
            transform: translate3d(0, 0, 0) scale(1.2) rotate(110deg);
            opacity: 1;
          }
          100% {
            transform: translate3d(0, 0, 0) scale(0) rotate(150deg);
            opacity: 0;
          }
        }

        @keyframes magicSweepBeam {
          0% {
            transform: translate3d(-100%, -100%, 0) rotate(25deg);
            opacity: 0;
          }
          25% {
            opacity: 0.7;
          }
          75% {
            opacity: 0.7;
          }
          100% {
            transform: translate3d(200%, 200%, 0) rotate(25deg);
            opacity: 0;
          }
        }

        .magic-sparkle-star {
          position: absolute;
          opacity: 0;
          transform: translate3d(0, 0, 0) scale(0);
          will-change: transform, opacity;
          animation-name: magicStarTwinkle;
          animation-timing-function: cubic-bezier(0.25, 1, 0.5, 1);
          animation-iteration-count: infinite;
          animation-fill-mode: both;
          pointer-events: none;
        }

        .magic-light-beam {
          position: absolute;
          width: 160%;
          height: 90px;
          top: -20px;
          left: -30%;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(253, 224, 71, 0.2) 40%,
            rgba(255, 255, 255, 0.5) 50%,
            rgba(253, 224, 71, 0.2) 60%,
            rgba(255, 255, 255, 0) 100%
          );
          will-change: transform, opacity;
          animation: magicSweepBeam 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          pointer-events: none;
        }
      `}</style>

      {/* Diagonal AI Scan Shimmer Beam */}
      <div className="magic-light-beam" />

      {/* SVG Definitions for Gradients & Glow */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <linearGradient id="magicGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#fef08a" />
            <stop offset="70%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>
      </svg>

      {/* Twinkling 4-Pointed Golden Magic Stars */}
      {SPARKLES.map((s, idx) => (
        <div
          key={idx}
          className="magic-sparkle-star flex items-center justify-center"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-full h-full filter drop-shadow-[0_0_8px_rgba(245,158,11,0.95)]"
          >
            {/* remove.bg flared 4-pointed sparkle star */}
            <path
              d="M12 0 C12 6.627 17.373 12 24 12 C17.373 12 12 17.373 12 24 C12 17.373 6.627 12 0 12 C6.627 12 12 6.627 12 0 Z"
              fill="url(#magicGoldGradient)"
            />
            {/* Bright Center Diamond Core for Intense Sparkle */}
            <circle cx="12" cy="12" r="2.8" fill="#ffffff" />
          </svg>
        </div>
      ))}
    </div>
  );
}
