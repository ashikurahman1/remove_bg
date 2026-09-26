"use client";

import React, { useState, useEffect, useRef } from "react";
import { Header } from "@/components/Header";
import { Dropzone } from "@/components/Dropzone";
import { CompareSlider } from "@/components/CompareSlider";
import { StudioControls } from "@/components/StudioControls";
import { StudioToolbar } from "@/components/StudioToolbar";
import { MagicSparklesOverlay } from "@/components/MagicSparklesOverlay";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { UseCasesSection } from "@/components/UseCasesSection";
import { EndlessUsesSection } from "@/components/EndlessUsesSection";
import { EfficiencySection } from "@/components/EfficiencySection";
import { CreativeStylesSection } from "@/components/CreativeStylesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { SecondaryUploadSection } from "@/components/SecondaryUploadSection";
import { EcosystemSection } from "@/components/EcosystemSection";
import { FloatingEcosystemWidget } from "@/components/FloatingEcosystemWidget";
import { BlogSection } from "@/components/BlogSection";
import { Footer } from "@/components/Footer";
import { RecentHistoryTray } from "@/components/RecentHistoryTray";
import { GlobalStatsBar, GlobalStats } from "@/components/GlobalStatsBar";
import {
  HistoryItem,
  getCutoutHistory,
  saveCutoutToHistory,
  deleteCutoutFromHistory,
  clearCutoutHistory,
} from "@/lib/historyStorage";
import { removeBackgroundClient, preloadEngine } from "@/lib/engine";
import { compositeAndExport, triggerDownload } from "@/lib/canvas";
import { AlertCircle, Check, ArrowRight, Sparkles } from "lucide-react";

type AppState = "IDLE" | "PROCESSING" | "READY" | "ERROR";

export default function HomePage() {
  const [appState, setAppState] = useState<AppState>("IDLE");
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [cutoutUrl, setCutoutUrl] = useState<string | null>(null);
  const [cutoutBlob, setCutoutBlob] = useState<Blob | null>(null);
  const [selectedBg, setSelectedBg] = useState<string>("transparent");
  const [blurAmount, setBlurAmount] = useState<number>(0);
  const [hasShadow, setHasShadow] = useState<boolean>(false);
  const [progress, setProgress] = useState(0);
  const [processingLabel, setProcessingLabel] = useState<string>("Removing background...");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [imageAspectRatio, setImageAspectRatio] = useState<number | null>(null);
  const [historyItems, setHistoryItems] = useState<HistoryItem[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);
  const [globalStats, setGlobalStats] = useState<GlobalStats>({
    totalVisits: 1420,
    totalRemoved: 895,
    totalDownloads: 680,
  });

  const heroRef = useRef<HTMLDivElement>(null);

  // Safely manage Blob URLs so they are NEVER prematurely revoked while viewing or switching tabs
  const activeOriginalUrlRef = useRef<string | null>(null);
  const activeCutoutUrlRef = useRef<string | null>(null);

  const cleanupUrls = () => {
    if (activeOriginalUrlRef.current) {
      URL.revokeObjectURL(activeOriginalUrlRef.current);
      activeOriginalUrlRef.current = null;
    }
    if (activeCutoutUrlRef.current) {
      URL.revokeObjectURL(activeCutoutUrlRef.current);
      activeCutoutUrlRef.current = null;
    }
  };

  // Clean up object URLs ONLY when unmounting the entire page
  useEffect(() => {
    // Load non-expired cutouts from IndexedDB on startup (retained for 3 hours)
    getCutoutHistory().then((items) => {
      setHistoryItems(items);
    });

    // Silently preload AI model & WASM engine during idle time so first image inference has 0s download wait
    if (typeof window !== "undefined") {
      const schedulePreload =
        (window as any).requestIdleCallback ||
        ((cb: () => void) => setTimeout(cb, 1500));
      schedulePreload(() => {
        preloadEngine().catch(() => {});
      });
    }

    // Record visit (once per session to avoid false reload spikes) and fetch global totals
    const hasVisitedThisSession =
      typeof window !== "undefined" && sessionStorage.getItem("rmbd_visited");
    const isNewSession = !hasVisitedThisSession;
    if (isNewSession && typeof window !== "undefined") {
      sessionStorage.setItem("rmbd_visited", "true");
    }

    fetch("/api/stats", {
      method: isNewSession ? "POST" : "GET",
      headers: { "Content-Type": "application/json" },
      body: isNewSession ? JSON.stringify({ event: "visit" }) : undefined,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.totalVisits === "number") {
          setGlobalStats(data);
        }
      })
      .catch(console.error);

    return () => {
      cleanupUrls();
    };
  }, []);

  const handleImageSelected = async (file: File | Blob) => {
    // Revoke previous URLs before creating new ones
    cleanupUrls();

    let progressTimer: NodeJS.Timeout | null = null;
    try {
      const origUrl = URL.createObjectURL(file);
      activeOriginalUrlRef.current = origUrl;
      setOriginalUrl(origUrl);

      // Measure natural aspect ratio of uploaded image
      const img = new Image();
      img.src = origUrl;
      img.onload = () => {
        if (img.naturalWidth && img.naturalHeight) {
          setImageAspectRatio(img.naturalWidth / img.naturalHeight);
        }
      };

      setProcessingLabel("Initializing AI model...");
      setAppState("PROCESSING");
      setProgress(15);
      setErrorMessage(null);

      // Scroll smoothly to the top of the workspace
      window.scrollTo({ top: 0, behavior: "smooth" });

      // Smooth progress ticker to guarantee continuous, realistic visual feedback
      progressTimer = setInterval(() => {
        setProgress((prev) => {
          if (prev < 75) return prev + 3;
          if (prev < 94) return prev + 1;
          return prev;
        });
      }, 180);

      // Execute background removal
      const resultBlob = await removeBackgroundClient(file, (pct, label) => {
        setProgress((prev) => Math.max(prev, pct));
        if (label) setProcessingLabel(label);
      });

      if (progressTimer) clearInterval(progressTimer);
      setProgress(100);

      const cutUrl = URL.createObjectURL(resultBlob);
      activeCutoutUrlRef.current = cutUrl;
      setCutoutBlob(resultBlob);
      setCutoutUrl(cutUrl);
      setAppState("READY");

      // Save to 3-hour history storage so user never loses their previous work
      const ratio =
        img.naturalWidth && img.naturalHeight
          ? img.naturalWidth / img.naturalHeight
          : 1;

      saveCutoutToHistory({
        originalBlob: file,
        cutoutBlob: resultBlob,
        aspectRatio: ratio,
        selectedBg: "transparent",
        blurAmount: 0,
        hasShadow: false,
      })
        .then((saved) => {
          if (saved) {
            setActiveHistoryId(saved.id);
            setHistoryItems((prev) => [
              saved,
              ...prev.filter((item) => item.id !== saved.id),
            ]);
          }
        })
        .catch(console.error);

      // Increment global background removal count
      fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "removed" }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data && typeof data.totalRemoved === "number") {
            setGlobalStats(data);
          }
        })
        .catch(console.error);
    } catch (err: any) {
      if (progressTimer) clearInterval(progressTimer);
      console.error("Background removal failed:", err);
      setErrorMessage(
        err?.message || "Could not process image. Please try another file."
      );
      setAppState("ERROR");
    }
  };

  const handleDownload = async () => {
    if (!cutoutUrl) return;
    try {
      setIsExporting(true);
      if (selectedBg === "transparent" && blurAmount === 0 && !hasShadow && cutoutBlob) {
        triggerDownload(cutoutBlob, "RemovBGG-cutout.png");
      } else {
        const compositedBlob = await compositeAndExport(cutoutUrl, {
          backgroundColor: selectedBg,
          blurOriginalUrl: originalUrl || undefined,
          blurAmount,
          hasShadow,
          format: "image/png",
        });
        triggerDownload(compositedBlob, "RemovBGG-cutout.png");
      }

      // Increment global download count
      fetch("/api/stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: "download" }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data && typeof data.totalDownloads === "number") {
            setGlobalStats(data);
          }
        })
        .catch(console.error);
    } catch (err) {
      console.error("Export failed:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleReset = () => {
    cleanupUrls();
    setAppState("IDLE");
    setOriginalUrl(null);
    setCutoutUrl(null);
    setCutoutBlob(null);
    setSelectedBg("transparent");
    setBlurAmount(0);
    setHasShadow(false);
    setProgress(0);
    setImageAspectRatio(null);
    setActiveHistoryId(null);
    setErrorMessage(null);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    cleanupUrls();
    const origUrl = URL.createObjectURL(item.originalBlob);
    const cutUrl = URL.createObjectURL(item.cutoutBlob);
    activeOriginalUrlRef.current = origUrl;
    activeCutoutUrlRef.current = cutUrl;

    setOriginalUrl(origUrl);
    setCutoutUrl(cutUrl);
    setCutoutBlob(item.cutoutBlob);
    setImageAspectRatio(item.aspectRatio);
    setSelectedBg(item.selectedBg || "transparent");
    setBlurAmount(item.blurAmount || 0);
    setHasShadow(item.hasShadow || false);
    setActiveHistoryId(item.id);
    setAppState("READY");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteHistoryItem = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteCutoutFromHistory(id);
    setHistoryItems((prev) => prev.filter((item) => item.id !== id));
    if (activeHistoryId === id) {
      setActiveHistoryId(null);
    }
  };

  const handleClearHistory = async () => {
    await clearCutoutHistory();
    setHistoryItems([]);
    setActiveHistoryId(null);
  };

  const scrollToUpload = () => {
    if (appState !== "IDLE") {
      handleReset();
    }
    heroRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors">
      <Header onUploadClick={scrollToUpload} />

      {/* 1. Hero & Working Studio Section */}
      <section
        id="hero"
        ref={heroRef}
        className={`w-full px-4 sm:px-6 max-w-6xl mx-auto flex-1 flex flex-col ${
          appState === "IDLE"
            ? "py-10 sm:py-14 justify-center min-h-[calc(100vh-5rem)]"
            : "py-4 sm:py-6 justify-start min-h-0"
        }`}
      >
        {/* State A: Idle (Landing Hero) */}
        {appState === "IDLE" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Heading & Value Proposition */}
            <div className="lg:col-span-7 space-y-6 text-left">
              {/* Floating Hero Visual Badge (remove.bg signature style) */}
              <div className="inline-flex items-center gap-3 p-2 pr-5 rounded-full border border-border bg-surface shadow-xs">
                <div className="w-10 h-10 rounded-full overflow-hidden border border-border shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80"
                    alt="Cutout subject example"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-semibold text-foreground">
                    Instant AI Cutouts
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-blue-600 text-white px-2.5 py-0.5 rounded-full shadow-xs">
                    Free
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.12]">
                  Remove Image Background
                </h1>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xl sm:text-2xl text-muted-foreground font-normal">
                    100% automatically and
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-lg sm:text-xl font-bold text-blue-600 bg-blue-500/10 px-3 py-1 rounded-md">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                    Free
                  </span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-sm sm:text-base text-foreground/90">
                  <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span>Accurate cutouts around hair, fur, and intricate edges</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base text-foreground/90">
                  <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span>Instant pure white background for Amazon, eBay & Shopify</span>
                </div>
                <div className="flex items-center gap-3 text-sm sm:text-base text-foreground/90">
                  <div className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <span>Free, instant, and high-resolution PNG export</span>
                </div>
              </div>
            </div>

            {/* Right Column: remove.bg Upload Card & Recent History */}
            <div className="lg:col-span-5 w-full space-y-4">
              <Dropzone onImageSelected={handleImageSelected} />

              {historyItems.length > 0 && (
                <RecentHistoryTray
                  items={historyItems}
                  activeId={null}
                  onSelect={handleSelectHistoryItem}
                  onDelete={handleDeleteHistoryItem}
                  onClear={handleClearHistory}
                />
              )}
            </div>
          </div>
        )}

        {/* State B: Processing Stage (Large Canvas with remove.bg Magic Sparkles & Toolbar) */}
        {appState === "PROCESSING" && (
          <div className="w-full max-w-3xl mx-auto space-y-4">
            <StudioToolbar
              activeTab={null}
              onTabChange={() => {}}
              onDownload={() => {}}
              onReset={handleReset}
              isProcessing={true}
            />

            {/* Central Stage with Magic Stars (Matches remove.bg layout) */}
            <div
              className="relative mx-auto rounded-2xl overflow-hidden border border-border bg-surface shadow-md flex items-center justify-center transition-all duration-200"
              style={{
                aspectRatio: imageAspectRatio ? `${imageAspectRatio}` : "16/10",
                maxWidth: imageAspectRatio ? `min(100%, calc(55vh * ${imageAspectRatio}))` : "100%",
                maxHeight: "55vh",
              }}
            >
              {originalUrl && (
                <img
                  src={originalUrl}
                  alt="Processing image"
                  className="w-full h-full object-cover"
                />
              )}

              {/* Magical Twinkling Golden Sparkles Overlay */}
              <MagicSparklesOverlay />
            </div>

            {/* Under-canvas controls (Zoom + and Circular Spinner from remove.bg) */}
            <div className="flex flex-col items-center justify-center gap-3 pt-2">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="w-8 h-8 rounded-full border border-border bg-surface hover:bg-muted text-xs font-semibold text-foreground shadow-xs flex items-center justify-center transition-colors"
                >
                  +
                </button>
                {/* remove.bg Circular Spinner */}
                <div className="w-8 h-8 rounded-full border-2 border-blue-600 border-t-transparent animate-spin" />
              </div>

              <div className="space-y-1.5 text-center">
                <p className="text-xs text-muted-foreground font-medium">
                  {processingLabel} <span className="font-mono text-foreground font-semibold">{progress}%</span>
                </p>
                <div className="w-48 h-1.5 bg-muted rounded-full overflow-hidden mx-auto">
                  <div
                    className="h-full bg-blue-600 transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* State C: Ready (Enhanced Studio, Compare Slider & Studio Controls) */}
        {appState === "READY" && originalUrl && cutoutUrl && (
          <div className="space-y-4 max-w-3xl mx-auto w-full">
            <StudioToolbar
              activeTab="background"
              onTabChange={() => {}}
              onDownload={handleDownload}
              onReset={handleReset}
              isExporting={isExporting}
            />

            <CompareSlider
              originalUrl={originalUrl}
              cutoutUrl={cutoutUrl}
              backgroundColor={selectedBg}
              blurAmount={blurAmount}
              hasShadow={hasShadow}
              aspectRatio={imageAspectRatio}
            />

            <StudioControls
              selectedBg={selectedBg}
              onBgChange={setSelectedBg}
              blurAmount={blurAmount}
              onBlurChange={setBlurAmount}
              hasShadow={hasShadow}
              onShadowToggle={() => setHasShadow((prev) => !prev)}
              onDownload={handleDownload}
              onReset={handleReset}
              isExporting={isExporting}
            />

            {/* Recent Cutouts Tray (Preserved for 3 hours) */}
            <RecentHistoryTray
              items={historyItems}
              activeId={activeHistoryId}
              onSelect={handleSelectHistoryItem}
              onDelete={handleDeleteHistoryItem}
              onClear={handleClearHistory}
            />
          </div>
        )}

        {/* State D: Error Handling */}
        {appState === "ERROR" && (
          <div className="w-full max-w-md mx-auto text-center space-y-4 p-8 rounded-lg border border-border bg-surface shadow-xs">
            <div className="w-10 h-10 mx-auto rounded-md bg-red-500/10 text-red-500 flex items-center justify-center">
              <AlertCircle className="w-5 h-5 stroke-[1.5]" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">
                Processing failed
              </p>
              <p className="text-xs text-muted-foreground">
                {errorMessage || "An unexpected error occurred."}
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="h-9 px-4 rounded-md bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 transition-colors"
            >
              Try another image
            </button>
          </div>
        )}
      </section>

      {/* 2. Full remove.bg Showcase & Landing Architecture */}
      {appState === "IDLE" && (
        <>
          {/* Section 1: Stunning Quality Before/After Showcase */}
          <ShowcaseSection />

          {/* Section 2: Just Picture It (4 Creative Variations) */}
          <CreativeStylesSection />

          {/* Section 3: Increase Efficiency (E-Commerce 3x3 Grid & Amazon Standards) */}
          <EfficiencySection onStartClick={scrollToUpload} />

          {/* Section 4: One Tool, Endless Uses (9 Industry Category Cards) */}
          <EndlessUsesSection />

          {/* Section 5: Why Choose RemovBGG (Key Core Advantages) */}
          <FeaturesSection />

          {/* Section 6: They Love Us. You Will Too. (Testimonials & 4.9/5 Rating) */}
          <TestimonialsSection />

          {/* Section 7: Recommended Ecosystem & Sister Products */}
          <EcosystemSection />

          {/* Section 8: Secondary Centered Upload CTA (Bottom Re-Upload) */}
          <SecondaryUploadSection onImageSelected={handleImageSelected} />

          {/* Section 9: Blog & Newsletter Updates */}
          <BlogSection />
        </>
      )}

      {/* 3. Global Platform Live Activity Bar */}
      <GlobalStatsBar stats={globalStats} />

      {/* 4. Persistent Floating Ecosystem Switcher Widget */}
      <FloatingEcosystemWidget />

      {/* 5. Footer */}
      <Footer />
    </div>
  );
}
