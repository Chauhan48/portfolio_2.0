"use client";

import { useState, useCallback } from "react";
import { playMechanicalClick } from "@/lib/audio";

export function useAudioSynthesizer() {
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const playClick = useCallback(() => {
    playMechanicalClick(soundEnabled);
  }, [soundEnabled]);

  return {
    soundEnabled,
    toggleSound,
    playClick,
  };
}
