"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface ActivityLedProps {
  active: boolean;
  title?: string;
  className?: string;
}

export function ActivityLed({ active, title = "Drive Activity", className }: ActivityLedProps) {
  return (
    <span
      className={cn(
        "inline-block w-2 h-2 rounded-full border border-black transition-colors duration-75",
        active
          ? "bg-[#33FF33] shadow-[0_0_8px_#33FF33]"
          : "bg-[#104010] shadow-none",
        className
      )}
      title={title}
    />
  );
}
