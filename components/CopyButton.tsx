"use client";
// ─────────────────────────────────────────────────────────────────────────────
// components/CopyButton.tsx
// Copies text to clipboard and shows a "Copied!" confirmation.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react";

interface CopyButtonProps {
  text: string;
  style?: React.CSSProperties;
}

export default function CopyButton({ text, style }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      // Reset after 2 seconds
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fallback for browsers that don't support Clipboard API
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      title={copied ? "Copied!" : "Copy to clipboard"}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "6px",
        padding: "7px 14px",
        border: `1px solid ${copied ? "var(--success)" : "var(--border)"}`,
        borderRadius: "var(--radius-md)",
        background: copied ? "rgba(62, 207, 142, 0.1)" : "var(--bg-elevated)",
        color: copied ? "var(--success)" : "var(--text-secondary)",
        fontSize: "12px",
        fontFamily: "var(--font-mono)",
        cursor: "pointer",
        transition: "all var(--t-fast) ease",
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!copied) {
          (e.currentTarget as HTMLElement).style.borderColor =
            "var(--border-hover)";
          (e.currentTarget as HTMLElement).style.color = "var(--text-primary)";
        }
      }}
      onMouseLeave={(e) => {
        if (!copied) {
          (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
          (e.currentTarget as HTMLElement).style.color = "var(--text-secondary)";
        }
      }}
    >
      {/* Icon */}
      <span style={{ fontSize: "14px" }}>
        {copied ? "✓" : "⧉"}
      </span>
      {copied ? "Copied!" : "Copy Reply"}
    </button>
  );
}
