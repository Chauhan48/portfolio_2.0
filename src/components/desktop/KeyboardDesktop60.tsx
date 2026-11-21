"use client";

import React from "react";
import { Keycap } from "@/components/shared/Keycap";
import { DESKTOP_KEYBOARD_ROWS } from "@/constants/keyboardLayouts";

interface KeyboardDesktop60Props {
  depressedKey: string | null;
  capsLockOn?: boolean;
  onKeyClick: (key: string) => void;
}

export function KeyboardDesktop60({
  depressedKey,
  capsLockOn = false,
  onKeyClick,
}: KeyboardDesktop60Props) {
  return (
    <div className="bg-[#C8BD9F] p-3 sm:p-4 md:p-5 rounded-lg border-2 border-[#A89D85] shadow-inner flex flex-col gap-2 select-none">
      {/* Keyboard Status Header */}
      <div className="flex items-center justify-between pb-1 border-b border-[#B0A58D] text-xs font-mono text-[#544E3F]">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#383329]">
            &gt; INTEGRATED MECHANICAL KEYBOARD (60% VINTAGE LAYOUT)
          </span>
          <span className="hidden lg:inline text-amber-dim font-bold">
            {"// CLICK ANY KEY OR TYPE ON YOUR PHYSICAL KEYBOARD"}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-[11px]">
            <span
              className={`w-2 h-2 rounded-full border border-black inline-block transition-colors ${
                capsLockOn ? "bg-[#33FF33] shadow-[0_0_6px_#33FF33]" : "bg-[#2E2818]"
              }`}
            />
            CAPS
          </span>
          <span className="flex items-center gap-1.5 text-[11px]">
            <span className="w-2 h-2 rounded-full bg-[#2E2818] border border-black inline-block" />
            SCROLL
          </span>
        </div>
      </div>

      {/* 5-Row Matrix Container */}
      <div className="flex flex-col gap-1.5 pt-1">
        {DESKTOP_KEYBOARD_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="flex gap-1 justify-center w-full">
            {row.map((k, kIdx) => {
              const isMatch =
                depressedKey !== null &&
                k.key.toLowerCase() === depressedKey.toLowerCase();
              return (
                <Keycap
                  key={kIdx}
                  keyData={k}
                  isDepressed={isMatch}
                  isMobile={false}
                  onClick={onKeyClick}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
