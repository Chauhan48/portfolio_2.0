"use client";

import React from "react";
import { User, History, Folder, Terminal } from "lucide-react";
import { TabId } from "@/types/portfolio";
import { BIO_DATA } from "@/constants/portfolioData";
import { AboutContent } from "@/components/views/AboutContent";
import { ExperienceContent } from "@/components/views/ExperienceContent";
import { ProjectsContent } from "@/components/views/ProjectsContent";
import { TechStackContent } from "@/components/views/TechStackContent";
import { ContactContent } from "@/components/views/ContactContent";

interface MobileTabViewProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  senderInput: string;
  onSenderChange: (val: string) => void;
  messageBuffer: string;
  onMessageChange: (val: string) => void;
  onClearBuffer: () => void;
  onTransmit: () => void;
  isTransmitting: boolean;
  transmitSuccess: boolean;
  transmitError: string | null;
}

export function MobileTabView({
  activeTab,
  onSelectTab,
  senderInput,
  onSenderChange,
  messageBuffer,
  onMessageChange,
  onClearBuffer,
  onTransmit,
  isTransmitting,
  transmitSuccess,
  transmitError,
}: MobileTabViewProps) {
  return (
    <main className="relative flex-1 p-3 overflow-y-auto retro-scroll z-10 font-mono text-xs">
      {/* VIEW: BIO (WALLPAPER MODE) */}
      {activeTab === "bio" && (
        <div className="space-y-3">
          <div className="border border-amber/30 bg-[#12110D]/60 p-2 text-[10px] text-phosphor-green flex justify-between items-center">
            <span>ROM BIOS v4.2 NOMINAL</span>
            <span className="text-amber">PORT 80</span>
          </div>

          <div>
            <h1 className="font-headline text-2xl text-amber font-bold amber-glow uppercase tracking-tight leading-none mb-1">
              {BIO_DATA.name}
            </h1>
            <p className="font-headline text-xs font-semibold text-dark-on-surface/90">
              {BIO_DATA.title}
            </p>
          </div>

          <div className="border-l-2 border-amber/60 pl-2.5 py-1 text-[11px] text-dark-on-surface/80 space-y-1">
            <p>&gt; SPECIALTY: {BIO_DATA.specialty}</p>
            <p>&gt; LOCATION: {BIO_DATA.location}</p>
            <p>&gt; MOTTO: {BIO_DATA.motto}</p>
          </div>

          {/* Quick App Jump Icons */}
          <div className="pt-2 border-t border-amber/20 grid grid-cols-4 gap-2 text-center text-[10px]">
            <button
              type="button"
              onClick={() => onSelectTab("about")}
              className="border border-amber/40 bg-[#15130D] p-1.5 flex flex-col items-center gap-1 active:bg-amber active:text-black cursor-pointer transition-colors"
            >
              <User size={14} className="text-amber" />
              <span className="truncate w-full">ABOUT</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("experience")}
              className="border border-amber/40 bg-[#15130D] p-1.5 flex flex-col items-center gap-1 active:bg-amber active:text-black cursor-pointer transition-colors"
            >
              <History size={14} className="text-amber" />
              <span className="truncate w-full">EXP_LOG</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("projects")}
              className="border border-amber/40 bg-[#15130D] p-1.5 flex flex-col items-center gap-1 active:bg-amber active:text-black cursor-pointer transition-colors"
            >
              <Folder size={14} className="text-amber" />
              <span className="truncate w-full">ARCHIVE</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("contact")}
              className="border border-phosphor-green/50 bg-[#15130D] text-phosphor-green p-1.5 flex flex-col items-center gap-1 active:bg-phosphor-green active:text-black cursor-pointer transition-colors"
            >
              <Terminal size={14} className="text-phosphor-green" />
              <span className="truncate w-full">ESTABLISH_LINK</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW: ABOUT */}
      {activeTab === "about" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-1 font-bold font-headline text-[11px] uppercase flex items-center justify-between gap-2 min-w-0 select-none">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <span className="inline-block w-2 h-2 bg-[#0A100A] shrink-0" />
              <span className="tracking-wide font-mono truncate min-w-0" title="DOSSIER://ABOUT.TXT">
                DOSSIER://ABOUT.TXT
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
              <span className="opacity-75 hidden sm:inline">[OK]</span>
              <button
                type="button"
                onClick={() => onSelectTab("bio")}
                className="shrink-0 px-1.5 py-0.5 bg-dark-surface text-amber hover:bg-black font-mono text-[10px] transition-colors cursor-pointer select-none"
                title="Close window and return to SYSTEM_HOME"
              >
                [CLOSE X]
              </button>
            </div>
          </div>
          <AboutContent isMobile={true} />
        </div>
      )}

      {/* VIEW: WORK EXPERIENCE */}
      {activeTab === "experience" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-1 font-bold font-headline text-[11px] uppercase flex items-center justify-between gap-2 min-w-0 select-none">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <span className="inline-block w-2 h-2 bg-[#0A100A] shrink-0" />
              <span className="tracking-wide font-mono truncate min-w-0" title="CAREER://EXPERIENCE_LOG.DAT">
                CAREER://EXPERIENCE_LOG.DAT
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
              <span className="opacity-75 hidden sm:inline">2 RECORDS</span>
              <button
                type="button"
                onClick={() => onSelectTab("bio")}
                className="shrink-0 px-1.5 py-0.5 bg-dark-surface text-amber hover:bg-black font-mono text-[10px] transition-colors cursor-pointer select-none"
                title="Close window and return to SYSTEM_HOME"
              >
                [CLOSE X]
              </button>
            </div>
          </div>
          <ExperienceContent isMobile={true} />
        </div>
      )}

      {/* VIEW: PROJECTS */}
      {activeTab === "projects" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-1 font-bold font-headline text-[11px] uppercase flex items-center justify-between gap-2 min-w-0 select-none">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <span className="inline-block w-2 h-2 bg-[#0A100A] shrink-0" />
              <span className="tracking-wide font-mono truncate min-w-0" title="PROJECTS://PROJECT_ARCHIVE.DIR">
                PROJECTS://PROJECT_ARCHIVE.DIR
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
              <span className="opacity-75 hidden sm:inline">5 APPS</span>
              <button
                type="button"
                onClick={() => onSelectTab("bio")}
                className="shrink-0 px-1.5 py-0.5 bg-dark-surface text-amber hover:bg-black font-mono text-[10px] transition-colors cursor-pointer select-none"
                title="Close window and return to SYSTEM_HOME"
              >
                [CLOSE X]
              </button>
            </div>
          </div>
          <ProjectsContent isMobile={true} />
        </div>
      )}

      {/* VIEW: TECH STACK */}
      {activeTab === "techstack" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-1 font-bold font-headline text-[11px] uppercase flex items-center justify-between gap-2 min-w-0 select-none">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <span className="inline-block w-2 h-2 bg-[#0A100A] shrink-0" />
              <span className="tracking-wide font-mono truncate min-w-0" title="SYSTEM_SPECS://TECH_STACK.CFG">
                SYSTEM_SPECS://TECH_STACK.CFG
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
              <span className="opacity-75 hidden sm:inline">ACTIVE</span>
              <button
                type="button"
                onClick={() => onSelectTab("bio")}
                className="shrink-0 px-1.5 py-0.5 bg-dark-surface text-amber hover:bg-black font-mono text-[10px] transition-colors cursor-pointer select-none"
                title="Close window and return to SYSTEM_HOME"
              >
                [CLOSE X]
              </button>
            </div>
          </div>
          <TechStackContent isMobile={true} />
        </div>
      )}

      {/* VIEW: REACH OUT / CONTACT TRANSMITTER */}
      {activeTab === "contact" && (
        <div className="space-y-2.5">
          <div className="bg-phosphor-green text-[#0A100A] px-2 py-1 font-bold font-headline text-[11px] uppercase flex items-center justify-between gap-2 min-w-0 select-none">
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
              <span className="inline-block w-2 h-2 bg-[#0A100A] shrink-0 animate-pulse" />
              <span className="tracking-wide font-mono truncate min-w-0" title="COMMS_LINK://ESTABLISH_LINK.SH">
                COMMS_LINK://ESTABLISH_LINK.SH
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0 font-mono text-[10px]">
              <span className="opacity-80 hidden sm:inline">● LIVE</span>
              <button
                type="button"
                onClick={() => onSelectTab("bio")}
                className="shrink-0 px-1.5 py-0.5 bg-dark-surface text-phosphor-green hover:bg-black font-mono text-[10px] transition-colors cursor-pointer select-none"
                title="Close window and return to SYSTEM_HOME"
              >
                [CLOSE X]
              </button>
            </div>
          </div>
          <ContactContent
            senderInput={senderInput}
            onSenderChange={onSenderChange}
            messageBuffer={messageBuffer}
            onMessageChange={onMessageChange}
            onClearBuffer={onClearBuffer}
            onTransmit={onTransmit}
            isTransmitting={isTransmitting}
            transmitSuccess={transmitSuccess}
            transmitError={transmitError}
            isMobile={true}
          />
        </div>
      )}
    </main>
  );
}
