"use client";

import { cn } from "@/lib/utils";
import { MapPin, Clock, Users } from "lucide-react";
import { EVENT_TYPE_CONFIG, type ScheduleEvent } from "@/lib/schedule-data";

interface EventCardProps {
  event: ScheduleEvent;
  compact?: boolean;
  onClick: () => void;
}

export function EventCard({ event, compact = false, onClick }: EventCardProps) {
  const typeConfig = EVENT_TYPE_CONFIG[event.type];

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left bg-card border border-border rounded-lg transition-all",
        "hover:border-primary/50 hover:bg-card/80 focus:outline-none focus:ring-2 focus:ring-primary/50",
        compact ? "p-3" : "p-4"
      )}
    >
      {/* Color indicator bar */}
      <div
        className="h-1 rounded-full mb-3"
        style={{ backgroundColor: typeConfig.color }}
      />

      {/* Time */}
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
        <Clock className="w-3 h-3" />
        <span className="font-mono">
          {event.startTime} – {event.endTime}
        </span>
      </div>

      {/* Title */}
      <h3 className={cn(
        "font-semibold text-foreground mb-1 line-clamp-2",
        compact ? "text-sm" : "text-base"
      )}>
        {event.title}
      </h3>

      {/* Subheading */}
      {!compact && (
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {event.subheading}
        </p>
      )}

      {/* Speakers */}
      {event.speakers && event.speakers.length > 0 && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-2">
          <Users className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">
            {event.speakers.slice(0, compact ? 2 : 4).join(", ")}
            {event.speakers.length > (compact ? 2 : 4) && ` +${event.speakers.length - (compact ? 2 : 4)}`}
          </span>
        </div>
      )}

      {/* Location - only show in non-compact */}
      {!compact && (
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">{event.location}</span>
        </div>
      )}

      {/* Type tag */}
      <div className="mt-3">
        <span
          className="inline-block px-2 py-0.5 rounded text-xs font-medium"
          style={{
            backgroundColor: `${typeConfig.color}20`,
            color: typeConfig.color,
          }}
        >
          {typeConfig.label.split(" / ")[0]}
        </span>
      </div>
    </button>
  );
}
