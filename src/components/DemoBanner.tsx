import React from "react";
import { siteConfig } from "@/config/site";

export function DemoBanner() {
  return (
    <div
      role="region"
      aria-label="Demonstration Notice"
      className="bg-[#252923] text-[#E8DECE] text-xs py-2 px-4 border-b border-[#354237]/40"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
        <p className="font-light tracking-wide">
          <span className="font-medium text-[#F8F5EE] uppercase tracking-widest text-[10px] mr-2 px-1.5 py-0.5 bg-[#354237] rounded-xs">
            Concept Project
          </span>
          {siteConfig.conceptNote}
        </p>
        <span className="text-[#E8DECE]/70 text-[11px] shrink-0">
          Sample architecture & illustrative nightly rates only
        </span>
      </div>
    </div>
  );
}
