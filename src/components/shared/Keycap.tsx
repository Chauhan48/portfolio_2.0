"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { VirtualKey } from "@/types/portfolio";

interface KeycapProps {
  keyData: VirtualKey;
  isDepressed?: boolean;
  isMobile?: boolean;
  onClick?: (key: string) => void;
  className?: string;
}

export function Keycap({
  keyData,
  isDepressed = false,
  isMobile = false,
  onClick,
  className,
}: KeycapProps) {
  const { key, display, variant = "cream", widthClass, flex } = keyData;

  const variantClass = isMobile
    ? variant === "dark"
      ? "keycap-m-dark"
      : variant === "amber"
      ? "keycap-m-amber"
      : "keycap-m"
    : variant === "dark"
    ? "keycap-dark"
    : variant === "amber"
    ? "keycap-amber"
    : "keycap";

  const heightClass = isMobile ? "h-7 text-xs" : "h-9 text-xs";
  const flexClass = flex ? (isMobile ? "flex-1" : "flex-1 max-w-[56px]") : "";

  const renderContent = () => {
    if (typeof display === "string" && display.includes("\n")) {
      const [top, bottom] = display.split("\n");
      return (
        <span className="leading-tight text-center">
          <span>{top}</span>
          <br />
          <span>{bottom}</span>
        </span>
      );
    }
    return display || key;
  };

  return (
    <button
      type="button"
      data-key={key}
      onClick={() => onClick?.(key)}
      className={cn(
        variantClass,
        heightClass,
        flexClass,
        widthClass,
        "flex flex-col items-center justify-center font-mono font-bold cursor-pointer select-none transition-all",
        isDepressed && "key-active",
        className
      )}
    >
      {renderContent()}
    </button>
  );
}
