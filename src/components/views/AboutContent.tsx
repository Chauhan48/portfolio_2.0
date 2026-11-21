import React from "react";
import { ABOUT_DATA } from "@/constants/portfolioData";

interface AboutContentProps {
  onNavigateToExperience?: () => void;
  isMobile?: boolean;
}

export function AboutContent({ onNavigateToExperience, isMobile = false }: AboutContentProps) {
  if (isMobile) {
    return (
      <div className="space-y-3 font-mono text-[11px] text-dark-on-surface">
        <p className="leading-relaxed text-dark-on-surface/90">
          {ABOUT_DATA.summary}
        </p>

        <div className="space-y-1.5 border-t border-amber/20 pt-2">
          <p>
            <span className="text-amber font-bold">&gt; Education:</span>{" "}
            {ABOUT_DATA.education.degree}, {ABOUT_DATA.education.institution} ({ABOUT_DATA.education.year})
          </p>
          <p>
            <span className="text-amber font-bold">&gt; Core Values:</span>{" "}
            {ABOUT_DATA.principles.join(", ")}.
          </p>
          <p>
            <span className="text-amber font-bold">&gt; Focus:</span>{" "}
            {ABOUT_DATA.focusAreas.join(", ")}.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="font-body text-body-md text-dark-on-surface space-y-4">
      <div className="border-b border-amber/30 pb-3">
        <h2 className="text-amber font-headline text-lg font-bold mb-1 tracking-wide">
          &gt; WHO AM I?
        </h2>
        <p className="text-body-sm leading-relaxed text-dark-on-surface/90">
          {ABOUT_DATA.summary}
        </p>
      </div>

      <div className="space-y-2 text-body-sm font-mono">
        <p>
          <span className="text-amber font-bold">&gt; Core Principles:</span>{" "}
          {ABOUT_DATA.principles.join(", ")}.
        </p>
        <p>
          <span className="text-amber font-bold">&gt; Education:</span>{" "}
          {ABOUT_DATA.education.degree}, {ABOUT_DATA.education.institution} ({ABOUT_DATA.education.year}).
        </p>
        <p>
          <span className="text-amber font-bold">&gt; Focus Areas:</span>{" "}
          {ABOUT_DATA.focusAreas.join(", ")}.
        </p>
      </div>

      {onNavigateToExperience && (
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onNavigateToExperience}
            className="px-3 py-1 bg-amber text-dark-on-primary text-body-sm font-bold font-headline rounded-sm hover:bg-amber/90 transition-colors cursor-pointer"
          >
            &gt; VIEW_EXPERIENCE_LOG &gt;&gt;
          </button>
        </div>
      )}
    </div>
  );
}
