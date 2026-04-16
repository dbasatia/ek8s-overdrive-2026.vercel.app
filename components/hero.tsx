"use client";

import { useEffect, useState } from "react";
import { OFFSITE_INFO } from "@/lib/schedule-data";
import { PixelArtDecoration } from "./pixel-art-decoration";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeLeft(): TimeLeft | null {
  const now = new Date();
  const difference = OFFSITE_INFO.startDateTime.getTime() - now.getTime();

  if (difference <= 0) {
    return null;
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function Hero() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="relative min-h-[60vh] flex flex-col md:flex-row md:items-center overflow-hidden">
      {/* Pixel art decoration - top strip on mobile, left side on desktop */}
      <div className="block md:hidden w-full h-10 flex-shrink-0">
        <PixelArtDecoration horizontal />
      </div>
      <div className="hidden md:block absolute left-0 top-0 h-full">
        <PixelArtDecoration />
      </div>

      <div className="container mx-auto px-6 lg:px-12 py-10 md:py-16 relative z-10">
        <div className="max-w-3xl">
          {/* EK8S Logo placeholder - using text for now */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-mono font-bold text-sm">K8S</span>
            </div>
            <span className="font-mono text-muted-foreground text-sm tracking-wider">
              // EK8S Overdrive
            </span>
          </div>

          {/* Main headline */}
          <h1 className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight text-balance">
            <span className="text-accent">Enterprise Kubernetes</span>
            <br />
            Offsite Workshop 2026
          </h1>

          {/* Subtitle */}
          <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-xl">
            {OFFSITE_INFO.dates} / {OFFSITE_INFO.location}
          </p>

          {/* Countdown */}
          {mounted && timeLeft && (
            <div className="mb-8">
              <div className="flex gap-4 md:gap-6">
                <CountdownUnit value={timeLeft.days} label="Days" />
                <CountdownUnit value={timeLeft.hours} label="Hours" />
                <CountdownUnit value={timeLeft.minutes} label="Min" />
                <CountdownUnit value={timeLeft.seconds} label="Sec" />
              </div>
            </div>
          )}

          {mounted && !timeLeft && (
            <div className="mb-8">
              <span className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded font-mono font-semibold">
                Offsite in progress
              </span>
            </div>
          )}

          {/* Timezone notice */}
          <p className="font-mono text-sm text-muted-foreground">
            All agenda times shown in PST
          </p>
        </div>
      </div>

      {/* Tagline */}
      <div className="absolute bottom-8 right-8 lg:right-12 max-w-md hidden md:block">
        <blockquote className="border-l-2 border-accent pl-4">
          <p className="text-muted-foreground text-sm italic leading-relaxed">
            {'"AI maturity is reached when you breathe AI into how you reason, decide, and act—when it becomes your first instinct, not your last step."'}
          </p>
        </blockquote>
      </div>
    </header>
  );
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <div className="bg-secondary border border-border rounded-lg px-4 py-3 md:px-6 md:py-4 mb-2">
        <span className="font-mono text-2xl md:text-4xl font-bold text-foreground">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="font-mono text-xs md:text-sm text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
