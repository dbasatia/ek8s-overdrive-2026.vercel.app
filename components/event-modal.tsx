"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, Calendar, Clock, MapPin, Users, FileText, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EVENT_TYPE_CONFIG, type ScheduleEvent, DAYS, getEventsForDay } from "@/lib/schedule-data";
import { CurrentTimeIndicator } from "./current-time-indicator";

interface EventModalProps {
  event: ScheduleEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

export function EventModal({ event, isOpen, onClose }: EventModalProps) {
  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !event) return null;

  const typeConfig = EVENT_TYPE_CONFIG[event.type];
  const dayEvents = getEventsForDay(event.day);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl">
        {/* Header with color bar */}
        <div
          className="h-2"
          style={{ backgroundColor: typeConfig.color }}
        />

        {/* Close button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 p-0 text-muted-foreground hover:text-foreground"
        >
          <X className="w-5 h-5" />
          <span className="sr-only">Close</span>
        </Button>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-8px)]">
          {/* Type tag */}
          <span
            className="inline-block px-3 py-1 rounded-full text-sm font-medium mb-4"
            style={{
              backgroundColor: `${typeConfig.color}20`,
              color: typeConfig.color,
            }}
          >
            {typeConfig.label}
          </span>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            {event.title}
          </h2>

          {/* Subheading */}
          <p className="text-lg text-muted-foreground mb-6">
            {event.subheading}
          </p>

          {/* Meta info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6 p-4 bg-secondary/50 rounded-lg">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Date</div>
                <div className="font-medium text-foreground">
                  {event.dayOfWeek}, {event.date}, 2026
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Time (PST)</div>
                <div className="font-medium text-foreground font-mono">
                  {event.startTime} – {event.endTime}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <div className="text-sm text-muted-foreground">Location</div>
                <div className="font-medium text-foreground">{event.location}</div>
              </div>
            </div>

            {event.speakers && event.speakers.length > 0 && (
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <div className="text-sm text-muted-foreground">
                    {event.speakers.length === 1 ? "Speaker" : "Speakers"}
                  </div>
                  <div className="font-medium text-foreground">
                    {event.speakers.join(", ")}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="font-semibold text-foreground mb-2">About this session</h3>
            <p className="text-muted-foreground leading-relaxed">
              {event.description}
            </p>
          </div>

          {/* Bullets */}
          {event.bullets && event.bullets.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold text-foreground mb-3">Key topics</h3>
              <ul className="space-y-2">
                {event.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                      style={{ backgroundColor: typeConfig.color }}
                    />
                    <span className="text-muted-foreground">{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Talk Material link */}
          {event.materialUrl && (
            <div className="mb-6">
              <Link
                href={event.materialUrl}
                className="group flex items-center justify-between gap-3 p-4 rounded-lg border border-border bg-secondary/30 hover:bg-secondary/60 hover:border-accent transition-all"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${typeConfig.color}20` }}
                  >
                    <FileText className="w-5 h-5" style={{ color: typeConfig.color }} />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-muted-foreground mb-0.5">
                      // TALK MATERIAL
                    </div>
                    <div className="font-semibold text-foreground">
                      {event.materialLabel ?? "View presentation"}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all flex-shrink-0" />
              </Link>
            </div>
          )}

          {/* Day schedule with current time indicator */}
          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-foreground mb-4">
              Day {event.day} Schedule
            </h3>
            <CurrentTimeIndicator day={event.day} events={dayEvents} currentEventId={event.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
