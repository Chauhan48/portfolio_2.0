"use client";

import React from "react";
import { WindowId } from "@/types/portfolio";
import { DesktopMenuBar } from "./DesktopMenuBar";
import { DesktopWallpaper } from "./DesktopWallpaper";
import { DesktopWindowManager } from "./DesktopWindowManager";
import { DesktopHardwarePlate } from "./DesktopHardwarePlate";
import { KeyboardDesktop60 } from "./KeyboardDesktop60";
import { CrtStatusBar } from "@/components/shared/CrtStatusBar";

interface DesktopWorkstationProps {
  activeWindow: WindowId | null;
  onSelectWindow: (id: WindowId | null) => void;
  onOpenWindow: (id: WindowId) => void;
  onCloseWindow: () => void;
  // Keyboard & hardware
  depressedKey: string | null;
  capsLockOn: boolean;
  onKeyClick: (key: string) => void;
  isDriveActive: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  // Contact & Transmission
  senderInput: string;
  onSenderChange: (val: string) => void;
  messageBuffer: string;
  onMessageChange: (val: string) => void;
  lastKeyBadge: string;
  onClearBuffer: () => void;
  onTransmit: () => void;
  isTransmitting: boolean;
  transmitSuccess: boolean;
  transmitError: string | null;
}

export function DesktopWorkstation({
  activeWindow,
  onSelectWindow,
  onOpenWindow,
  onCloseWindow,
  depressedKey,
  capsLockOn,
  onKeyClick,
  isDriveActive,
  soundEnabled,
  onToggleSound,
  senderInput,
  onSenderChange,
  messageBuffer,
  onMessageChange,
  lastKeyBadge,
  onClearBuffer,
  onTransmit,
  isTransmitting,
  transmitSuccess,
  transmitError,
}: DesktopWorkstationProps) {
  return (
    <div className="chassis-case w-full max-w-[1040px] rounded-xl p-4 md:p-6 flex flex-col gap-4 mx-auto select-none">
      {/* TOP SECTION: CRT MONITOR SHELL */}
      <div className="screen-bezel rounded-lg p-3 md:p-4 flex flex-col">
        {/* CRT DISPLAY SCREEN */}
        <div className="crt-monitor-screen rounded border border-[#2B2821] overflow-hidden flex flex-col h-[440px] text-amber">
          {/* MACINTOSH-STYLE TOP MENU BAR */}
          <DesktopMenuBar
            activeWindow={activeWindow}
            onSelectWindow={onSelectWindow}
          />

          {/* DESKTOP WORKSPACE (WALLPAPER + FLOATING DOS WINDOWS) */}
          <main className="relative flex-1 p-4 md:p-6 overflow-hidden flex flex-col justify-between z-10">
            {/* Layer 0: Always present Desktop Wallpaper */}
            <DesktopWallpaper onOpenWindow={onOpenWindow} />

            {/* Layer 1: Floating DOS Window Manager */}
            <DesktopWindowManager
              activeWindow={activeWindow}
              onCloseWindow={onCloseWindow}
              onNavigateToExperience={() => onOpenWindow("experience")}
              senderInput={senderInput}
              onSenderChange={onSenderChange}
              messageBuffer={messageBuffer}
              onMessageChange={onMessageChange}
              lastKeyBadge={lastKeyBadge}
              onClearBuffer={onClearBuffer}
              onTransmit={onTransmit}
              isTransmitting={isTransmitting}
              transmitSuccess={transmitSuccess}
              transmitError={transmitError}
            />
          </main>

          {/* CRT BOTTOM STATUS BAR */}
          <CrtStatusBar isMobile={false} />
        </div>
      </div>

      {/* MIDDLE SECTION: HARDWARE BADGE & FLOPPY DRIVES */}
      <DesktopHardwarePlate
        isDriveActive={isDriveActive}
        soundEnabled={soundEnabled}
        onToggleSound={onToggleSound}
      />

      {/* BOTTOM SECTION: 60% MECHANICAL KEYBOARD DOCK */}
      <KeyboardDesktop60
        depressedKey={depressedKey}
        capsLockOn={capsLockOn}
        onKeyClick={onKeyClick}
      />
    </div>
  );
}
