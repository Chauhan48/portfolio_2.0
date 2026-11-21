"use client";

import React from "react";
import { WindowId } from "@/types/portfolio";
import { LiveClock } from "@/components/shared/LiveClock";
import { cn } from "@/lib/utils";

interface DesktopMenuBarProps {
  activeWindow: WindowId | null;
  onSelectWindow: (id: WindowId | null) => void;
}

export function DesktopMenuBar({
  activeWindow,
  onSelectWindow,
}: DesktopMenuBarProps) {
  const navItems: { id: WindowId; label: string; isGreen?: boolean }[] = [
    { id: "about", label: "[ ABOUT ]" },
    { id: "experience", label: "[ EXPERIENCE_LOG ]" },
    { id: "projects", label: "[ PROJECT_ARCHIVE ]" },
    { id: "techstack", label: "[ TECH_STACK ]" },
    { id: "contact", label: "[ ESTABLISH_LINK ]", isGreen: true },
  ];

  return (
    <header className="bg-[#24211A] border-b border-amber/40 px-3 py-1.5 flex items-center justify-between gap-2 text-xs select-none z-30 font-mono">
      <div className="flex items-center gap-1 sm:gap-2 min-w-0 flex-1 overflow-x-auto no-scrollbar">
        {/* Retro System Logo */}
        <button
          type="button"
          onClick={() => onSelectWindow(null)}
          className={cn(
            "shrink-0 flex items-center gap-1.5 px-2 py-0.5 rounded-sm font-bold font-headline transition-colors cursor-pointer",
            activeWindow === null
              ? "bg-amber text-dark-on-primary"
              : "hover:bg-amber hover:text-dark-on-primary text-amber"
          )}
          title="Return to SYSTEM_HOME"
        >
          <span className="inline-block w-2.5 h-2.5 bg-current" />
          <span>SYSTEM_HOME</span>
        </button>

        <span className="text-amber-dim shrink-0">|</span>

        {/* Top Menu Items */}
        <nav className="flex items-center gap-1 whitespace-nowrap">
          {navItems.map((item) => {
            const isActive = activeWindow === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectWindow(isActive ? null : item.id)}
                className={cn(
                  "px-2.5 py-0.5 rounded-sm transition-colors cursor-pointer font-medium text-xs",
                  item.isGreen
                    ? isActive
                      ? "bg-phosphor-green text-dark-on-primary font-bold"
                      : "text-phosphor-green hover:bg-phosphor-green hover:text-dark-on-primary font-bold"
                    : isActive
                    ? "bg-amber text-dark-on-primary font-bold"
                    : "text-amber hover:bg-amber hover:text-dark-on-primary"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Top Right System Metrics / Live Clock */}
      <div className="flex items-center gap-3 text-xs font-mono text-amber-dim shrink-0">
        <span className="hidden lg:inline-flex items-center gap-1 text-phosphor-green">
          <span className="w-2 h-2 rounded-full bg-phosphor-green inline-block animate-pulse" />
          ONLINE 9600 BAUD
        </span>
        <span className="border-l border-amber/30 pl-2 text-amber font-mono">
          <LiveClock format="full" />
        </span>
      </div>
    </header>
  );
}
