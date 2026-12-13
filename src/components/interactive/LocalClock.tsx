"use client";

import { useEffect, useState } from "react";

interface LocalClockProps {
  label: string;
}

/**
 * Isolated client-only GMT+7 clock so 1-second ticks never re-render parent
 * components or reset interactive overlays like CommandPalette.
 */
export function LocalClock({ label }: LocalClockProps) {
  const [hcmTime, setHcmTime] = useState("GMT+7");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const updateClock = () => {
      setHcmTime(`${formatter.format(new Date())} GMT+7`);
    };

    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="font-mono text-xs tabular-nums text-ink-muted">
      <span className="sr-only">{label}: </span>
      {hcmTime}
    </span>
  );
}
