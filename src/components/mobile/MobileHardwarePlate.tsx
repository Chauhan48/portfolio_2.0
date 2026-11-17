"use client";

import React from "react";
import { ActivityLed } from "@/components/shared/ActivityLed";

interface MobileHardwarePlateProps {
  isDriveActive: boolean;
  activeKeyName: string;
}

export function MobileHardwarePlate({
  isDriveActive,
  activeKeyName,
}: MobileHardwarePlateProps) {
  return (
    <div className="flex items-center justify-between px-3 py-1 bg-[#CFC4AE] border border-[#B8AC93] text-[10px] font-mono text-[#3B3830] select-none">
      <div className="flex items-center gap-2">
        <span className="font-bold">DISK A:</span>
        <div className="w-12 h-1 bg-black border border-[#403B31]" />
        <ActivityLed active={isDriveActive} title="Disk A Activity" />
      </div>
      <div className="text-[#5A5240] font-bold">
        KEY:{" "}
        <span className="text-amber font-mono font-bold">
          {activeKeyName || "IDLE"}
        </span>
      </div>
    </div>
  );
}
