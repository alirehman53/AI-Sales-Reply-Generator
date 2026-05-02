"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/BusinessContextInput.tsx
// Textarea where users describe their business so replies feel personal.
// Collapsible — open by default if value exists, collapsed otherwise.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

const MAX_CHARS = 1000;

// Placeholder examples that rotate to give the user ideas
const PLACEHOLDER = `e.g. We sell handmade leather wallets. Our USP is lifetime warranty and same-day dispatch. Price starts at $49. We target men aged 25–45 who value quality over price.`;

// Quick-fill templates users can click
const TEMPLATES = [
  {
    label: "E-Commerce Product",
    text: "We sell [product name]. Our USP is [key benefit]. Price starts at $[X]. We offer free shipping on orders over $[Y] and a 30-day return policy.",
  },
  {
    label: "SaaS Tool",
    text: "We offer [tool name], a [category] software that helps [target audience] to [main outcome]. Plans start at $[X]/mo. We have a free trial and onboarding support.",
  },
  {
    label: "Service Business",
    text: "We provide [service type] for [target clients]. Our team has [X] years of experience. We've helped [number]+ clients achieve [result]. Packages start at $[X].",
  },
];

interface BusinessContextInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function BusinessContextInput({
  value,
  onChange,
  disabled = false,
}: BusinessContextInputProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [showTemplates, setShowTemplates] = useState(false);

  const charCount = value.length;
  const isWarning = charCount / MAX_CHARS >= 0.8;
  const isDanger = charCount / MAX_CHARS >= 0.95;

  return (
    <div
      style={{
        border: `1px solid ${value.trim() ? "var(--border-hover)" : "var(--border)"}`,
        borderRadius: "var(--radius-lg)",
        background: "var(--bg-card)",
        overflow: "hidden",
        transition: "border-color var(--t-fast) ease",
      }}
    >
      {/* ── Header / Toggle ─────────────────────────────────────────────────── */}
      <button
        onClick={() => setIsExpanded((v) => !v)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 16px",
          background: "none",
          border: "none",
          cursor: "pointer",
          borderBottom: isExpanded ? "1px solid var(--border)" : "none",
          transition: "background var(--t-fast) ease",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLElement).style.background =
            "var(--bg-elevated)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLElement).style.background = "none")
        }
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          {/* Active indicator dot */}
          <div
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: value.trim() ? "var(--gold)" : "var(--border-hover)",
              boxShadow: value.trim() ? "0 0 6px var(--gold)" : "none",
              transition: "all var(--t-med) ease",
              flexShrink: 0,
            }}
          />
          <div style={{ textAlign: "left" }}>
            <div
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "var(--text-primary)",
                fontFamily: "var(--font-body)",
                lineHeight: 1.2,
              }}
            >
              Business Context
            </div>
            <div
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono)",
                marginTop: "2px",
              }}
            >
              {value.trim()
                ? "✓ Personalized replies enabled"
                : "Add details for personalized replies"}
            </div>
          </div>
        </div>

        {/* Chevron */}
        <span
          style={{
            color: "var(--text-muted)",
            fontSize: "12px",
            transition: "transform var(--t-fast) ease",
            transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
            display: "inline-block",
          }}
        >
          ▾
        </span>
      </button>

      {/* ── Expanded Content ─────────────────────────────────────────────────── */}
      {isExpanded && (
        <div style={{ padding: "16px" }}>
          {/* Quick-fill template buttons */}
          <div style={{ marginBottom: "12px" }}>
            <button
              onClick={() => setShowTemplates((v) => !v)}
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--gold-dim)",
                background: "none",
                border: "1px solid var(--border)",
                borderRadius: "999px",
                padding: "4px 12px",
                cursor: "pointer",
                transition: "all var(--t-fast) ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--gold-dim)";
                (e.currentTarget as HTMLElement).style.color = "var(--gold)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--border)";
                (e.currentTarget as HTMLElement).style.color =
                  "var(--gold-dim)";
              }}
            >
              {showTemplates ? "▴ Hide templates" : "▾ Quick-fill templates"}
            </button>

            {showTemplates && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                  marginTop: "10px",
                  animation: "fadeUp 0.2s var(--ease) both",
                }}
              >
                {TEMPLATES.map((t) => (
                  <button
                    key={t.label}
                    onClick={() => {
                      onChange(t.text);
                      setShowTemplates(false);
                    }}
                    disabled={disabled}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      border: "1px solid var(--border)",
                      borderRadius: "var(--radius-md)",
                      background: "transparent",
                      cursor: disabled ? "not-allowed" : "pointer",
                      transition: "all var(--t-fast) ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!disabled) {
                        (e.currentTarget as HTMLElement).style.borderColor =
                          "var(--gold-dim)";
                        (e.currentTarget as HTMLElement).style.background =
                          "var(--gold-glow)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "var(--border)";
                      (e.currentTarget as HTMLElement).style.background =
                        "transparent";
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: 600,
                        color: "var(--gold)",
                        fontFamily: "var(--font-mono)",
                        marginBottom: "4px",
                      }}
                    >
                      {t.label}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        fontFamily: "var(--font-body)",
                        lineHeight: 1.4,
                        overflow: "hidden",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                      }}
                    >
                      {t.text}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Textarea */}
          <textarea
            value={value}
            onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
            placeholder={PLACEHOLDER}
            rows={5}
            disabled={disabled}
            style={{
              width: "100%",
              padding: "12px 14px",
              background: "var(--bg-elevated)",
              border: `1px solid ${isDanger ? "var(--error)" : isWarning ? "var(--warning)" : "var(--border)"}`,
              borderRadius: "var(--radius-md)",
              color: "var(--text-primary)",
              fontFamily: "var(--font-body)",
              fontSize: "13px",
              lineHeight: 1.65,
              resize: "vertical",
              outline: "none",
              transition: "border-color var(--t-fast) ease",
              cursor: disabled ? "not-allowed" : "text",
              opacity: disabled ? 0.7 : 1,
            }}
            onFocus={(e) => {
              if (!disabled && !isDanger)
                (e.target as HTMLElement).style.borderColor = "var(--gold-dim)";
            }}
            onBlur={(e) => {
              (e.target as HTMLElement).style.borderColor = isDanger
                ? "var(--error)"
                : isWarning
                ? "var(--warning)"
                : "var(--border)";
            }}
          />

          {/* Footer: tips + char count */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              marginTop: "8px",
              gap: "12px",
            }}
          >
            <p
              style={{
                fontSize: "11px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono)",
                lineHeight: 1.5,
              }}
            >
              Include: product/service name · key benefits · pricing ·
              target audience · unique selling point
            </p>
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: isDanger
                  ? "var(--error)"
                  : isWarning
                  ? "var(--warning)"
                  : "var(--text-muted)",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {charCount} / {MAX_CHARS}
            </span>
          </div>

          {/* Clear button — only shown when there's content */}
          {value.trim() && (
            <button
              onClick={() => onChange("")}
              disabled={disabled}
              style={{
                marginTop: "10px",
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "0",
                transition: "color var(--t-fast) ease",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--error)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color =
                  "var(--text-muted)")
              }
            >
              ✕ Clear business context
            </button>
          )}
        </div>
      )}
    </div>
  );
}
