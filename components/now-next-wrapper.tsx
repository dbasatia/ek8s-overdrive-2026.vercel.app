"use client";

import { useState } from "react";
import { NowNext } from "./now-next";
import { EventModal } from "./event-modal";
import { type ScheduleEvent } from "@/lib/schedule-data";

export function NowNextWrapper() {
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);

  return (
    <>
      <NowNext onEventClick={setSelectedEvent} />
      <EventModal
        event={selectedEvent}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </>
  );
}
