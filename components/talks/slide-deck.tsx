"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  Maximize2,
  Minimize2,
  LayoutGrid,
  X,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PRESENTATION_META,
  SLIDES,
  type Slide,
  type SlideSection,
  type PatternRow,
} from "@/lib/talks/iac-operations-slides";

type AccentKey = NonNullable<Slide["accent"]>;

const ACCENT_COLOR: Record<AccentKey, string> = {
  leadership: "var(--event-leadership)",
  technical: "var(--event-technical)",
  workshop: "var(--event-workshop)",
  accent: "var(--accent)",
};

// Render inline HTML entities and markdown-like code backticks safely
function renderText(text: string): string {
  // Just trust the content — &apos; is rendered natively by dangerouslySetInnerHTML below
  return text
    .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-secondary text-accent font-mono text-[0.9em]">$1</code>');
}

function SlideBody({ slide }: { slide: Slide }) {
  const accentColor = ACCENT_COLOR[slide.accent ?? "leadership"];

  if (slide.id === "title") {
    return (
      <div className="flex flex-col items-start justify-center h-full gap-6 max-w-5xl">
        <div
          className="font-mono text-sm tracking-wider"
          style={{ color: accentColor }}
        >
          {slide.kicker}
        </div>
        <h1
          className="font-mono font-bold text-6xl md:text-7xl lg:text-8xl leading-[0.95] text-foreground text-balance"
          dangerouslySetInnerHTML={{ __html: renderText(slide.title) }}
        />
        {slide.subtitle && (
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl leading-relaxed text-balance">
            {slide.subtitle}
          </p>
        )}
        <div className="flex flex-col gap-2 pt-8">
          {slide.presenter && (
            <div className="font-mono text-lg text-foreground">
              {slide.presenter}
            </div>
          )}
          <div className="font-mono text-sm text-muted-foreground">
            {PRESENTATION_META.day} · {PRESENTATION_META.time}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full max-w-6xl w-full gap-6">
      {/* Kicker */}
      {slide.kicker && (
        <div
          className="font-mono text-sm md:text-base tracking-wider"
          style={{ color: accentColor }}
        >
          {slide.kicker}
        </div>
      )}

      {/* Title */}
      <h2
        className="font-mono font-bold text-3xl md:text-5xl lg:text-6xl leading-tight text-foreground text-balance"
        dangerouslySetInnerHTML={{ __html: renderText(slide.title) }}
      />

      {/* Subtitle */}
      {slide.subtitle && (
        <p
          className="text-lg md:text-2xl text-muted-foreground text-balance"
          dangerouslySetInnerHTML={{ __html: renderText(slide.subtitle) }}
        />
      )}

      {/* Sections */}
      {slide.sections && slide.sections.length > 0 && (
        <div className="flex flex-col gap-8 mt-2 overflow-y-auto pr-2">
          {slide.sections.map((section, i) => (
            <SectionBlock key={i} section={section} accentColor={accentColor} />
          ))}
        </div>
      )}

      {/* Pattern table */}
      {slide.patternTable && (
        <PatternTable rows={slide.patternTable} accentColor={accentColor} />
      )}
    </div>
  );
}

function SectionBlock({
  section,
  accentColor,
}: {
  section: SlideSection;
  accentColor: string;
}) {
  return (
    <div className="flex flex-col gap-4">
      {section.heading && (
        <h3
          className="font-mono font-semibold text-sm md:text-base uppercase tracking-wider"
          style={{ color: accentColor }}
        >
          {section.heading}
        </h3>
      )}
      {section.body && (
        <p
          className="text-base md:text-xl text-foreground leading-relaxed"
          dangerouslySetInnerHTML={{ __html: renderText(section.body) }}
        />
      )}
      {section.bullets && section.bullets.length > 0 && (
        <ul className="flex flex-col gap-3">
          {section.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-3">
              <div
                className="w-1.5 h-1.5 rounded-full mt-2.5 md:mt-3 flex-shrink-0"
                style={{ backgroundColor: accentColor }}
              />
              <span
                className="text-base md:text-xl text-foreground leading-relaxed"
                dangerouslySetInnerHTML={{ __html: renderText(bullet) }}
              />
            </li>
          ))}
        </ul>
      )}
      {section.links && section.links.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {section.links.map((link, i) => (
            <a
              key={i}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-secondary/40 hover:bg-secondary hover:border-accent font-mono text-xs md:text-sm text-muted-foreground hover:text-foreground transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function PatternTable({
  rows,
  accentColor,
}: {
  rows: PatternRow[];
  accentColor: string;
}) {
  return (
    <div className="overflow-x-auto mt-2">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b-2" style={{ borderColor: accentColor }}>
            <th
              className="text-left font-mono text-xs md:text-sm uppercase tracking-wider pb-3 pr-4"
              style={{ color: accentColor }}
            >
              Pattern
            </th>
            <th
              className="text-left font-mono text-xs md:text-sm uppercase tracking-wider pb-3 pr-4"
              style={{ color: accentColor }}
            >
              Evidence
            </th>
            <th
              className="text-left font-mono text-xs md:text-sm uppercase tracking-wider pb-3"
              style={{ color: accentColor }}
            >
              Proposed Action
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border last:border-b-0">
              <td
                className="py-3 pr-4 text-sm md:text-base text-foreground align-top"
                dangerouslySetInnerHTML={{ __html: renderText(row.pattern) }}
              />
              <td className="py-3 pr-4 align-top">
                <div className="flex flex-wrap gap-1.5">
                  {row.evidence.map((ev, j) =>
                    ev.url ? (
                      <a
                        key={j}
                        href={ev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border bg-secondary/40 hover:border-accent font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {ev.label}
                      </a>
                    ) : (
                      <span
                        key={j}
                        className="font-mono text-xs text-muted-foreground italic"
                      >
                        {ev.label}
                      </span>
                    ),
                  )}
                </div>
              </td>
              <td className="py-3 text-sm md:text-base text-foreground align-top">
                {row.action}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function SlideDeck() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalSlides = SLIDES.length;
  const slide = SLIDES[currentSlide];

  const goToSlide = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalSlides) {
        setCurrentSlide(index);
        setShowOverview(false);
      }
    },
    [totalSlides],
  );

  const nextSlide = useCallback(() => {
    setCurrentSlide((s) => Math.min(s + 1, totalSlides - 1));
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((s) => Math.max(s - 1, 0));
  }, []);

  const toggleFullscreen = useCallback(async () => {
    if (!document.fullscreenElement) {
      await containerRef.current?.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (showOverview) {
        if (e.key === "Escape") {
          setShowOverview(false);
        }
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case " ":
        case "PageDown":
          e.preventDefault();
          nextSlide();
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
          e.preventDefault();
          prevSlide();
          break;
        case "Home":
          e.preventDefault();
          goToSlide(0);
          break;
        case "End":
          e.preventDefault();
          goToSlide(totalSlides - 1);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "o":
        case "O":
        case "Escape":
          setShowOverview((v) => !v);
          break;
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [nextSlide, prevSlide, goToSlide, toggleFullscreen, totalSlides, showOverview]);

  // Track fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Top bar — hidden in fullscreen unless hover */}
      <div className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between p-4 bg-gradient-to-b from-background/90 to-transparent">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-accent transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to schedule
          </Link>
          <span className="text-border">|</span>
          <span className="font-mono text-xs text-muted-foreground">
            {PRESENTATION_META.title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowOverview(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-secondary/40 hover:bg-secondary hover:border-accent font-mono text-xs text-muted-foreground hover:text-foreground transition-all"
            aria-label="Show slide overview"
            title="Overview (O)"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Overview
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-secondary/40 hover:bg-secondary hover:border-accent font-mono text-xs text-muted-foreground hover:text-foreground transition-all"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            title="Fullscreen (F)"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                Exit
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                Fullscreen
              </>
            )}
          </button>
        </div>
      </div>

      {/* Slide content */}
      <div className="w-full h-full flex items-center justify-center px-8 md:px-16 lg:px-24 py-20">
        <SlideBody slide={slide} />
      </div>

      {/* Bottom nav */}
      <div className="absolute bottom-0 left-0 right-0 z-30 flex items-center justify-between p-4 bg-gradient-to-t from-background/90 to-transparent">
        <button
          type="button"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-border bg-secondary/40 hover:bg-secondary hover:border-accent font-mono text-sm text-muted-foreground hover:text-foreground transition-all disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-secondary/40 disabled:hover:border-border"
          aria-label="Previous slide"
        >
          <ArrowLeft className="w-4 h-4" />
          Prev
        </button>

        {/* Progress dots */}
        <div className="hidden md:flex items-center gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goToSlide(i)}
              className={cn(
                "transition-all rounded-full",
                i === currentSlide
                  ? "w-6 h-2 bg-accent"
                  : "w-2 h-2 bg-border hover:bg-muted-foreground",
              )}
              aria-label={`Go to slide ${i + 1}`}
              title={s.title.replace(/&apos;/g, "'")}
            />
          ))}
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-muted-foreground tabular-nums">
            {String(currentSlide + 1).padStart(2, "0")}
            <span className="text-border mx-1">/</span>
            {String(totalSlides).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-accent bg-accent/10 hover:bg-accent/20 font-mono text-sm text-accent transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next slide"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Overview grid */}
      {showOverview && (
        <div className="absolute inset-0 z-40 bg-background/95 backdrop-blur-sm overflow-y-auto">
          <div className="p-6 md:p-12">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="font-mono text-xs text-muted-foreground tracking-wider mb-1">
                  // OVERVIEW
                </div>
                <h2 className="font-mono text-2xl md:text-3xl font-bold text-foreground">
                  {PRESENTATION_META.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowOverview(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-border bg-secondary/40 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all"
                aria-label="Close overview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SLIDES.map((s, i) => {
                const accent = ACCENT_COLOR[s.accent ?? "leadership"];
                const isCurrent = i === currentSlide;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(i)}
                    className={cn(
                      "text-left p-5 rounded-lg border bg-card hover:bg-secondary/50 transition-all",
                      isCurrent
                        ? "border-accent ring-2 ring-accent/30"
                        : "border-border hover:border-accent/50",
                    )}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span
                        className="font-mono text-xs tracking-wider"
                        style={{ color: accent }}
                      >
                        {s.kicker ?? `SLIDE ${i + 1}`}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3
                      className="font-mono font-bold text-base text-foreground leading-snug mb-1"
                      dangerouslySetInnerHTML={{
                        __html: renderText(s.title),
                      }}
                    />
                    {s.subtitle && (
                      <p
                        className="text-sm text-muted-foreground leading-snug"
                        dangerouslySetInnerHTML={{
                          __html: renderText(s.subtitle),
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-10 flex flex-wrap gap-4 font-mono text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-0.5 rounded border border-border bg-secondary">→</kbd>
                <kbd className="px-2 py-0.5 rounded border border-border bg-secondary">Space</kbd>
                Next
              </div>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-0.5 rounded border border-border bg-secondary">←</kbd>
                Previous
              </div>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-0.5 rounded border border-border bg-secondary">F</kbd>
                Fullscreen
              </div>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-0.5 rounded border border-border bg-secondary">O</kbd>
                Overview
              </div>
              <div className="flex items-center gap-2">
                <kbd className="px-2 py-0.5 rounded border border-border bg-secondary">Esc</kbd>
                Close overview
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
