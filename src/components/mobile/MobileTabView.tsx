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
              <span>ABOUT</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("experience")}
              className="border border-amber/40 bg-[#15130D] p-1.5 flex flex-col items-center gap-1 active:bg-amber active:text-black cursor-pointer transition-colors"
            >
              <History size={14} className="text-amber" />
              <span>CAREER</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("projects")}
              className="border border-amber/40 bg-[#15130D] p-1.5 flex flex-col items-center gap-1 active:bg-amber active:text-black cursor-pointer transition-colors"
            >
              <Folder size={14} className="text-amber" />
              <span>PROJECTS</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectTab("contact")}
              className="border border-phosphor-green/50 bg-[#15130D] text-phosphor-green p-1.5 flex flex-col items-center gap-1 active:bg-phosphor-green active:text-black cursor-pointer transition-colors"
            >
              <Terminal size={14} className="text-phosphor-green" />
              <span>CONTACT</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW: ABOUT */}
      {activeTab === "about" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-0.5 font-bold font-headline text-[11px] uppercase flex justify-between">
            <span>DOSSIER://ABOUT.TXT</span>
            <span>[OK]</span>
          </div>
          <AboutContent isMobile={true} />
        </div>
      )}

      {/* VIEW: WORK EXPERIENCE */}
      {activeTab === "experience" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-0.5 font-bold font-headline text-[11px] uppercase flex justify-between">
            <span>CAREER://LOG_RECORD.DAT</span>
            <span>2 RECORDS</span>
          </div>
          <ExperienceContent isMobile={true} />
        </div>
      )}

      {/* VIEW: PROJECTS */}
      {activeTab === "projects" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-0.5 font-bold font-headline text-[11px] uppercase flex justify-between">
            <span>PROJECTS://CATALOGUE.DIR</span>
            <span>5 APPS</span>
          </div>
          <ProjectsContent isMobile={true} />
        </div>
      )}

      {/* VIEW: TECH STACK */}
      {activeTab === "techstack" && (
        <div className="space-y-3">
          <div className="bg-amber text-[#141002] px-2 py-0.5 font-bold font-headline text-[11px] uppercase flex justify-between">
            <span>SYSTEM_SPECS://STACK.CFG</span>
            <span>ACTIVE</span>
          </div>
          <TechStackContent isMobile={true} />
        </div>
      )}

      {/* VIEW: REACH OUT / CONTACT TRANSMITTER */}
      {activeTab === "contact" && (
        <div className="space-y-2.5">
          <div className="bg-phosphor-green text-[#0A100A] px-2 py-0.5 font-bold font-headline text-[11px] uppercase flex justify-between items-center">
            <span>COMMS_LINK://REACH_OUT.SH</span>
            <span className="animate-pulse">● LIVE</span>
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
            isMobile={true}
          />
        </div>
      )}
    </main>
  );
}
