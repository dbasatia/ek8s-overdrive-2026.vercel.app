"use client";

import Link from "next/link";
import { Hero } from "@/components/hero";
import { NowNextWrapper } from "@/components/now-next-wrapper";
import { Schedule } from "@/components/schedule";
import { OFFSITE_INFO } from "@/lib/schedule-data";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <Hero />

      {/* Now/Next Section - Shows during offsite */}
      <NowNextWrapper />

      {/* Schedule Section */}
      <Schedule />

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-mono font-bold text-xs">K8S</span>
                </div>
                <span className="font-mono text-sm text-muted-foreground">
                  // {OFFSITE_INFO.team}
                </span>
              </div>
              <span className="text-border">|</span>
              <Link 
                href="/games" 
                className="font-mono text-sm text-muted-foreground hover:text-accent transition-colors"
              >
                Team Games
              </Link>
            </div>
            <div className="text-sm text-muted-foreground text-center md:text-right">
              <p>{OFFSITE_INFO.address}</p>
              <p className="font-mono mt-1">{OFFSITE_INFO.dates}</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
