"use client";

import { useState, useEffect } from "react";
import { Calendar, Grid3X3 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DAYS, getEventsForDay, EVENT_TYPE_CONFIG, type EventType } from "@/lib/schedule-data";
import { EventCard } from "./event-card";
import { EventModal } from "./event-modal";
import { type ScheduleEvent } from "@/lib/schedule-data";

type ViewMode = "single" | "four-day";

export function Schedule() {
  const [viewMode, setViewMode] = useState<ViewMode>("four-day");
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);

  // Set initial view based on screen size (only on mount)
  useEffect(() => {
    const mobile = window.innerWidth < 768;
    setViewMode(mobile ? "single" : "four-day");
  }, []);

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section header */}
        <div className="mb-8">
          <span className="font-mono text-muted-foreground text-sm tracking-wider mb-2 block">
            // AGENDA
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            4-Day Workshop Schedule
          </h2>
          <p className="text-muted-foreground">
            Click on any event for full details
          </p>
        </div>

        {/* View toggle */}
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex bg-secondary rounded-lg p-1">
            <Button
              variant={viewMode === "single" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("single")}
              className={cn(
                "gap-2 font-mono",
                viewMode === "single" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Calendar className="w-4 h-4" />
              Single Day
            </Button>
            <Button
              variant={viewMode === "four-day" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("four-day")}
              className={cn(
                "gap-2 font-mono",
                viewMode === "four-day" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Grid3X3 className="w-4 h-4" />
              4-Day View
            </Button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 mb-8 text-sm">
          <span className="font-mono text-muted-foreground">// LEGEND:</span>
          {Object.entries(EVENT_TYPE_CONFIG).map(([key, config]) => (
            <div key={key} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: config.color }}
              />
              <span className="text-muted-foreground">{config.label.split(" / ")[0]}</span>
            </div>
          ))}
        </div>

        {/* Day selector for single view */}
        {viewMode === "single" && (
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {DAYS.map((day) => (
              <button
                key={day.day}
                onClick={() => setSelectedDay(day.day)}
                className={cn(
                  "flex-shrink-0 px-4 py-3 rounded-lg border transition-all text-left",
                  selectedDay === day.day
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-secondary border-border text-foreground hover:border-primary/50"
                )}
              >
                <div className={cn(
                  "font-mono text-sm mb-1",
                  selectedDay === day.day ? "text-primary-foreground" : "text-primary"
                )}>
                  Day {day.day}
                </div>
                <div className={cn(
                  "text-sm",
                  selectedDay === day.day ? "text-primary-foreground/80" : "text-muted-foreground"
                )}>
                  {day.dayOfWeek}
                </div>
                <div className={cn(
                  "font-semibold",
                  selectedDay === day.day ? "text-primary-foreground" : "text-foreground"
                )}>
                  {day.date}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Schedule grid */}
        {viewMode === "four-day" ? (
          <FourDayView onEventClick={setSelectedEvent} />
        ) : (
          <SingleDayView day={selectedDay} onEventClick={setSelectedEvent} />
        )}

        {/* Event modal */}
        <EventModal
          event={selectedEvent}
          isOpen={!!selectedEvent}
          onClose={() => setSelectedEvent(null)}
        />
      </div>
    </section>
  );
}

function FourDayView({ onEventClick }: { onEventClick: (event: ScheduleEvent) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {DAYS.map((day) => (
        <div key={day.day} className="space-y-4">
          {/* Day header */}
          <div className="sticky top-0 bg-background/95 backdrop-blur py-3 z-10 border-b border-border">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-primary text-sm">Day {day.day}</span>
              <span className="text-muted-foreground">•</span>
              <span className="text-muted-foreground text-sm">{day.dayOfWeek}</span>
            </div>
            <div className="font-bold text-lg text-foreground">{day.date}</div>
            <div className="text-xs text-muted-foreground mt-1 truncate">{day.location}</div>
          </div>

          {/* Events */}
          <div className="space-y-3">
            {getEventsForDay(day.day).map((event) => (
              <EventCard
                key={event.id}
                event={event}
                compact
                onClick={() => onEventClick(event)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function SingleDayView({ day, onEventClick }: { day: number; onEventClick: (event: ScheduleEvent) => void }) {
  const dayInfo = DAYS.find((d) => d.day === day);
  const events = getEventsForDay(day);

  if (!dayInfo) return null;

  return (
    <div className="max-w-2xl">
      {/* Day header */}
      <div className="mb-6 pb-4 border-b border-border">
        <div className="text-xs text-muted-foreground mb-1">{dayInfo.location}</div>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

        {/* Events */}
        <div className="space-y-4 pl-6">
          {events.map((event) => (
            <div key={event.id} className="relative">
              {/* Timeline dot */}
              <div
                className="absolute -left-6 top-4 w-3 h-3 rounded-full border-2 border-background"
                style={{ backgroundColor: EVENT_TYPE_CONFIG[event.type].color }}
              />
              <EventCard event={event} onClick={() => onEventClick(event)} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
