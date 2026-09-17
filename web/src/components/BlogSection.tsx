"use client";

import React, { useState } from "react";
import { ArrowRight, BookOpen, Check } from "lucide-react";

const BLOG_POSTS = [
  {
    title: "How to remove background from product photos for Amazon & Shopify",
    category: "E-Commerce",
    readTime: "3 min read",
    thumb: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&h=500&q=80",
  },
  {
    title: "Professional Headshots at Home: How to Isolate Hair and Delicate Edges",
    category: "Portrait Photography",
    readTime: "4 min read",
    thumb: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&h=500&q=80",
  },
  {
    title: "Creative Background Ideas: Transforming Flat Cutouts into High-Converting Ads",
    category: "Design Tips",
    readTime: "4 min read",
    thumb: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=800&h=500&q=80",
  },
];

export function BlogSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <section className="w-full py-16 sm:py-24 border-t border-border bg-muted/20 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Resources & Guides
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              From our blog
            </h2>
          </div>
          <a
            href="#hero"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1.5 transition-colors"
          >
            <span>See more stories</span>
            <ArrowRight className="w-4 h-4 stroke-[2]" />
          </a>
        </div>

        {/* 3 Blog Cards (remove.bg style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {BLOG_POSTS.map((post, idx) => (
            <div
              key={idx}
              className="group rounded-xl border border-border bg-surface overflow-hidden hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-muted">
                <img
                  src={post.thumb}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
                    <span className="text-blue-600 font-semibold">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-foreground group-hover:text-blue-600 transition-colors leading-snug">
                    {post.title}
                  </h3>
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1.5 pt-3">
                  <span>Read article</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Stay up to date Newsletter Box */}
        <div className="p-8 sm:p-10 rounded-2xl border border-border bg-surface shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="text-lg sm:text-xl font-bold text-foreground">
              Stay up to date
            </h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Get the latest background removal tips, photography tutorials, and e-commerce growth strategies.
            </p>
          </div>

          <form
            onSubmit={handleSubscribe}
            className="flex items-center gap-3 w-full md:w-auto"
          >
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm font-medium text-emerald-600 bg-emerald-500/10 px-5 py-2.5 rounded-lg">
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="h-11 px-4 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-600/30 w-full sm:w-72"
                />
                <button
                  type="submit"
                  className="h-11 px-6 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shrink-0 shadow-sm"
                >
                  Subscribe
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
