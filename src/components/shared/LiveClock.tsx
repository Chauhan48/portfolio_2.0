"use client";

import React, { useState, useEffect } from "react";

interface LiveClockProps {
  format?: "full" | "short"; // "full" = HH:MM:SS, "short" = HH:MM
  className?: string;
}

export function LiveClock({ format = "full", className }: LiveClockProps) {
  const [timeStr, setTimeStr] = useState<string>("");

  useEffect(() => {
    function update() {
      const now = new Date();
      if (format === "short") {
        const h = String(now.getHours()).padStart(2, "0");
        const m = String(now.getMinutes()).padStart(2, "0");
        setTimeStr(`${h}:${m}`);
      } else {
        setTimeStr(now.toTimeString().split(" ")[0]);
      }
    }
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [format]);

  // Initial SSR render placeholder with steady layout size
  if (!timeStr) {
    return <span className={className}>{format === "short" ? "12:00" : "12:00:00"}</span>;
  }

  return <span className={className}>{timeStr}</span>;
}
