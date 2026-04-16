"use client";

const COLORS = [
  "#326ce5", // Kubernetes blue
  "#22c55e", // Green
  "#f59e0b", // Yellow/Orange
  "#ef4444", // Red
  "#06b6d4", // Cyan
  "#ec4899", // Pink
];

// Microsoft Build inspired pixel art vertical bars decoration
export function PixelArtDecoration({ horizontal = false }: { horizontal?: boolean }) {
  if (horizontal) {
    // Thin horizontal bar strip for mobile — rows of color segments
    return (
      <div className="flex h-full w-full gap-px">
        <div className="flex-1" style={{ backgroundColor: COLORS[3] }} />
        <div className="flex-1" style={{ backgroundColor: COLORS[2] }} />
        <div className="flex-[2]" style={{ backgroundColor: COLORS[1] }} />
        <div className="flex-1" style={{ backgroundColor: COLORS[0] }} />
        <div className="flex-[3]" style={{ backgroundColor: COLORS[4] }} />
        <div className="flex-1" style={{ backgroundColor: COLORS[5] }} />
        <div className="flex-[2]" style={{ backgroundColor: COLORS[2] }} />
        <div className="flex-1" style={{ backgroundColor: COLORS[0] }} />
        <div className="flex-[2]" style={{ backgroundColor: COLORS[3] }} />
        <div className="flex-1" style={{ backgroundColor: COLORS[1] }} />
      </div>
    );
  }

  return (
    <div className="flex gap-1 h-full pl-4 md:pl-8 pt-16">
      {/* Column 1 */}
      <div className="flex flex-col gap-1">
        <div className="w-2 h-16 md:w-3 md:h-24" style={{ backgroundColor: COLORS[3] }} />
        <div className="w-2 h-12 md:w-3 md:h-16" style={{ backgroundColor: COLORS[2] }} />
        <div className="w-2 h-20 md:w-3 md:h-32" style={{ backgroundColor: COLORS[1] }} />
        <div className="w-2 h-8 md:w-3 md:h-12" style={{ backgroundColor: COLORS[4] }} />
      </div>
      {/* Column 2 */}
      <div className="flex flex-col gap-1 pt-8">
        <div className="w-2 h-8 md:w-3 md:h-12" style={{ backgroundColor: COLORS[2] }} />
        <div className="w-2 h-24 md:w-3 md:h-40" style={{ backgroundColor: COLORS[0] }} />
        <div className="w-2 h-12 md:w-3 md:h-20" style={{ backgroundColor: COLORS[1] }} />
      </div>
      {/* Column 3 */}
      <div className="flex flex-col gap-1 pt-4">
        <div className="w-2 h-6 md:w-3 md:h-8" style={{ backgroundColor: COLORS[4] }} />
        <div className="w-2 h-16 md:w-3 md:h-24" style={{ backgroundColor: COLORS[5] }} />
        <div className="w-2 h-10 md:w-3 md:h-16" style={{ backgroundColor: COLORS[0] }} />
        <div className="w-2 h-14 md:w-3 md:h-20" style={{ backgroundColor: COLORS[2] }} />
      </div>
      {/* Dotted pattern */}
      <div className="flex flex-col gap-3 pl-3 pt-12 opacity-30">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex gap-2">
            {[...Array(4)].map((_, j) => (
              <div key={j} className="w-1 h-1 bg-muted-foreground rounded-full" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PixelArtBanner({ colorScheme = "blue" }: { colorScheme?: "blue" | "green" | "orange" | "pink" | "purple" }) {
  const colorSchemes = {
    blue: ["#326ce5", "#60a5fa", "#1e40af", "#06b6d4", "#22c55e"],
    green: ["#22c55e", "#84cc16", "#14b8a6", "#065f46", "#d4a72c"],
    orange: ["#f59e0b", "#ef4444", "#dc2626", "#fbbf24", "#22c55e"],
    pink: ["#ec4899", "#f43f5e", "#be185d", "#f59e0b", "#8b5cf6"],
    purple: ["#8b5cf6", "#a855f7", "#6366f1", "#ec4899", "#06b6d4"],
  };

  const colors = colorSchemes[colorScheme];

  return (
    <div className="flex h-16 w-full overflow-hidden">
      {colors.map((color, i) => (
        <div
          key={i}
          className="flex-1 h-full"
          style={{ backgroundColor: color }}
        />
      ))}
      {/* Dotted overlay */}
      <div className="absolute right-2 top-2 flex gap-1 opacity-40">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex flex-col gap-1">
            {[...Array(3)].map((_, j) => (
              <div key={j} className="w-1 h-1 bg-white rounded-full" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
