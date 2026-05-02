"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/CharCounter.tsx
// Shows character count and warns as the user approaches the 2000 char limit.
// ─────────────────────────────────────────────────────────────────────────────

interface CharCounterProps {
  current: number;
  max: number;
}

export default function CharCounter({ current, max }: CharCounterProps) {
  const percentage = current / max;
  const isWarning = percentage >= 0.75;
  const isDanger = percentage >= 0.9;

  const color = isDanger
    ? "var(--error)"
    : isWarning
    ? "var(--warning)"
    : "var(--text-muted)";

  return (
    <span
      style={{
        fontSize: "11px",
        fontFamily: "var(--font-mono)",
        color,
        transition: "color var(--t-fast) ease",
      }}
    >
      {current} / {max}
    </span>
  );
}
