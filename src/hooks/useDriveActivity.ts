"use client";

import { useState, useCallback, useRef } from "react";

export function useDriveActivity() {
  const [isDriveActive, setIsDriveActive] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const flashDrive = useCallback((duration: number = 120) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsDriveActive(true);
    timeoutRef.current = setTimeout(() => {
      setIsDriveActive(false);
    }, duration);
  }, []);

  const flashTriple = useCallback(() => {
    flashDrive(120);
    setTimeout(() => flashDrive(120), 160);
    setTimeout(() => flashDrive(120), 320);
  }, [flashDrive]);

  return {
    isDriveActive,
    flashDrive,
    flashTriple,
  };
}
