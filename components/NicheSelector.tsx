"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/NicheSelector.tsx
// Horizontal pill selector for business niche / context.
// ─────────────────────────────────────────────────────────────────────────────

import type { Niche, NicheOption } from "@/lib/types";

const NICHE_OPTIONS: NicheOption[] = [
  { value: "general",   label: "General",    icon: "⬡" },
  { value: "ecommerce", label: "E-Commerce",  icon: "⬢" },
  { value: "saas",      label: "SaaS",        icon: "⬡" },
  { value: "service",   label: "Service Biz", icon: "⬢" },
];

interface NicheSelectorProps {
  selected: Niche;
  onChange: (niche: Niche) => void;
  disabled?: boolean;
}

export default function NicheSelector({
  selected,
  onChange,
  disabled = false,
}: NicheSelectorProps) {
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
        Business Context
      </label>

      <div
        style={{
          display: "flex",
          gap: "6px",
          flexWrap: "wrap",
        }}
      >
        {NICHE_OPTIONS.map((option) => {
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
                gap: "6px",
                padding: "7px 14px",
                border: `1px solid ${isActive ? "var(--gold)" : "var(--border)"}`,
                borderRadius: "999px",
                background: isActive
                  ? "var(--gold-glow)"
                  : "transparent",
                cursor: disabled ? "not-allowed" : "pointer",
                opacity: disabled ? 0.5 : 1,
                transition: "all var(--t-fast) ease",
                color: isActive ? "var(--gold)" : "var(--text-secondary)",
                fontSize: "13px",
                fontFamily: "var(--font-body)",
                fontWeight: isActive ? 600 : 400,
                whiteSpace: "nowrap",
              }}
              onMouseEnter={(e) => {
                if (!disabled && !isActive) {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-hover)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--text-primary)";
                }
              }}
              onMouseLeave={(e) => {
                if (!disabled && !isActive) {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--text-secondary)";
                }
              }}
            >
              <span style={{ fontSize: "10px" }}>{option.icon}</span>
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
