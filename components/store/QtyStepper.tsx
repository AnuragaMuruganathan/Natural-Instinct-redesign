"use client";

import { MAX_QTY } from "./CartProvider";

/** − n + control. 44px targets. */
export default function QtyStepper({
  value,
  onChange,
  label,
  size = "md",
}: {
  value: number;
  onChange: (n: number) => void;
  label: string;
  size?: "md" | "sm";
}) {
  const h = size === "sm" ? "h-11" : "h-12";
  const btn = `flex ${h} w-11 items-center justify-center text-lg transition-colors hover:bg-earth/5 disabled:cursor-not-allowed disabled:opacity-35`;
  return (
    <div role="group" aria-label={label} className={`inline-flex ${h} items-center rounded-full border border-earth/25`}>
      <button type="button" className={`${btn} rounded-l-full`} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        −
      </button>
      <output aria-live="polite" className="w-8 text-center tabular-nums">
        {value}
      </output>
      <button type="button" className={`${btn} rounded-r-full`} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase quantity">
        +
      </button>
    </div>
  );
}
