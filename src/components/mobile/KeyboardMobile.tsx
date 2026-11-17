"use client";

import React from "react";
import { Keycap } from "@/components/shared/Keycap";
import { MOBILE_KEYBOARD_ROWS } from "@/constants/keyboardLayouts";

interface KeyboardMobileProps {
  depressedKey: string | null;
  onKeyClick: (key: string) => void;
}

export function KeyboardMobile({
  depressedKey,
  onKeyClick,
}: KeyboardMobileProps) {
  return (
    <div className="bg-[#C8BD9F] p-2.5 rounded-lg border-2 border-[#A89D85] shadow-inner flex flex-col gap-1.5 select-none">
      <div className="flex justify-between items-center text-[10px] font-mono text-[#544E3F] border-b border-[#B0A58D] pb-1">
        <span className="font-bold">&gt; COMPACT KEYBOARD MATRIX</span>
        <span>TAP KEYS TO REACH OUT</span>
      </div>

      <div className="flex flex-col gap-1 pt-1">
        {MOBILE_KEYBOARD_ROWS.map((row, rIdx) => (
          <div
            key={rIdx}
            className={`flex gap-1 justify-center w-full ${
              rIdx === 1 ? "px-1.5" : ""
            }`}
          >
            {row.map((k, kIdx) => {
              const isMatch =
                depressedKey !== null &&
                k.key.toLowerCase() === depressedKey.toLowerCase();
              return (
                <Keycap
                  key={kIdx}
                  keyData={k}
                  isDepressed={isMatch}
                  isMobile={true}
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
