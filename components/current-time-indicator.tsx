"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { EVENT_TYPE_CONFIG, type ScheduleEvent, OFFSITE_INFO } from "@/lib/schedule-data";

interface CurrentTimeIndicatorProps {
  day: number;
  events: ScheduleEvent[];
  currentEventId?: string;
}

// Parse time string like "9:30 AM" to minutes from midnight
function parseTimeToMinutes(timeStr: string): number {
  const [time, period] = timeStr.split(" ");
  const [hours, minutes] = time.split(":").map(Number);
  let h = hours;
  if (period === "PM" && hours !== 12) h += 12;
  if (period === "AM" && hours === 12) h = 0;
  return h * 60 + minutes;
}

// Check if current time is during the offsite and on this day
function getCurrentTimePosition(day: number): { isActive: boolean; minutes: number; percentage: number } {
  const now = new Date();
  
  // Get day start date based on offsite start
  const dayDate = new Date(OFFSITE_INFO.startDateTime);
  dayDate.setDate(dayDate.getDate() + (day - 1));
  
  // Check if today matches the day
  const isSameDay = now.getFullYear() === dayDate.getFullYear() &&
    now.getMonth() === dayDate.getMonth() &&
    now.getDate() === dayDate.getDate();
  
  if (!isSameDay) {
    return { isActive: false, minutes: 0, percentage: 0 };
  }
  
  // Get current time in minutes from midnight
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  // Agenda window: 8:00 AM to 8:00 PM (typically)
  const dayStart = 8 * 60; // 8:00 AM
  const dayEnd = 20 * 60; // 8:00 PM
  
  if (currentMinutes < dayStart || currentMinutes > dayEnd) {
    return { isActive: false, minutes: currentMinutes, percentage: 0 };
  }
  
  const percentage = ((currentMinutes - dayStart) / (dayEnd - dayStart)) * 100;
  
  return { isActive: true, minutes: currentMinutes, percentage };
}

export function CurrentTimeIndicator({ day, events, currentEventId }: CurrentTimeIndicatorProps) {
  const [timePosition, setTimePosition] = useState({ isActive: false, minutes: 0, percentage: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setTimePosition(getCurrentTimePosition(day));
    
    const interval = setInterval(() => {
      setTimePosition(getCurrentTimePosition(day));
    }, 60000); // Update every minute
    
    return () => clearInterval(interval);
  }, [day]);

  // Calculate timeline bounds from events
  const dayStart = 8 * 60; // 8:00 AM
  const dayEnd = 20 * 60; // 8:00 PM

  const getEventPosition = (event: ScheduleEvent) => {
    const start = parseTimeToMinutes(event.startTime);
    const end = parseTimeToMinutes(event.endTime);
    const top = ((start - dayStart) / (dayEnd - dayStart)) * 100;
    const height = ((end - start) / (dayEnd - dayStart)) * 100;
    return { top, height };
  };

  return (
    <div className="relative">
      {/* Timeline container */}
      <div className="relative h-96 bg-secondary/30 rounded-lg overflow-hidden">
        {/* Time labels on the left */}
        <div className="absolute left-0 top-0 bottom-0 w-16 flex flex-col justify-between py-2 text-xs text-muted-foreground font-mono">
          <span>8 AM</span>
          <span>12 PM</span>
          <span>4 PM</span>
          <span>8 PM</span>
        </div>

        {/* Events container */}
        <div className="absolute left-16 right-2 top-0 bottom-0">
          {events.map((event) => {
            const pos = getEventPosition(event);
            const typeConfig = EVENT_TYPE_CONFIG[event.type];
            const isCurrentEvent = event.id === currentEventId;
            
            return (
              <div
                key={event.id}
                className={cn(
                  "absolute left-0 right-0 rounded px-2 py-1 overflow-hidden transition-all",
                  isCurrentEvent ? "ring-2 ring-accent" : ""
                )}
                style={{
                  top: `${pos.top}%`,
                  height: `${Math.max(pos.height, 3)}%`,
                  backgroundColor: `${typeConfig.color}30`,
                  borderLeft: `3px solid ${typeConfig.color}`,
                }}
              >
                <div className="text-xs font-medium text-foreground truncate">
                  {event.title}
                </div>
                <div className="text-xs text-muted-foreground font-mono">
                  {event.startTime}
                </div>
              </div>
            );
          })}

          {/* Current time indicator line */}
          {mounted && timePosition.isActive && (
            <div
              className="absolute left-0 right-0 flex items-center z-10 pointer-events-none"
              style={{ top: `${timePosition.percentage}%` }}
            >
              <div className="w-2 h-2 rounded-full bg-accent" />
              <div className="flex-1 h-0.5 bg-accent" />
              <span className="ml-2 text-xs font-mono text-accent font-semibold">
                NOW
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
