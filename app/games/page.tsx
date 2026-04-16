"use client";

import { useState } from "react";
import Link from "next/link";
import { GAMES, CATEGORY_LABELS, CATEGORY_COLORS, type Game, type GameCategory } from "@/lib/games-data";
import { KubectlWheel } from "@/components/kubectl-wheel";
import { PixelArtDecoration } from "@/components/pixel-art-decoration";

export default function GamesPage() {
  const [filter, setFilter] = useState<GameCategory | "all">("all");
  const [highlightedGame, setHighlightedGame] = useState<string | null>(null);

  const filteredGames = filter === "all" 
    ? GAMES 
    : GAMES.filter(game => game.category === filter);

  const teamGames = GAMES.filter(g => g.category === "team");
  const individualGames = GAMES.filter(g => g.category === "individual");

  const handleWheelSelect = (game: Game) => {
    setHighlightedGame(game.id);
    // Scroll to the game card
    setTimeout(() => {
      const element = document.getElementById(`game-${game.id}`);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 500);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative border-b border-border overflow-hidden">
        {/* Pixel art decoration - horizontal strip */}
        <div className="w-full h-2">
          <PixelArtDecoration horizontal />
        </div>

        <div className="container mx-auto px-6 lg:px-12 py-8">
          <div className="flex items-center justify-between">
            <div>
              <Link 
                href="/" 
                className="font-mono text-sm text-muted-foreground hover:text-accent transition-colors mb-2 inline-block"
              >
                &larr; Back to Agenda
              </Link>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-mono font-bold text-sm">K8S</span>
                </div>
                <span className="font-mono text-muted-foreground text-sm tracking-wider">
                  // EK8S Overdrive
                </span>
              </div>
              <h1 className="font-mono text-3xl md:text-4xl font-bold text-foreground mt-4">
                <span className="text-accent">Team Games</span>
              </h1>
              <p className="text-muted-foreground mt-2 max-w-xl">
                Pick a game for team bonding sessions — compete as teams or go free-for-all.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 lg:px-12 py-12">
        {/* Kubectl wheel section */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <p className="font-mono text-sm text-muted-foreground mb-2">// RANDOM PICKER</p>
            <h2 className="text-2xl font-bold text-foreground">kubectl rollout random</h2>
            <p className="text-muted-foreground mt-2">{"Can't decide? Let the cluster choose for you."}</p>
          </div>
          
          <div className="flex justify-center">
            <KubectlWheel onSelect={handleWheelSelect} />
          </div>
        </section>

        {/* Divider */}
        <div className="border-t border-border my-12" />

        {/* Games list */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-sm text-muted-foreground mb-2">// GAME LIBRARY</p>
              <h2 className="text-2xl font-bold text-foreground">Browse All Games</h2>
            </div>

            {/* Category filter */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`font-mono text-sm px-4 py-2 rounded-lg border transition-all ${
                  filter === "all"
                    ? "bg-foreground text-background border-foreground"
                    : "bg-secondary border-border text-foreground hover:border-foreground/50"
                }`}
              >
                All ({GAMES.length})
              </button>
              <button
                onClick={() => setFilter("team")}
                className={`font-mono text-sm px-4 py-2 rounded-lg border transition-all ${
                  filter === "team"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary border-border text-foreground hover:border-primary/50"
                }`}
              >
                Team ({teamGames.length})
              </button>
              <button
                onClick={() => setFilter("individual")}
                className={`font-mono text-sm px-4 py-2 rounded-lg border transition-all ${
                  filter === "individual"
                    ? "bg-accent text-accent-foreground border-accent"
                    : "bg-secondary border-border text-foreground hover:border-accent/50"
                }`}
              >
                FFA ({individualGames.length})
              </button>
            </div>
          </div>

          {/* Legend */}
          <div className="flex gap-6 mb-6 font-mono text-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-muted-foreground">{CATEGORY_LABELS.team}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-accent" />
              <span className="text-muted-foreground">{CATEGORY_LABELS.individual}</span>
            </div>
          </div>

          {/* Games grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredGames.map((game) => {
              const colors = CATEGORY_COLORS[game.category];
              const isHighlighted = highlightedGame === game.id;

              return (
                <a
                  key={game.id}
                  id={`game-${game.id}`}
                  href={game.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    group block p-5 rounded-lg border transition-all duration-300
                    ${isHighlighted 
                      ? `${colors.bg} ${colors.border} ring-2 ring-offset-2 ring-offset-background ${game.category === "team" ? "ring-primary" : "ring-accent"}` 
                      : `bg-card border-border hover:${colors.border} hover:${colors.bg}`
                    }
                  `}
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-semibold text-foreground group-hover:text-foreground/90">
                      {game.name}
                    </h3>
                    <span className={`font-mono text-xs px-2 py-1 rounded ${colors.bg} ${colors.text} ${colors.border} border shrink-0`}>
                      {CATEGORY_LABELS[game.category]}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {game.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 font-mono text-sm text-primary group-hover:text-accent transition-colors">
                    <span>Play</span>
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8 mt-12">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <Link 
              href="/"
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-mono font-bold text-xs">K8S</span>
              </div>
              <span className="font-mono text-sm text-muted-foreground">
                // EK8S Overdrive 2026
              </span>
            </Link>
            <p className="font-mono text-sm text-muted-foreground">
              Seattle / April 20-23, 2026
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
