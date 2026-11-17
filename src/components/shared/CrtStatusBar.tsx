import React from "react";
import { cn } from "@/lib/utils";

interface CrtStatusBarProps {
  isMobile?: boolean;
  className?: string;
}

export function CrtStatusBar({ isMobile = false, className }: CrtStatusBarProps) {
  if (isMobile) {
    return (
      <footer
        className={cn(
          "bg-[#1C1914] border-t border-amber/30 px-2 py-1 flex items-center justify-between text-[10px] font-mono text-amber-dim z-30 select-none",
          className
        )}
      >
        <span>MEM: 640KB RAM</span>
        <span className="text-phosphor-green flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-phosphor-green animate-pulse inline-block" />
          CPU: 4.77MHz
        </span>
      </footer>
    );
  }

  return (
    <footer
      className={cn(
        "bg-[#1C1914] border-t border-amber/30 px-3 py-1 flex items-center justify-between text-xs font-mono text-amber-dim z-30 select-none",
        className
      )}
    >
      <div className="flex items-center gap-4">
        <span>MEM: 640KB RAM</span>
        <span className="hidden sm:inline">IRQ: 07</span>
        <span>DISPLAY: 80x25 AMBER CRT</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-phosphor-green flex items-center gap-1">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-phosphor-green animate-pulse" />
          CPU: 4.77 MHz
        </span>
        <span className="text-amber">PORT 80: LISTENING</span>
      </div>
    </footer>
  );
}
