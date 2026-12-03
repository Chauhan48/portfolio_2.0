"use client";

import { useState, useEffect, useCallback, useRef } from "react";

interface UseKeyboardCaptureOptions {
  onPlayClick: () => void;
  onFlashDrive: () => void;
  onOpenContactDesktop: () => void;
  onOpenContactMobile: () => void;
  onTransmit: () => void;
  onUpdateMessageBuffer: (updater: (prev: string) => string) => void;
  onClearMessageBuffer: () => void;
  isMobile: boolean;
}

export function useKeyboardCapture({
  onPlayClick,
  onFlashDrive,
  onOpenContactDesktop,
  onOpenContactMobile,
  onTransmit,
  onUpdateMessageBuffer,
  onClearMessageBuffer,
  isMobile,
}: UseKeyboardCaptureOptions) {
  const [depressedKey, setDepressedKey] = useState<string | null>(null);
  const [activeKeyName, setActiveKeyName] = useState<string>("NONE");
  const [capsLockOn, setCapsLockOn] = useState<boolean>(false);

  const depressTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Trigger tactile visual & audio feedback
  const triggerKeyFeedback = useCallback(
    (keyStr: string) => {
      setActiveKeyName(keyStr.toUpperCase());
      setDepressedKey(keyStr);

      if (depressTimeoutRef.current) clearTimeout(depressTimeoutRef.current);
      depressTimeoutRef.current = setTimeout(() => {
        setDepressedKey(null);
      }, 140);

      onPlayClick();
      onFlashDrive();
    },
    [onPlayClick, onFlashDrive]
  );

  // Virtual key click handler
  const handleVirtualKeyClick = useCallback(
    (key: string) => {
      triggerKeyFeedback(key);

      // Automatically open contact window if closed
      if (isMobile) {
        onOpenContactMobile();
      } else {
        onOpenContactDesktop();
      }

      if (key === "Backspace" || key === "DEL") {
        onUpdateMessageBuffer((prev) => prev.slice(0, -1));
      } else if (key === "Enter" || key === "RETURN" || key === "SEND") {
        onTransmit();
      } else if (key === " " || key === "SPACE") {
        onUpdateMessageBuffer((prev) => prev + " ");
      } else if (key === "Tab") {
        onUpdateMessageBuffer((prev) => prev + "  ");
      } else if (key.length === 1) {
        onUpdateMessageBuffer((prev) => prev + key);
      }
    },
    [
      triggerKeyFeedback,
      isMobile,
      onOpenContactDesktop,
      onOpenContactMobile,
      onTransmit,
      onUpdateMessageBuffer,
    ]
  );

  // Physical hardware keyboard listener
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      triggerKeyFeedback(e.key);

      if (e.key === "CapsLock") {
        setCapsLockOn((prev) => !prev);
      }

      // Check if user is typing directly inside an input or textarea
      const activeEl = document.activeElement;
      const isInput =
        activeEl &&
        (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA");

      // If user is NOT already focused on an input and presses a normal typing key
      if (!isInput && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (isMobile) {
          onOpenContactMobile();
        } else {
          onOpenContactDesktop();
        }
        onUpdateMessageBuffer((prev) => prev + e.key);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    triggerKeyFeedback,
    isMobile,
    onOpenContactDesktop,
    onOpenContactMobile,
    onUpdateMessageBuffer,
  ]);

  const clearBuffer = useCallback(() => {
    onClearMessageBuffer();
    onPlayClick();
  }, [onClearMessageBuffer, onPlayClick]);

  return {
    depressedKey,
    activeKeyName,
    capsLockOn,
    handleVirtualKeyClick,
    clearBuffer,
  };
}
