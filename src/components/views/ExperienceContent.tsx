import React from "react";
import { EXPERIENCE_DATA } from "@/constants/portfolioData";

interface ExperienceContentProps {
  isMobile?: boolean;
}

export function ExperienceContent({ isMobile = false }: ExperienceContentProps) {
  if (isMobile) {
    return (
      <div className="space-y-3 font-mono text-[11px]">
        {EXPERIENCE_DATA.map((role, idx) => (
          <div
            key={role.id}
            className={`border-l-2 ${
              idx === 0 ? "border-amber" : "border-amber/60"
            } pl-2.5 space-y-1`}
          >
            <div className="text-amber font-bold text-xs uppercase leading-snug">
              {role.title} @ {role.company}
            </div>
            <div className="text-[10px] text-amber-dim font-mono">
              {role.period} {"//"} {role.location}
            </div>
            {role.summary && (
              <p className="text-[10px] text-dark-on-surface/90 italic">
                {role.summary}
              </p>
            )}
            <ul className="list-disc list-inside text-dark-on-surface/80 space-y-0.5 pl-0.5 text-[10px]">
              {role.bullets.map((bullet, bIdx) => (
                <li key={bIdx} className="leading-tight">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="font-body text-body-sm text-dark-on-surface space-y-4">
      {EXPERIENCE_DATA.map((role, idx) => (
        <div
          key={role.id}
          className={`border-l-2 ${
            idx === 0
              ? "border-amber"
              : idx === 1
              ? "border-amber/60"
              : "border-amber/40"
          } pl-3.5 space-y-1.5`}
        >
          <div className="flex flex-wrap items-center justify-between gap-1">
            <h3 className="font-headline text-base font-bold text-amber uppercase tracking-wide">
              {role.title} @ {role.company}
            </h3>
            <span className="text-amber-dim font-mono text-xs">
              {role.period} {"//"} {role.location}
            </span>
          </div>

          {role.summary && (
            <p className="text-dark-on-surface/90 text-xs">
              {role.summary}
            </p>
          )}

          <ul className="list-disc list-inside text-dark-on-surface/80 space-y-1 pl-1 text-xs">
            {role.bullets.map((bullet, bIdx) => (
              <li key={bIdx} className="leading-relaxed">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
