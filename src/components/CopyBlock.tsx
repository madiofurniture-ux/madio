import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

/** Specification text with a copy button. */
export const CopyBlock: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      window.setTimeout(() => setDone(false), 2200);
    } catch {
      setDone(false);
    }
  };
  return (
    <div className="border border-black/10 bg-warm-white">
      <div className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-3">
        <span className="text-xs text-brand-grey">{label}</span>
        <button
          type="button"
          onClick={copy}
          className="no-print inline-flex items-center gap-2 text-xs text-brand-black hover:text-brand-gold transition-colors"
        >
          {done ? <Check size={14} /> : <Copy size={14} />} {done ? "Copied" : "Copy text"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-brand-black p-5">{text}</pre>
    </div>
  );
};
