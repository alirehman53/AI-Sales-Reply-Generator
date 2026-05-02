"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/ReplyOutput.tsx
// Displays the generated sales reply with animation and copy button.
// ─────────────────────────────────────────────────────────────────────────────

import CopyButton from "./CopyButton";

interface ReplyOutputProps {
  reply: string;
  isLoading: boolean;
  error?: string;
}

export default function ReplyOutput({
  reply,
  isLoading,
  error,
}: ReplyOutputProps) {
  // ── Loading State ──────────────────────────────────────────────────────────
  if (isLoading) {
    return (
      <div
        style={{
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          background: "var(--bg-card)",
          padding: "28px",
          animation: "pulse-border 1.5s ease infinite",
        }}
      >
        {/* Skeleton lines */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {[85, 70, 90, 50].map((width, i) => (
            <div
              key={i}
              style={{
                height: "14px",
                borderRadius: "4px",
                width: `${width}%`,
                background:
                  "linear-gradient(90deg, var(--bg-elevated) 25%, var(--border) 50%, var(--bg-elevated) 75%)",
                backgroundSize: "200% 100%",
                animation: `shimmer 1.6s ease infinite`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            color: "var(--text-muted)",
            fontSize: "12px",
            fontFamily: "var(--font-mono)",
          }}
        >
          {/* Spinner */}
          <div
            style={{
              width: "14px",
              height: "14px",
              border: "2px solid var(--border)",
              borderTopColor: "var(--gold)",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
            }}
          />
          Generating your reply...
        </div>
      </div>
    );
  }

  // ── Error State ────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div
        style={{
          border: "1px solid rgba(255, 92, 92, 0.4)",
          borderRadius: "var(--radius-lg)",
          background: "rgba(255, 92, 92, 0.05)",
          padding: "24px",
          animation: "fadeIn 0.3s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "8px",
          }}
        >
          <span style={{ color: "var(--error)", fontSize: "16px" }}>⚠</span>
          <span
            style={{
              color: "var(--error)",
              fontSize: "12px",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            Generation Failed
          </span>
        </div>
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "14px",
            lineHeight: 1.6,
          }}
        >
          {error}
        </p>
      </div>
    );
  }

  // ── Empty State ────────────────────────────────────────────────────────────
  if (!reply) {
    return (
      <div
        style={{
          border: "1px dashed var(--border)",
          borderRadius: "var(--radius-lg)",
          background: "transparent",
          padding: "40px 28px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "12px",
          minHeight: "180px",
        }}
      >
        <div
          style={{
            width: "40px",
            height: "40px",
            border: "1px solid var(--border)",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-muted)",
            fontSize: "18px",
          }}
        >
          ◈
        </div>
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "13px",
            fontFamily: "var(--font-mono)",
            textAlign: "center",
          }}
        >
          Your AI-generated reply will appear here
        </p>
      </div>
    );
  }

  // ── Success State ──────────────────────────────────────────────────────────
  return (
    <div
      style={{
        border: "1px solid var(--gold-dim)",
        borderRadius: "var(--radius-lg)",
        background: "var(--bg-card)",
        overflow: "hidden",
        animation: "fadeUp 0.4s var(--ease) both",
        boxShadow: "0 0 40px rgba(201, 168, 76, 0.06)",
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "14px 20px",
          borderBottom: "1px solid var(--border)",
          background: "var(--bg-elevated)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "var(--gold)",
              boxShadow: "0 0 8px var(--gold)",
            }}
          />
          <span
            style={{
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--text-muted)",
            }}
          >
            Generated Reply
          </span>
        </div>

        <CopyButton text={reply} />
      </div>

      {/* Reply text */}
      <div style={{ padding: "24px" }}>
        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.75,
            color: "var(--text-primary)",
            fontFamily: "var(--font-body)",
            fontWeight: 300,
            letterSpacing: "0.01em",
          }}
        >
          {reply}
        </p>
      </div>

      {/* Footer hint */}
      <div
        style={{
          padding: "12px 24px",
          borderTop: "1px solid var(--border)",
          display: "flex",
          alignItems: "center",
          gap: "6px",
        }}
      >
        <span style={{ color: "var(--success)", fontSize: "10px" }}>●</span>
        <span
          style={{
            fontSize: "11px",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          Review before sending — never paste blindly
        </span>
      </div>
    </div>
  );
}
