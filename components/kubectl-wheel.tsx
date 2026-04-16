"use client";

import { useState, useRef } from "react";
import { GAMES, type Game } from "@/lib/games-data";

interface KubectlWheelProps {
  onSelect: (game: Game) => void;
}

export function KubectlWheel({ onSelect }: KubectlWheelProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const wheelRef = useRef<SVGSVGElement>(null);

  const games = GAMES;
  const segmentAngle = 360 / games.length;

  const spin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedGame(null);

    // Random number of full rotations (3-5) plus random final position
    const fullRotations = 3 + Math.random() * 2;
    const randomIndex = Math.floor(Math.random() * games.length);
    const finalAngle = randomIndex * segmentAngle;
    const totalRotation = rotation + fullRotations * 360 + (360 - finalAngle);

    setRotation(totalRotation);

    // After animation completes, show the selected game
    setTimeout(() => {
      setIsSpinning(false);
      const selected = games[randomIndex];
      setSelectedGame(selected);
      onSelect(selected);
    }, 3000);
  };

  // Colors for wheel segments alternating between primary and accent tones
  const segmentColors = [
    "#326ce5", // Kubernetes blue
    "#22c55e", // Green
    "#f59e0b", // Yellow/Orange
    "#ef4444", // Red
    "#06b6d4", // Cyan
    "#ec4899", // Pink
    "#8b5cf6", // Purple
    "#10b981", // Emerald
  ];

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Terminal-style header */}
      <div className="font-mono text-sm text-muted-foreground">
        <span className="text-accent">$</span> kubectl rollout random
      </div>

      {/* Wheel container */}
      <div className="relative w-[500px] h-[500px] max-w-full">
        {/* Pointer/indicator at top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 z-20">
          <div className="w-0 h-0 border-l-[18px] border-r-[18px] border-t-[30px] border-l-transparent border-r-transparent border-t-accent" />
        </div>

        {/* Rotating wheel with segments AND labels */}
        <svg
          ref={wheelRef}
          width="500"
          height="500"
          viewBox="0 0 500 500"
          className="drop-shadow-lg absolute inset-0"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? "transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
          }}
        >
          {/* Heptagon background (Kubernetes shape) */}
          <polygon
            points={generateHeptagonPoints(250, 250, 240)}
            fill="#326ce5"
            stroke="#2558c3"
            strokeWidth="4"
          />

          {/* Wheel segments */}
          {games.map((game, index) => {
            const startAngle = index * segmentAngle - 90;
            const endAngle = startAngle + segmentAngle;
            const color = segmentColors[index % segmentColors.length];

            return (
              <path
                key={game.id}
                d={describeArc(250, 250, 200, startAngle, endAngle)}
                fill={color}
                stroke="#1a1a1a"
                strokeWidth="2"
                opacity="0.95"
              />
            );
          })}

          {/* Game labels - horizontal, counter-rotated to stay upright while wheel spins */}
          {games.map((game, index) => {
            const startAngle = index * segmentAngle - 90;
            const midAngle = startAngle + segmentAngle / 2;
            const labelRadius = 135;
            const labelPos = polarToCartesian(250, 250, labelRadius, midAngle);

            return (
              <text
                key={game.id}
                x={labelPos.x}
                y={labelPos.y}
                fill="white"
                fontSize="13"
                fontWeight="bold"
                fontFamily="monospace"
                textAnchor="middle"
                dominantBaseline="middle"
                style={{
                  transformOrigin: `${labelPos.x}px ${labelPos.y}px`,
                  transform: `rotate(${-rotation}deg)`,
                  transition: isSpinning 
                    ? "transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)" 
                    : "none",
                  textShadow: "0 1px 3px rgba(0,0,0,0.8)",
                }}
              >
                {game.name.length > 13 ? game.name.slice(0, 12) + "…" : game.name}
              </text>
            );
          })}

          {/* Center hub (helm wheel style) */}
          <circle cx="250" cy="250" r="60" fill="#1a1a1a" stroke="#326ce5" strokeWidth="4" />
          <circle cx="250" cy="250" r="44" fill="#326ce5" />
          
          {/* Kubernetes helm spokes */}
          {[0, 51.4, 102.8, 154.3, 205.7, 257.1, 308.6].map((angle, i) => (
            <g key={i} transform={`rotate(${angle}, 250, 250)`}>
              {/* Spoke */}
              <rect x="246" y="190" width="8" height="42" fill="white" rx="3" />
              {/* Handle end */}
              <circle cx="250" cy="182" r="10" fill="white" />
            </g>
          ))}
          
          {/* Center dot */}
          <circle cx="250" cy="250" r="13" fill="white" />
        </svg>
      </div>

      {/* Spin button */}
      <button
        onClick={spin}
        disabled={isSpinning}
        className={`
          font-mono px-6 py-3 rounded-lg border transition-all
          ${isSpinning 
            ? "bg-secondary border-border text-muted-foreground cursor-not-allowed" 
            : "bg-primary border-primary text-primary-foreground hover:bg-primary/90"
          }
        `}
      >
        {isSpinning ? "Rolling out..." : "Spin the Wheel"}
      </button>

      {/* Selected game display */}
      {selectedGame && !isSpinning && (
        <div className="text-center p-4 bg-secondary border border-border rounded-lg max-w-sm animate-in fade-in slide-in-from-bottom-2 duration-300">
          <p className="font-mono text-accent text-sm mb-1">// SELECTED</p>
          <p className="text-xl font-bold text-foreground mb-2">{selectedGame.name}</p>
          <p className="text-sm text-muted-foreground mb-3">{selectedGame.description}</p>
          <a
            href={selectedGame.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm text-primary hover:text-accent transition-colors"
          >
            Play now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      )}
    </div>
  );
}

// Helper function to generate heptagon points
function generateHeptagonPoints(cx: number, cy: number, radius: number): string {
  const points: string[] = [];
  for (let i = 0; i < 7; i++) {
    const angle = (i * 360 / 7 - 90) * (Math.PI / 180);
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    points.push(`${x},${y}`);
  }
  return points.join(" ");
}

// Helper function to describe arc path
function describeArc(cx: number, cy: number, radius: number, startAngle: number, endAngle: number): string {
  const start = polarToCartesian(cx, cy, radius, endAngle);
  const end = polarToCartesian(cx, cy, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    "M", cx, cy,
    "L", start.x, start.y,
    "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y,
    "Z"
  ].join(" ");
}

function polarToCartesian(cx: number, cy: number, radius: number, angleInDegrees: number) {
  const angleInRadians = (angleInDegrees) * Math.PI / 180.0;
  return {
    x: cx + (radius * Math.cos(angleInRadians)),
    y: cy + (radius * Math.sin(angleInRadians))
  };
}
