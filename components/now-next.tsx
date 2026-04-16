"use client";

import { useState, useEffect } from "react";
import { Clock, ArrowRight } from "lucide-react";
import { OFFSITE_INFO, SCHEDULE_EVENTS, EVENT_TYPE_CONFIG, type ScheduleEvent } from "@/lib/schedule-data";

// Parse time string to Date object for a specific day
function parseEventTime(day: number, timeStr: string): Date {
  const baseDate = new Date(OFFSITE_INFO.startDateTime);
  baseDate.setDate(baseDate.getDate() + (day - 1));
  
  const [time, period] = timeStr.split(" ");
  const [hours, minutes] = time.split(":").map(Number);
  let h = hours;
  if (period === "PM" && hours !== 12) h += 12;
  if (period === "AM" && hours === 12) h = 0;
  
  baseDate.setHours(h, minutes, 0, 0);
  return baseDate;
}

interface NowNextState {
  currentEvent: ScheduleEvent | null;
  nextEvent: ScheduleEvent | null;
  isActive: boolean;
}

function getNowNextEvents(): NowNextState {
  const now = new Date();
  
  // Check if we're during the offsite dates
  const offsiteStart = OFFSITE_INFO.startDateTime;
  const offsiteEnd = new Date(offsiteStart);
  offsiteEnd.setDate(offsiteEnd.getDate() + 4); // 4-day offsite
  
  if (now < offsiteStart || now > offsiteEnd) {
    return { currentEvent: null, nextEvent: null, isActive: false };
  }
  
  // Find current and next events
  let currentEvent: ScheduleEvent | null = null;
  let nextEvent: ScheduleEvent | null = null;
  
  const sortedEvents = [...SCHEDULE_EVENTS].sort((a, b) => {
    const aStart = parseEventTime(a.day, a.startTime);
    const bStart = parseEventTime(b.day, b.startTime);
    return aStart.getTime() - bStart.getTime();
  });
  
  for (let i = 0; i < sortedEvents.length; i++) {
    const event = sortedEvents[i];
    const eventStart = parseEventTime(event.day, event.startTime);
    const eventEnd = parseEventTime(event.day, event.endTime);
    
    if (now >= eventStart && now < eventEnd) {
      currentEvent = event;
      nextEvent = sortedEvents[i + 1] || null;
      break;
    } else if (now < eventStart) {
      nextEvent = event;
      break;
    }
  }
  
  return { currentEvent, nextEvent, isActive: true };
}

export function NowNext({ onEventClick }: { onEventClick: (event: ScheduleEvent) => void }) {
  const [state, setState] = useState<NowNextState>({ currentEvent: null, nextEvent: null, isActive: false });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setState(getNowNextEvents());
    
    const interval = setInterval(() => {
      setState(getNowNextEvents());
    }, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, []);

  if (!mounted || !state.isActive) return null;

  return (
    <section className="py-6 border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Now */}
          {state.currentEvent && (
            <button
              onClick={() => onEventClick(state.currentEvent!)}
              className="flex-1 bg-accent/10 border border-accent/30 rounded-lg p-4 text-left hover:bg-accent/20 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1.5 text-accent font-mono text-sm font-semibold">
                  <Clock className="w-4 h-4" />
                  NOW
                </div>
                <span
                  className="px-2 py-0.5 rounded text-xs"
                  style={{
                    backgroundColor: `${EVENT_TYPE_CONFIG[state.currentEvent.type].color}20`,
                    color: EVENT_TYPE_CONFIG[state.currentEvent.type].color,
                  }}
                >
                  {EVENT_TYPE_CONFIG[state.currentEvent.type].label.split(" / ")[0]}
                </span>
              </div>
              <h3 className="font-semibold text-foreground">{state.currentEvent.title}</h3>
              <p className="text-sm text-muted-foreground font-mono">
                {state.currentEvent.startTime} – {state.currentEvent.endTime} PST
              </p>
            </button>
          )}

          {/* Next */}
          {state.nextEvent && (
            <button
              onClick={() => onEventClick(state.nextEvent!)}
              className="flex-1 bg-secondary/50 border border-border rounded-lg p-4 text-left hover:bg-secondary transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1.5 text-muted-foreground font-mono text-sm">
                  <ArrowRight className="w-4 h-4" />
                  NEXT
                </div>
                <span
                  className="px-2 py-0.5 rounded text-xs"
                  style={{
                    backgroundColor: `${EVENT_TYPE_CONFIG[state.nextEvent.type].color}20`,
                    color: EVENT_TYPE_CONFIG[state.nextEvent.type].color,
                  }}
                >
                  {EVENT_TYPE_CONFIG[state.nextEvent.type].label.split(" / ")[0]}
                </span>
              </div>
              <h3 className="font-semibold text-foreground">{state.nextEvent.title}</h3>
              <p className="text-sm text-muted-foreground font-mono">
                Day {state.nextEvent.day} • {state.nextEvent.startTime} PST
              </p>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
