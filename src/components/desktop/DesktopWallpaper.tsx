"use client";

import React from "react";
import { Folder, History, Cpu, Terminal } from "lucide-react";
import { WindowId } from "@/types/portfolio";
import { BIO_DATA } from "@/constants/portfolioData";

interface DesktopWallpaperProps {
  onOpenWindow: (id: WindowId) => void;
}

export function DesktopWallpaper({ onOpenWindow }: DesktopWallpaperProps) {
  return (
    <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-between select-none z-0">
      {/* Upper Bio Spec Sheet */}
      <div className="max-w-2xl space-y-3">
        <div className="inline-block border border-amber/30 bg-dark-surface/60 px-3 py-1 text-xs text-phosphor-green font-mono">
          {BIO_DATA.biosVersion}
        </div>
        <h1 className="font-headline text-3xl md:text-4xl text-amber uppercase amber-glow tracking-tight leading-none font-bold">
          {BIO_DATA.name}
        </h1>
        <p className="font-headline text-lg md:text-xl text-dark-on-surface/90 font-medium">
          {BIO_DATA.title}
        </p>
        <div className="border-l-2 border-amber/60 pl-3 py-1 space-y-1 text-xs text-dark-on-surface/80 font-mono">
          <p>&gt; SPECIALTY: {BIO_DATA.specialty}</p>
          <p>&gt; LOCATION: {BIO_DATA.location}</p>
          <p>&gt; MOTTO: {BIO_DATA.motto}</p>
        </div>
      </div>

      {/* Wallpaper Bottom Desktop Icons & Hint */}
      <div className="flex flex-wrap items-end justify-between border-t border-amber/20 pt-4 text-xs text-amber-dim font-mono">
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onOpenWindow("projects")}
            className="flex flex-col items-center gap-1 group text-center cursor-pointer"
          >
            <div className="w-10 h-10 border border-amber/60 bg-[#1A1710] flex items-center justify-center group-hover:bg-amber group-hover:text-dark-on-primary text-amber transition-colors">
              <Folder size={20} />
            </div>
            <span className="text-[11px] group-hover:text-amber">PROJECT_ARCHIVE</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenWindow("experience")}
            className="flex flex-col items-center gap-1 group text-center cursor-pointer"
          >
            <div className="w-10 h-10 border border-amber/60 bg-[#1A1710] flex items-center justify-center group-hover:bg-amber group-hover:text-dark-on-primary text-amber transition-colors">
              <History size={20} />
            </div>
            <span className="text-[11px] group-hover:text-amber">EXPERIENCE_LOG</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenWindow("techstack")}
            className="flex flex-col items-center gap-1 group text-center cursor-pointer"
          >
            <div className="w-10 h-10 border border-amber/60 bg-[#1A1710] flex items-center justify-center group-hover:bg-amber group-hover:text-dark-on-primary text-amber transition-colors">
              <Cpu size={20} />
            </div>
            <span className="text-[11px] group-hover:text-amber">DEV_PROFILE</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenWindow("contact")}
            className="flex flex-col items-center gap-1 group text-center cursor-pointer"
          >
            <div className="w-10 h-10 border border-phosphor-green/60 bg-[#1A1710] flex items-center justify-center text-phosphor-green group-hover:bg-phosphor-green group-hover:text-dark-on-primary transition-colors">
              <Terminal size={20} />
            </div>
            <span className="text-[11px] text-phosphor-green">ESTABLISH_LINK</span>
          </button>
        </div>

        <div className="text-right hidden sm:block">
          <span className="text-xs text-amber-dim">
            &gt; TIP: Use physical keyboard or click keys below to transmit.
          </span>
        </div>
      </div>
    </div>
  );
}
