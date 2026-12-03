"use client";

import React from "react";
import { TabId } from "@/types/portfolio";
import { MobileSpeakerGrille } from "./MobileSpeakerGrille";
import { MobileTabBar } from "./MobileTabBar";
import { MobileTabView } from "./MobileTabView";
import { MobileHardwarePlate } from "./MobileHardwarePlate";
import { KeyboardMobile } from "./KeyboardMobile";
import { CrtStatusBar } from "@/components/shared/CrtStatusBar";

interface MobileCyberdeckProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  // Keyboard & hardware
  depressedKey: string | null;
  activeKeyName: string;
  onKeyClick: (key: string) => void;
  isDriveActive: boolean;
  soundEnabled: boolean;
  onToggleSound: () => void;
  // Contact & Transmission
  senderInput: string;
  onSenderChange: (val: string) => void;
  messageBuffer: string;
  onMessageChange: (val: string) => void;
  onClearBuffer: () => void;
  onTransmit: () => void;
  isTransmitting: boolean;
  transmitSuccess: boolean;
  transmitError: string | null;
}

export function MobileCyberdeck({
  activeTab,
  onSelectTab,
  depressedKey,
  activeKeyName,
  onKeyClick,
  isDriveActive,
  soundEnabled,
  onToggleSound,
  senderInput,
  onSenderChange,
  messageBuffer,
  onMessageChange,
  onClearBuffer,
  onTransmit,
  isTransmitting,
  transmitSuccess,
  transmitError,
}: MobileCyberdeckProps) {
  return (
    <div className="handheld-shell w-full max-w-[390px] rounded-2xl p-3 flex flex-col gap-3 min-h-[850px] shadow-2xl select-none mx-auto">
      {/* HANDHELD TOP SPEAKER GRILLE & BADGE */}
      <MobileSpeakerGrille />

      {/* CRT SCREEN SECTION */}
      <div className="handheld-bezel rounded-lg p-2 flex flex-col">
        <div className="crt-screen-mobile rounded border border-[#2B2821] overflow-hidden flex flex-col h-[460px] text-amber">
          {/* TOP OS BAR & HORIZONTAL SCROLLING TABS */}
          <MobileTabBar
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            soundEnabled={soundEnabled}
            onToggleSound={onToggleSound}
          />

          {/* CRT SCREEN CONTENT VIEWPORT */}
          <MobileTabView
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            senderInput={senderInput}
            onSenderChange={onSenderChange}
            messageBuffer={messageBuffer}
            onMessageChange={onMessageChange}
            onClearBuffer={onClearBuffer}
            onTransmit={onTransmit}
            isTransmitting={isTransmitting}
            transmitSuccess={transmitSuccess}
            transmitError={transmitError}
          />

          {/* CRT SCREEN STATUS LINE */}
          <CrtStatusBar isMobile={true} />
        </div>
      </div>

      {/* COMPACT 3.5" DISK BAY & STATUS */}
      <MobileHardwarePlate
        isDriveActive={isDriveActive}
        activeKeyName={activeKeyName}
      />

      {/* PHYSICAL MECHANICAL MOBILE KEYBOARD DOCK */}
      <KeyboardMobile
        depressedKey={depressedKey}
        onKeyClick={onKeyClick}
      />
    </div>
  );
}
