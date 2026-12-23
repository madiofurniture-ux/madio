import React from "react";

/** Neutral, on-brand tile for a piece or category that has no photo yet. */
export const PhotoPlaceholder: React.FC<{ label?: string; code?: string; className?: string }> = ({
  label = "Photo coming soon",
  code,
  className = "",
}) => (
  <div className={`absolute inset-0 flex flex-col items-center justify-center bg-[#EAE5DB] ${className}`}>
    <span className="block w-8 h-px bg-brand-gold mb-4" aria-hidden="true" />
    <span className="text-[10px] uppercase tracking-[0.3em] text-brand-grey">{label}</span>
    {code && <span className="mt-2 font-mono text-[11px] tracking-wider text-brand-grey/80">{code}</span>}
  </div>
);
