import React from "react";
import { PROJECTS_DATA } from "@/constants/portfolioData";
import { cn } from "@/lib/utils";

interface ProjectsContentProps {
  isMobile?: boolean;
}

export function ProjectsContent({ isMobile = false }: ProjectsContentProps) {
  if (isMobile) {
    return (
      <div className="space-y-2.5 font-mono text-[11px]">
        {PROJECTS_DATA.map((proj) => (
          <div
            key={proj.id}
            className="border border-amber/40 bg-[#16140E] p-2 space-y-1 rounded-xs"
          >
            <div className="flex justify-between items-center">
              <span className="font-bold text-amber text-[11px]">&gt; {proj.name}</span>
              <span className="text-[9px] text-phosphor-green">{proj.tag}</span>
            </div>
            <p className="text-[10px] text-dark-on-surface/80 leading-normal">
              {proj.description}
            </p>
            <div className="text-[9px] text-amber-dim flex justify-between items-center border-t border-amber/20 pt-1">
              <span className="truncate max-w-[180px]">{proj.techStack}</span>
              {proj.repoUrl ? (
                <a
                  href={proj.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-amber hover:text-amber-dim px-1"
                >
                  VIEW_SRC &gt;
                </a>
              ) : (
                <span className="text-amber-dim/70">ARCHIVED</span>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 font-body">
      {PROJECTS_DATA.map((proj) => (
        <div
          key={proj.id}
          className="border border-amber/40 bg-[#16140E] p-3 rounded-sm flex flex-col justify-between hover:border-amber/70 transition-colors"
        >
          <div>
            <div className="flex items-center justify-between mb-1 gap-2">
              <h4 className="font-headline font-bold text-amber text-sm tracking-wide">
                &gt; {proj.name}
              </h4>
              <span className="text-[10px] text-phosphor-green font-mono whitespace-nowrap">
                {proj.tag}
              </span>
            </div>
            <p className="text-xs text-dark-on-surface/80 mb-2 leading-relaxed">
              {proj.description}
            </p>
            <ul className="list-disc list-inside text-[11px] text-dark-on-surface/60 space-y-0.5 mb-2 font-mono">
              {proj.features.map((feat, fIdx) => (
                <li key={fIdx}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="border-t border-amber/20 pt-2 flex items-center justify-between text-xs font-mono">
            <span className="text-amber-dim text-[11px] truncate max-w-[190px]">
              {proj.techStack}
            </span>
            {proj.repoUrl ? (
              <a
                href={proj.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber underline hover:bg-amber hover:text-dark-on-primary px-1 transition-colors"
              >
                SRC_REPO &gt;
              </a>
            ) : (
              <span className="text-amber-dim/70 text-[11px]">[INTERNAL_BUILD]</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
