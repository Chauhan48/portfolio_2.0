"use client";

import React from "react";
import { TabId } from "@/types/portfolio";
import { LiveClock } from "@/components/shared/LiveClock";
import { AudioToggle } from "@/components/shared/AudioToggle";
import { cn } from "@/lib/utils";

interface MobileTabBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function MobileTabBar({
  activeTab,
  onSelectTab,
  soundEnabled,
  onToggleSound,
}: MobileTabBarProps) {
  const tabs: { id: TabId; label: string; isGreen?: boolean }[] = [
    { id: "bio", label: "[ SYSTEM_HOME ]" },
    { id: "about", label: "[ ABOUT ]" },
    { id: "experience", label: "[ EXPERIENCE_LOG ]" },
    { id: "projects", label: "[ PROJECT_ARCHIVE ]" },
    { id: "techstack", label: "[ TECH_STACK ]" },
    { id: "contact", label: "[ ESTABLISH_LINK ]", isGreen: true },
  ];

  return (
    <>
      {/* Top Handheld OS Status Bar */}
      <header className="bg-[#24211A] border-b border-amber/40 px-2 py-1 flex items-center justify-between text-[11px] font-mono z-30 select-none">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-amber">&gt;SYS_HOME</span>
          <span className="text-amber-dim">|</span>
          <LiveClock format="short" className="text-amber font-mono" />
        </div>

        <div className="flex items-center gap-2">
          <AudioToggle
            soundEnabled={soundEnabled}
            onToggle={onToggleSound}
            variant="mobile"
          />
          <div className="flex items-center gap-1.5 text-phosphor-green text-[10px]">
            <span className="w-1.5 h-1.5 rounded-full bg-phosphor-green inline-block animate-pulse" />
            <span>9600 BAUD</span>
          </div>
        </div>
      </header>

      {/* Horizontal Scrolling Retro Menu Tabs */}
      <nav className="bg-[#1C1A14] border-b border-amber/30 px-2 py-1 flex items-center gap-1 overflow-x-auto text-[11px] font-mono whitespace-nowrap retro-scroll z-30 select-none">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={cn(
                "px-2 py-0.5 rounded-xs transition-colors cursor-pointer",
                tab.isGreen
                  ? isActive
                    ? "bg-phosphor-green text-[#0A100A] font-bold"
                    : "text-phosphor-green font-bold hover:bg-phosphor-green hover:text-[#0A100A]"
                  : isActive
                  ? "bg-amber text-[#141002] font-bold"
                  : "text-amber hover:bg-amber hover:text-[#141002]"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </>
  );
}
