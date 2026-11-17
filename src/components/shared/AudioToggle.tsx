"use client";

import React from "react";
import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

interface AudioToggleProps {
  soundEnabled: boolean;
  onToggle: () => void;
  variant?: "desktop" | "mobile";
  className?: string;
}

export function AudioToggle({
  soundEnabled,
  onToggle,
  variant = "desktop",
  className,
}: AudioToggleProps) {
  if (variant === "mobile") {
    return (
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          "flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono transition-colors",
          soundEnabled
            ? "text-phosphor-green border border-phosphor-green/40 hover:bg-phosphor-green/20"
            : "text-amber-dim border border-amber/30 hover:bg-amber/10",
          className
        )}
        title={soundEnabled ? "Mute Mechanical Audio" : "Enable Mechanical Audio"}
        aria-label="Toggle mechanical switch audio"
      >
        {soundEnabled ? <Volume2 size={11} /> : <VolumeX size={11} />}
        <span>{soundEnabled ? "SND" : "MUT"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "flex items-center gap-1.5 px-2 py-0.5 rounded-sm border font-mono text-xs transition-colors select-none",
        soundEnabled
          ? "border-phosphor-green/50 text-phosphor-green hover:bg-phosphor-green hover:text-dark-on-primary font-bold"
          : "border-amber/40 text-amber-dim hover:bg-amber/20",
        className
      )}
      title={soundEnabled ? "Mute Mechanical Audio" : "Enable Mechanical Audio"}
      aria-label="Toggle mechanical switch audio"
    >
      {soundEnabled ? (
        <>
          <Volume2 size={13} className="text-phosphor-green" />
          <span>AUDIO: ON</span>
        </>
      ) : (
        <>
          <VolumeX size={13} className="text-amber-dim" />
          <span>AUDIO: MUTE</span>
        </>
      )}
    </button>
  );
}
