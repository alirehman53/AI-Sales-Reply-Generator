"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/ToneSelector.tsx
// Renders the 4 tone buttons. Visually shows which is selected.
// ─────────────────────────────────────────────────────────────────────────────

import type { Tone, ToneOption } from "@/lib/types";

const TONE_OPTIONS: ToneOption[] = [
  {
    value: "professional",
    label: "Professional",
    description: "Confident & polished",
    icon: "◈",
  },
  {
    value: "friendly",
    label: "Friendly",
    description: "Warm & approachable",
    icon: "◎",
  },
  {
    value: "urgent",
    label: "Urgent",
    description: "Soft scarcity & FOMO",
    icon: "◆",
  },
  {
    value: "soft",
    label: "Soft",
    description: "Low-pressure guidance",
    icon: "◌",
  },
];

interface ToneSelectorProps {
  selected: Tone;
  onChange: (tone: Tone) => void;
  disabled?: boolean;
}

export default function ToneSelector({
  selected,
  onChange,
  disabled = false,
}: ToneSelectorProps) {
  return (
    <div>
      <label
        style={{
          display: "block",
          fontSize: "11px",
          fontFamily: "var(--font-mono)",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: "var(--text-muted)",
          marginBottom: "10px",
        }}
      >
        Reply Tone
      </label>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "8px",
        }}
      >
        {TONE_OPTIONS.map((option) => {
          const isActive = selected === option.value;
          return (
            <button
              key={option.value}
              onClick={() => onChange(option.value)}
              disabled={disabled}
              aria-pressed={isActive}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px",
                border: `1px solid ${isActive ? "var(--gold)" : "var(--border)"}`,
                borderRadius: "var(--radius-md)",
                background: isActive
                  ? "var(--gold-glow)"
                  : "var(--bg-card)",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                transition: "all var(--t-fast) ease",
                textAlign: "left",
                width: "100%",
              }}
              onMouseEnter={(e) => {
                if (!disabled && !isActive) {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-hover)";
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--bg-elevated)";
                }
              }}
              onMouseLeave={(e) => {
                if (!disabled && !isActive) {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border)";
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--bg-card)";
                }
              }}
            >
              {/* Icon */}
              <span
                style={{
                  fontSize: "18px",
                  color: isActive ? "var(--gold)" : "var(--text-muted)",
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                {option.icon}
              </span>

              {/* Text */}
              <div>
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: isActive
                      ? "var(--gold)"
                      : "var(--text-primary)",
                    fontFamily: "var(--font-body)",
                    lineHeight: 1.2,
                  }}
                >
                  {option.label}
                </div>
                <div
                  style={{
                    fontSize: "11px",
                    color: "var(--text-muted)",
                    fontFamily: "var(--font-mono)",
                    marginTop: "2px",
                  }}
                >
                  {option.description}
                </div>
              </div>

              {/* Active dot */}
              {isActive && (
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "var(--gold)",
                    marginLeft: "auto",
                    flexShrink: 0,
                    boxShadow: "0 0 6px var(--gold)",
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
