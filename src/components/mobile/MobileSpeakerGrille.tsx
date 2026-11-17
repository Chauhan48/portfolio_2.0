import React from "react";

export function MobileSpeakerGrille() {
  return (
    <div className="flex items-center justify-between px-2 pt-1 pb-1 text-[11px] font-mono border-b border-[#B8AC93] select-none">
      <div className="flex items-center gap-1.5 font-headline font-bold text-[#3B3830]">
        <span className="w-2 h-2 bg-phosphor-green rounded-full inline-block animate-pulse" />
        <span>STITCH // POCKET-VT26</span>
      </div>
      {/* Speaker vents */}
      <div className="flex gap-1" aria-hidden="true">
        <span className="w-3 h-1 bg-[#8C8068] rounded-full inline-block" />
        <span className="w-3 h-1 bg-[#8C8068] rounded-full inline-block" />
        <span className="w-3 h-1 bg-[#8C8068] rounded-full inline-block" />
      </div>
    </div>
  );
}
