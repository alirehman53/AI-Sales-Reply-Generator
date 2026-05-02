"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/HistoryPanel.tsx
// Shows past generated replies. Clicking one restores it to the output.
// History is kept in React state (no database — resets on page refresh).
// ─────────────────────────────────────────────────────────────────────────────

import type { HistoryItem } from "@/lib/types";

interface HistoryPanelProps {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

function timeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  return `${Math.floor(seconds / 3600)}h ago`;
}

const TONE_COLOR: Record<string, string> = {
  professional: "#7b8cde",
  friendly:     "#3ecf8e",
  urgent:       "#f5a623",
  soft:         "#c9a84c",
};

export default function HistoryPanel({
  items,
  onSelect,
  onClear,
}: HistoryPanelProps) {
  if (items.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "40px 20px",
          color: "var(--text-muted)",
          fontSize: "12px",
          fontFamily: "var(--font-mono)",
        }}
      >
        No history yet.
        <br />
        Generate a reply to start.
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "12px",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-mono)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--text-muted)",
          }}
        >
          History ({items.length})
        </span>
        <button
          onClick={onClear}
          style={{
            fontSize: "11px",
            fontFamily: "var(--font-mono)",
            color: "var(--text-muted)",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "2px 6px",
            borderRadius: "4px",
            transition: "color var(--t-fast) ease",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "var(--error)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.color = "var(--text-muted)")
          }
        >
          Clear all
        </button>
      </div>

      {/* Items */}
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {items.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            style={{
              display: "block",
              width: "100%",
              textAlign: "left",
              padding: "12px 14px",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-md)",
              background: "var(--bg-card)",
              cursor: "pointer",
              transition: "all var(--t-fast) ease",
              animation: `fadeUp 0.3s var(--ease) ${index * 0.05}s both`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border-hover)";
              (e.currentTarget as HTMLElement).style.background =
                "var(--bg-elevated)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--border)";
              (e.currentTarget as HTMLElement).style.background =
                "var(--bg-card)";
            }}
          >
            {/* Top row: tone badge + time */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "10px",
                  fontFamily: "var(--font-mono)",
                  color: TONE_COLOR[item.tone] || "var(--gold)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                {item.tone} · {item.niche}
              </span>
              <span
                style={{
                  fontSize: "10px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                }}
              >
                {timeAgo(item.createdAt)}
              </span>
            </div>

            {/* Preview of input */}
            <p
              style={{
                fontSize: "12px",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-body)",
                lineHeight: 1.4,
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {item.inputMessage}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
