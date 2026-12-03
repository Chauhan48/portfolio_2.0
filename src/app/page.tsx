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
  const [senderInput, setSenderInput] = useState("");
  const [messageBuffer, setMessageBuffer] = useState("");
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [transmitSuccess, setTransmitSuccess] = useState(false);
  const [transmitError, setTransmitError] = useState<string | null>(null);

  const handleSenderChange = useCallback((val: string) => {
    setSenderInput(val);
    setTransmitSuccess(false);
    setTransmitError(null);
  }, []);

  const handleMessageChange = useCallback((val: string) => {
    setMessageBuffer(val);
    setTransmitSuccess(false);
    setTransmitError(null);
  }, []);

  const handleUpdateMessageBuffer = useCallback(
    (updater: (prev: string) => string) => {
      setMessageBuffer(updater);
      setTransmitSuccess(false);
      setTransmitError(null);
    },
    []
  );

  const handleClearMessageBuffer = useCallback(() => {
    setMessageBuffer("");
    setTransmitSuccess(false);
    setTransmitError(null);
  }, []);

  // Transmission Dispatch Handler
  const handleTransmit = useCallback(async () => {
    if (isTransmitting) return;

    const trimmedMessage = messageBuffer.trim();
    if (!trimmedMessage) {
      setTransmitSuccess(false);
      setTransmitError("Transmission payload cannot be empty.");
      return;
    }

    setTransmitSuccess(false);
    setTransmitError(null);
    playClick();

    // Trigger local simulation flash sequence
    flashTriple();

    setIsTransmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender: senderInput.trim(),
          message: trimmedMessage,
        }),
      });

      const data: { error?: string } | null = await res.json().catch(() => null);

      if (res.ok) {
        setTransmitSuccess(true);
        setMessageBuffer("");
        setSenderInput("");
      } else {
        setTransmitError(data?.error || "Failed to dispatch signal via email.");
      }
    } catch {
      setTransmitError("Network error while dispatching signal.");
    } finally {
      setIsTransmitting(false);
    }
  }, [isTransmitting, messageBuffer, senderInput, playClick, flashTriple]);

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
    handleVirtualKeyClick,
    clearBuffer,
  } = useKeyboardCapture({
    onPlayClick: playClick,
    onFlashDrive: flashDrive,
    onOpenContactDesktop: openContactDesktop,
    onOpenContactMobile: openContactMobile,
    onTransmit: handleTransmit,
    onUpdateMessageBuffer: handleUpdateMessageBuffer,
    onClearMessageBuffer: handleClearMessageBuffer,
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
          onSenderChange={handleSenderChange}
          messageBuffer={messageBuffer}
          onMessageChange={handleMessageChange}
          lastKeyBadge={activeKeyName}
          onClearBuffer={clearBuffer}
          onTransmit={handleTransmit}
          isTransmitting={isTransmitting}
          transmitSuccess={transmitSuccess}
          transmitError={transmitError}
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
          onSenderChange={handleSenderChange}
          messageBuffer={messageBuffer}
          onMessageChange={handleMessageChange}
          onClearBuffer={clearBuffer}
          onTransmit={handleTransmit}
          isTransmitting={isTransmitting}
          transmitSuccess={transmitSuccess}
          transmitError={transmitError}
        />
      </div>
    </div>
  );
}
