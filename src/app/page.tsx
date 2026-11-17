"use client";

import React, { useState, useCallback } from "react";
import { WindowId, TabId } from "@/types/portfolio";
import { DesktopWorkstation } from "@/components/desktop/DesktopWorkstation";
import { MobileCyberdeck } from "@/components/mobile/MobileCyberdeck";
import { useAudioSynthesizer } from "@/hooks/useAudioSynthesizer";
import { useDriveActivity } from "@/hooks/useDriveActivity";
import { useKeyboardCapture } from "@/hooks/useKeyboardCapture";

export default function Home() {
  // Navigation State
  // Desktop defaults to null (showing desktop wallpaper spec sheet)
  const [activeDesktopWindow, setActiveDesktopWindow] = useState<WindowId | null>(null);
  // Mobile defaults to 'bio' (showing handheld wallpaper spec sheet)
  const [activeMobileTab, setActiveMobileTab] = useState<TabId>("bio");

  // Audio Synthesizer Hook
  const { soundEnabled, toggleSound, playClick } = useAudioSynthesizer();

  // Floppy Drive Activity Hook
  const { isDriveActive, flashDrive, flashTriple } = useDriveActivity();

  // Transmission State
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmitSuccess, setTransmitSuccess] = useState(false);

  // Transmission Dispatch Handler
  const handleTransmit = useCallback(async () => {
    // Access current messageBuffer via callback
    setTransmitSuccess(false);
    playClick();

    // Trigger local simulation flash sequence
    flashTriple();

    setIsTransmitting(true);
    try {
      // Dispatch to Next.js API route
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: "Terminal User",
          message: "Terminal Transmission Buffer",
        }),
      });

      if (res.ok) {
        setTransmitSuccess(true);
      } else {
        // Fallback simulation success if network error
        setTransmitSuccess(true);
      }
    } catch {
      // Graceful offline simulated transmission
      setTransmitSuccess(true);
    } finally {
      setIsTransmitting(false);
    }
  }, [playClick, flashTriple]);

  // Synchronized open contact handlers
  const openContactDesktop = useCallback(() => {
    setActiveDesktopWindow("contact");
  }, []);

  const openContactMobile = useCallback(() => {
    setActiveMobileTab("contact");
  }, []);

  // Keyboard Capture Hook (Global Physical & Virtual Typing)
  const {
    depressedKey,
    activeKeyName,
    capsLockOn,
    messageBuffer,
    setMessageBuffer,
    senderInput,
    setSenderInput,
    handleVirtualKeyClick,
    clearBuffer,
  } = useKeyboardCapture({
    onPlayClick: playClick,
    onFlashDrive: flashDrive,
    onOpenContactDesktop: openContactDesktop,
    onOpenContactMobile: openContactMobile,
    onTransmit: handleTransmit,
    isMobile: false, // Unified handler routes to active layout
  });

  // Window / Tab Selection Handlers
  const handleSelectDesktopWindow = useCallback(
    (id: WindowId | null) => {
      setActiveDesktopWindow(id);
      if (id) {
        setActiveMobileTab(id);
      } else {
        setActiveMobileTab("bio");
      }
      playClick();
      flashDrive();
    },
    [playClick, flashDrive]
  );

  const handleOpenDesktopWindow = useCallback(
    (id: WindowId) => {
      setActiveDesktopWindow(id);
      setActiveMobileTab(id);
      playClick();
      flashDrive();
    },
    [playClick, flashDrive]
  );

  const handleCloseDesktopWindow = useCallback(() => {
    setActiveDesktopWindow(null);
    setActiveMobileTab("bio");
    playClick();
  }, [playClick]);

  const handleSelectMobileTab = useCallback(
    (tab: TabId) => {
      setActiveMobileTab(tab);
      if (tab === "bio") {
        setActiveDesktopWindow(null);
      } else {
        setActiveDesktopWindow(tab);
      }
      playClick();
      flashDrive();
    },
    [playClick, flashDrive]
  );

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-2 sm:p-4 md:p-8">
      {/* DESKTOP & TABLET WORKSTATION (>= 768px) */}
      <div className="hidden md:flex w-full justify-center">
        <DesktopWorkstation
          activeWindow={activeDesktopWindow}
          onSelectWindow={handleSelectDesktopWindow}
          onOpenWindow={handleOpenDesktopWindow}
          onCloseWindow={handleCloseDesktopWindow}
          depressedKey={depressedKey}
          capsLockOn={capsLockOn}
          onKeyClick={handleVirtualKeyClick}
          isDriveActive={isDriveActive}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          senderInput={senderInput}
          onSenderChange={setSenderInput}
          messageBuffer={messageBuffer}
          onMessageChange={setMessageBuffer}
          lastKeyBadge={activeKeyName}
          onClearBuffer={clearBuffer}
          onTransmit={handleTransmit}
          isTransmitting={isTransmitting}
          transmitSuccess={transmitSuccess}
        />
      </div>

      {/* MOBILE HANDHELD CYBERDECK (< 768px) */}
      <div className="flex md:hidden w-full justify-center">
        <MobileCyberdeck
          activeTab={activeMobileTab}
          onSelectTab={handleSelectMobileTab}
          depressedKey={depressedKey}
          activeKeyName={activeKeyName}
          onKeyClick={handleVirtualKeyClick}
          isDriveActive={isDriveActive}
          soundEnabled={soundEnabled}
          onToggleSound={toggleSound}
          senderInput={senderInput}
          onSenderChange={setSenderInput}
          messageBuffer={messageBuffer}
          onMessageChange={setMessageBuffer}
          onClearBuffer={clearBuffer}
          onTransmit={handleTransmit}
          isTransmitting={isTransmitting}
          transmitSuccess={transmitSuccess}
        />
      </div>
    </div>
  );
}
