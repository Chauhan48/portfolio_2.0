import React from "react";
import { TECH_STACK_DATA } from "@/constants/portfolioData";

interface TechStackContentProps {
  isMobile?: boolean;
}

export function TechStackContent({ isMobile = false }: TechStackContentProps) {
  if (isMobile) {
    return (
      <div className="space-y-3 font-mono text-[11px]">
        {TECH_STACK_DATA.map((cat, idx) => (
          <div key={idx} className="space-y-1">
            <span className="text-[11px] text-amber font-bold tracking-wide">
              &gt; {cat.category}:
            </span>
            <div className="grid grid-cols-2 gap-1 text-[10px]">
              {cat.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="border border-amber/30 bg-[#16140E] p-1.5 rounded-xs"
                >
                  <span className="text-amber font-bold">{skill.name}</span>
                  <p className="text-dark-on-surface/70 text-[9px] truncate">
                    {skill.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="font-body text-body-sm text-dark-on-surface space-y-4">
      {TECH_STACK_DATA.map((cat, idx) => (
        <div key={idx}>
          <h4 className="font-headline text-amber text-xs font-bold mb-1.5 tracking-wider uppercase">
            &gt; {cat.category}
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono">
            {cat.skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="border border-amber/30 p-2 bg-[#17150F] rounded-xs hover:border-amber/60 transition-colors"
              >
                <span className="text-amber font-bold">{skill.name}</span>
                <span className="text-dark-on-surface/70 block text-[11px]">
                  {skill.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
