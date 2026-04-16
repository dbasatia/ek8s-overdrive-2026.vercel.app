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
      <div className="relative">
        {/* Pointer/indicator at top */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-10">
          <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[20px] border-l-transparent border-r-transparent border-t-accent" />
        </div>

        {/* Kubernetes-styled wheel */}
        <svg
          ref={wheelRef}
          width="300"
          height="300"
          viewBox="0 0 300 300"
          className="drop-shadow-lg"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: isSpinning ? "transform 3s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
          }}
        >
          {/* Heptagon background (Kubernetes shape) */}
          <polygon
            points={generateHeptagonPoints(150, 150, 145)}
            fill="#326ce5"
            stroke="#2558c3"
            strokeWidth="3"
          />

          {/* Wheel segments */}
          {games.map((game, index) => {
            const startAngle = index * segmentAngle - 90;
            const endAngle = startAngle + segmentAngle;
            const color = segmentColors[index % segmentColors.length];
            // Calculate position for horizontal text at center of segment
            const midAngle = startAngle + segmentAngle / 2;
            const labelRadius = 80; // Distance from center
            const labelPos = polarToCartesian(150, 150, labelRadius, midAngle);

            return (
              <g key={game.id}>
                <path
                  d={describeArc(150, 150, 120, startAngle, endAngle)}
                  fill={color}
                  stroke="#1a1a1a"
                  strokeWidth="1"
                  opacity="0.9"
                />
                {/* Game name label - horizontal text */}
                <text
                  x={labelPos.x}
                  y={labelPos.y}
                  fill="white"
                  fontSize="8"
                  fontWeight="bold"
                  fontFamily="monospace"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  style={{ textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
                >
                  {game.name.length > 12 ? game.name.slice(0, 11) + "…" : game.name}
                </text>
              </g>
            );
          })}

          {/* Center hub (helm wheel style) */}
          <circle cx="150" cy="150" r="35" fill="#1a1a1a" stroke="#326ce5" strokeWidth="3" />
          <circle cx="150" cy="150" r="25" fill="#326ce5" />
          
          {/* Kubernetes helm spokes */}
          {[0, 51.4, 102.8, 154.3, 205.7, 257.1, 308.6].map((angle, i) => (
            <g key={i} transform={`rotate(${angle}, 150, 150)`}>
              {/* Spoke */}
              <rect x="147" y="115" width="6" height="25" fill="white" rx="2" />
              {/* Handle end */}
              <circle cx="150" cy="110" r="6" fill="white" />
            </g>
          ))}
          
          {/* Center dot */}
          <circle cx="150" cy="150" r="8" fill="white" />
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
