"use client";

import React from "react";
import { WindowId } from "@/types/portfolio";
import { AboutContent } from "@/components/views/AboutContent";
import { ExperienceContent } from "@/components/views/ExperienceContent";
import { ProjectsContent } from "@/components/views/ProjectsContent";
import { TechStackContent } from "@/components/views/TechStackContent";
import { ContactContent } from "@/components/views/ContactContent";
import { cn } from "@/lib/utils";

interface DesktopWindowManagerProps {
  activeWindow: WindowId | null;
  onCloseWindow: () => void;
  onNavigateToExperience: () => void;
  senderInput: string;
  onSenderChange: (val: string) => void;
  messageBuffer: string;
  onMessageChange: (val: string) => void;
  lastKeyBadge: string;
  onClearBuffer: () => void;
  onTransmit: () => void;
  isTransmitting: boolean;
  transmitSuccess: boolean;
}

export function DesktopWindowManager({
  activeWindow,
  onCloseWindow,
  onNavigateToExperience,
  senderInput,
  onSenderChange,
  messageBuffer,
  onMessageChange,
  lastKeyBadge,
  onClearBuffer,
  onTransmit,
  isTransmitting,
  transmitSuccess,
}: DesktopWindowManagerProps) {
  if (!activeWindow) return null;

  const isContact = activeWindow === "contact";

  const getWindowTitle = () => {
    switch (activeWindow) {
      case "about":
        return "DOSSIER://ABOUT_ME.TXT";
      case "experience":
        return "CAREER://LOG_RECORD.DAT";
      case "projects":
        return "PROJECTS://CATALOGUE.DIR";
      case "techstack":
        return "SYSTEM_SPECS://TECH_STACK.CFG";
      case "contact":
        return "COMMS_LINK://REACH_OUT.SH";
    }
  };

  const getMaxWidth = () => {
    switch (activeWindow) {
      case "about":
      case "techstack":
      case "contact":
        return "max-w-xl";
      case "experience":
      case "projects":
        return "max-w-2xl";
    }
  };

  return (
    <div className="relative z-20 flex items-center justify-center w-full h-full p-4 pointer-events-auto">
      <div
        className={cn(
          "w-full shadow-2xl border-2 transition-all duration-150 animate-in fade-in zoom-in-95",
          getMaxWidth(),
          isContact
            ? "border-phosphor-green bg-[#0E120E]"
            : "border-amber bg-[#12110D]"
        )}
      >
        {/* Window Title Bar */}
        <div
          className={cn(
            "px-3 py-1.5 flex items-center justify-between font-headline font-bold text-xs select-none",
            isContact
              ? "bg-phosphor-green text-[#0A100A]"
              : "bg-amber text-dark-on-primary"
          )}
        >
          <div className="flex items-center gap-2">
            <span
              className={cn(
                "inline-block w-2.5 h-2.5",
                isContact ? "bg-[#0A100A]" : "bg-dark-surface"
              )}
            />
            <span className="tracking-wide font-mono">{getWindowTitle()}</span>
          </div>
          <button
            type="button"
            onClick={onCloseWindow}
            className={cn(
              "px-2 py-0.5 bg-dark-surface font-mono text-[11px] hover:bg-black transition-colors cursor-pointer",
              isContact ? "text-phosphor-green" : "text-amber"
            )}
            title="Close this window"
          >
            [CLOSE X]
          </button>
        </div>

        {/* Window Content Body */}
        <div className="p-5 max-h-[380px] overflow-y-auto retro-scroll">
          {activeWindow === "about" && (
            <AboutContent onNavigateToExperience={onNavigateToExperience} />
          )}
          {activeWindow === "experience" && <ExperienceContent />}
          {activeWindow === "projects" && <ProjectsContent />}
          {activeWindow === "techstack" && <TechStackContent />}
          {activeWindow === "contact" && (
            <ContactContent
              senderInput={senderInput}
              onSenderChange={onSenderChange}
              messageBuffer={messageBuffer}
              onMessageChange={onMessageChange}
              lastKeyBadge={lastKeyBadge}
              onClearBuffer={onClearBuffer}
              onTransmit={onTransmit}
              isTransmitting={isTransmitting}
              transmitSuccess={transmitSuccess}
            />
          )}
        </div>
      </div>
    </div>
  );
}
