import React from "react";

// Quiet scroll hint for full-height heroes: a thin gold line that draws
// downwards on a loop (CSS only, see .scroll-cue in index.css). Hidden from
// assistive tech, and the animation stops for reduced-motion users. Large
// screens only: on narrow ones it would sit over the hero buttons.
export const ScrollCue: React.FC = () => (
  <div
    aria-hidden="true"
    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center text-white/60"
  >
    <span className="text-[9px] uppercase tracking-[0.35em] mb-3 font-sans font-light">Scroll</span>
    <span className="scroll-cue block w-px h-12 bg-white/20 overflow-hidden" />
  </div>
);
