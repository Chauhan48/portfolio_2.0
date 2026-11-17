"use client";

import React from "react";
import { ActivityLed } from "@/components/shared/ActivityLed";
import { AudioToggle } from "@/components/shared/AudioToggle";

interface DesktopHardwarePlateProps {
  isDriveActive: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function DesktopHardwarePlate({
  isDriveActive,
  soundEnabled,
  onToggleSound,
}: DesktopHardwarePlateProps) {
  return (
    <div className="flex flex-wrap items-center justify-between px-4 py-2 border-t border-b border-[#B8AC93] bg-[#CFC4AE] text-key-dark select-none gap-2">
      {/* Hardware Manufacturer Plate & Serial */}
      <div className="flex items-center gap-3">
        <div className="border-2 border-key-dark/70 bg-[#28251E] text-amber px-3 py-1 font-headline font-bold tracking-widest text-xs flex items-center gap-2">
          <span className="w-2 h-2 bg-phosphor-green rounded-none inline-block" />
          <span>STITCH MODEL VT-2026 // WORKSTATION</span>
        </div>
        <span className="text-xs font-mono text-key-dark/80 hidden sm:inline">
          SERIAL NO. 08492-REV.B
        </span>
      </div>

      {/* Center Audio Switch & Floppy Bays */}
      <div className="flex items-center gap-4 sm:gap-6">
        <AudioToggle
          soundEnabled={soundEnabled}
          onToggle={onToggleSound}
          variant="desktop"
        />

        {/* Floppy Drive Bays with Activity LEDs */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Drive A: System Disk */}
          <div className="flex items-center gap-2 bg-[#2D2A23] p-1.5 rounded border border-[#6B6250]">
            <span className="text-[10px] font-mono text-amber font-bold">DRIVE A:</span>
            <div className="w-14 sm:w-16 h-1.5 bg-black border border-[#403B31]" />
            <ActivityLed active={isDriveActive} title="Drive A Activity" />
          </div>

          {/* Drive B: User Projects */}
          <div className="hidden sm:flex items-center gap-2 bg-[#2D2A23] p-1.5 rounded border border-[#6B6250]">
            <span className="text-[10px] font-mono text-amber font-bold">DRIVE B:</span>
            <div className="w-14 sm:w-16 h-1.5 bg-black border border-[#403B31]" />
            <ActivityLed active={isDriveActive} title="Drive B Activity" />
          </div>
        </div>
      </div>
    </div>
  );
}
