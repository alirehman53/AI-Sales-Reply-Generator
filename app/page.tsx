"use client";
// ─────────────────────────────────────────────────────────────────────────────
// app/page.tsx
// Main page — the complete AI Sales Reply Generator UI.
//
// Layout:
//   Left panel  → input controls (message, tone, niche, generate button)
//   Right panel → output (generated reply)
//   Bottom bar  → history of past replies
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback, useId } from "react";
import ToneSelector from "@/components/ToneSelector";
import NicheSelector from "@/components/NicheSelector";
import ReplyOutput from "@/components/ReplyOutput";
import HistoryPanel from "@/components/HistoryPanel";
import CharCounter from "@/components/CharCounter";
import BusinessContextInput from "@/components/BusinessContextInput";
import type {
  Tone,
  Niche,
  GenerateRequest,
  GenerateResponse,
  HistoryItem,
} from "@/lib/types";

const MAX_CHARS = 2000;

// ─── Example customer messages to help new users get started ──────────────────
const EXAMPLE_MESSAGES = [
  "How much does it cost? Is it worth it?",
  "I'm not sure if I need this right now...",
  "Can I get a discount?",
  "I already tried something similar and it didn't work.",
  "What makes you different from your competitors?",
];

export default function HomePage() {
  // ─── State ────────────────────────────────────────────────────────────────
  const [message, setMessage]               = useState("");
  const [tone, setTone]                     = useState<Tone>("professional");
  const [niche, setNiche]                   = useState<Niche>("general");
  const [businessContext, setBusinessContext] = useState("");
  const [reply, setReply]                   = useState("");
  const [isLoading, setIsLoading]           = useState(false);
  const [error, setError]                   = useState<string | undefined>();
  const [history, setHistory]               = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory]       = useState(false);

  const inputId = useId();

  // ─── Generate Reply ────────────────────────────────────────────────────────
  const generateReply = useCallback(async () => {
    const trimmed = message.trim();

    if (!trimmed) {
      setError("Please paste a customer message first.");
      return;
    }

    if (trimmed.length > MAX_CHARS) {
      setError(`Message too long. Max ${MAX_CHARS} characters.`);
      return;
    }

    setIsLoading(true);
    setError(undefined);
    setReply("");

    const body: GenerateRequest = {
      message: trimmed,
      tone,
      niche,
      businessContext,
    };

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data: GenerateResponse = await res.json();

      if (!res.ok || data.error) {
        throw new Error(data.error || `Server error: ${res.status}`);
      }

      setReply(data.reply);

      // Add to history
      const historyItem: HistoryItem = {
        id: `${Date.now()}-${Math.random()}`,
        inputMessage: trimmed,
        reply: data.reply,
        tone,
        niche,
        businessContext,
        createdAt: new Date(),
      };
      setHistory((prev) => [historyItem, ...prev].slice(0, 20)); // keep max 20
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }, [message, tone, niche]);

  // ─── Keyboard shortcut: Cmd/Ctrl + Enter to generate ──────────────────────
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      generateReply();
    }
  };

  // ─── Restore from history ──────────────────────────────────────────────────
  const handleSelectHistory = (item: HistoryItem) => {
    setMessage(item.inputMessage);
    setTone(item.tone);
    setNiche(item.niche);
    setBusinessContext(item.businessContext);
    setReply(item.reply);
    setError(undefined);
    setShowHistory(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Top Navigation Bar ─────────────────────────────────────────────── */}
      <nav
        style={{
          borderBottom: "1px solid var(--border)",
          padding: "0 32px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          background: "rgba(10, 10, 11, 0.9)",
          backdropFilter: "blur(12px)",
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              border: "1px solid var(--gold-dim)",
              borderRadius: "6px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "14px",
              color: "var(--gold)",
            }}
          >
            ◈
          </div>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontWeight: 700,
              color: "var(--text-primary)",
              letterSpacing: "-0.02em",
            }}
          >
            SalesReply
            <span style={{ color: "var(--gold)", fontStyle: "italic" }}>
              {" "}AI
            </span>
          </span>
        </div>

        {/* Nav right */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "var(--text-muted)",
              padding: "4px 10px",
              border: "1px solid var(--border)",
              borderRadius: "999px",
            }}
          >
            Gemini 1.5 Flash
          </span>

          <button
            onClick={() => setShowHistory((v) => !v)}
            style={{
              fontSize: "12px",
              fontFamily: "var(--font-mono)",
              color: showHistory ? "var(--gold)" : "var(--text-secondary)",
              background: "none",
              border: `1px solid ${showHistory ? "var(--gold-dim)" : "var(--border)"}`,
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              padding: "6px 14px",
              transition: "all var(--t-fast) ease",
            }}
          >
            History ({history.length})
          </button>
        </div>
      </nav>

      {/* ── Hero Header ────────────────────────────────────────────────────── */}
      <header
        style={{
          padding: "60px 32px 40px",
          textAlign: "center",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "5px 14px",
            border: "1px solid var(--gold-dim)",
            borderRadius: "999px",
            marginBottom: "24px",
            background: "var(--gold-glow)",
          }}
        >
          <span style={{ color: "var(--gold)", fontSize: "10px" }}>◆</span>
          <span
            style={{
              fontSize: "11px",
              fontFamily: "var(--font-mono)",
              color: "var(--gold)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            AI-Powered Sales Copy
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(36px, 5vw, 58px)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: "var(--text-primary)",
            maxWidth: "700px",
            margin: "0 auto 16px",
            animation: "fadeUp 0.6s var(--ease) both",
          }}
        >
          Turn Customer Messages
          <br />
          <span
            style={{
              fontStyle: "italic",
              background: "linear-gradient(135deg, var(--gold) 0%, #e8c97a 50%, var(--gold) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Into Sales.
          </span>
        </h1>

        {/* Subheading */}
        <p
          style={{
            fontSize: "16px",
            color: "var(--text-secondary)",
            fontWeight: 300,
            maxWidth: "480px",
            margin: "0 auto",
            lineHeight: 1.6,
            animation: "fadeUp 0.6s var(--ease) 0.1s both",
          }}
        >
          Paste any customer message. Get a high-converting, human-sounding reply
          in seconds.
        </p>
      </header>

      {/* ── Main Content Area ──────────────────────────────────────────────── */}
      <main
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0",
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          padding: "0 32px",
        }}
      >
        {/* ── LEFT PANEL: Input ─────────────────────────────────────────────── */}
        <div
          style={{
            borderRight: "1px solid var(--border)",
            padding: "40px 40px 40px 0",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {/* Section label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "1px",
                background: "var(--gold-dim)",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              01 / Customer Message
            </span>
          </div>

          {/* Textarea */}
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "8px",
              }}
            >
              <label
                htmlFor={inputId}
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                }}
              >
                Message Input
              </label>
              <CharCounter current={message.length} max={MAX_CHARS} />
            </div>

            <textarea
              id={inputId}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value.slice(0, MAX_CHARS));
                if (error) setError(undefined);
              }}
              onKeyDown={handleKeyDown}
              placeholder="Paste the customer's message here..."
              rows={8}
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "16px",
                background: "var(--bg-card)",
                border: `1px solid ${message.length > 0 ? "var(--border-hover)" : "var(--border)"}`,
                borderRadius: "var(--radius-lg)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                lineHeight: 1.65,
                resize: "vertical",
                outline: "none",
                transition: "border-color var(--t-fast) ease",
                cursor: isLoading ? "not-allowed" : "text",
                opacity: isLoading ? 0.7 : 1,
              }}
              onFocus={(e) => {
                if (!isLoading)
                  (e.target as HTMLElement).style.borderColor = "var(--gold-dim)";
              }}
              onBlur={(e) => {
                (e.target as HTMLElement).style.borderColor =
                  message.length > 0 ? "var(--border-hover)" : "var(--border)";
              }}
            />

            {/* Keyboard shortcut hint */}
            <div
              style={{
                marginTop: "6px",
                fontSize: "11px",
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono)",
              }}
            >
              ⌘↵ or Ctrl↵ to generate
            </div>
          </div>

          {/* Example messages */}
          <div>
            <div
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: "10px",
              }}
            >
              Try an example
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {EXAMPLE_MESSAGES.map((ex) => (
                <button
                  key={ex}
                  onClick={() => {
                    setMessage(ex);
                    setError(undefined);
                  }}
                  disabled={isLoading}
                  style={{
                    fontSize: "12px",
                    padding: "5px 12px",
                    border: "1px solid var(--border)",
                    borderRadius: "999px",
                    background: "transparent",
                    color: "var(--text-secondary)",
                    cursor: isLoading ? "not-allowed" : "pointer",
                    fontFamily: "var(--font-body)",
                    transition: "all var(--t-fast) ease",
                    maxWidth: "220px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "var(--border-hover)";
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--text-primary)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isLoading) {
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "var(--border)";
                      (e.currentTarget as HTMLElement).style.color =
                        "var(--text-secondary)";
                    }
                  }}
                  title={ex}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginTop: "-8px",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "1px",
                background: "var(--gold-dim)",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              02 / Settings            </span>
          </div>

          {/* Tone Selector */}
          <ToneSelector
            selected={tone}
            onChange={setTone}
            disabled={isLoading}
          />

          {/* Niche Selector */}
          <NicheSelector
            selected={niche}
            onChange={setNiche}
            disabled={isLoading}
          />

          {/* Business Context — NEW */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "10px",
              }}
            >
              <div style={{ width: "20px", height: "1px", background: "var(--gold-dim)" }} />
              <span
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-muted)",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                03 / Your Business
              </span>
            </div>
            <BusinessContextInput
              value={businessContext}
              onChange={setBusinessContext}
              disabled={isLoading}
            />
          </div>

          {/* Generate Button */}
          <button
            onClick={generateReply}
            disabled={isLoading || message.trim().length === 0}
            style={{
              width: "100%",
              padding: "16px 24px",
              borderRadius: "var(--radius-lg)",
              border: "1px solid var(--gold-dim)",
              background: isLoading
                ? "var(--bg-card)"
                : "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(201,168,76,0.08) 100%)",
              color: isLoading ? "var(--text-muted)" : "var(--gold)",
              fontSize: "15px",
              fontWeight: 600,
              fontFamily: "var(--font-body)",
              letterSpacing: "0.02em",
              cursor:
                isLoading || message.trim().length === 0
                  ? "not-allowed"
                  : "pointer",
              opacity: message.trim().length === 0 ? 0.4 : 1,
              transition: "all var(--t-med) ease",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseEnter={(e) => {
              if (!isLoading && message.trim().length > 0) {
                (e.currentTarget as HTMLElement).style.background =
                  "linear-gradient(135deg, rgba(201,168,76,0.25) 0%, rgba(201,168,76,0.15) 100%)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--gold)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isLoading) {
                (e.currentTarget as HTMLElement).style.background =
                  "linear-gradient(135deg, rgba(201,168,76,0.15) 0%, rgba(201,168,76,0.08) 100%)";
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--gold-dim)";
              }
            }}
          >
            {isLoading ? (
              <>
                <div
                  style={{
                    width: "16px",
                    height: "16px",
                    border: "2px solid var(--gold-dim)",
                    borderTopColor: "var(--gold)",
                    borderRadius: "50%",
                    animation: "spin 0.7s linear infinite",
                  }}
                />
                Generating Reply...
              </>
            ) : (
              <>
                <span style={{ fontSize: "16px" }}>◈</span>
                Generate Sales Reply
              </>
            )}
          </button>
        </div>

        {/* ── RIGHT PANEL: Output ───────────────────────────────────────────── */}
        <div
          style={{
            padding: "40px 0 40px 40px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}
        >
          {/* Section label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "1px",
                background: "var(--gold-dim)",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              04 / Generated Reply
            </span>
          </div>

          {/* Output card */}
          <ReplyOutput reply={reply} isLoading={isLoading} error={error} />

          {/* Usage tips */}
          {!reply && !isLoading && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                animation: "fadeIn 0.5s ease both",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--text-muted)",
                  marginBottom: "2px",
                }}
              >
                How it works
              </div>

              {[
                ["◈", "Paste any customer message on the left"],
                ["◈", "Choose your reply tone and business type"],
                ["◈", 'Hit "Generate" — your reply is ready instantly'],
                ["◈", "Review, copy, and send. That's it."],
              ].map(([icon, text]) => (
                <div
                  key={text}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                  }}
                >
                  <span
                    style={{
                      color: "var(--gold-dim)",
                      fontSize: "12px",
                      lineHeight: 1.8,
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </span>
                  <span
                    style={{
                      color: "var(--text-muted)",
                      fontSize: "13px",
                      lineHeight: 1.8,
                    }}
                  >
                    {text}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Regenerate / New message buttons — only when there's a reply */}
          {reply && !isLoading && (
            <div
              style={{
                display: "flex",
                gap: "10px",
                animation: "fadeIn 0.3s ease both",
              }}
            >
              {/* Regenerate */}
              <button
                onClick={generateReply}
                style={{
                  flex: 1,
                  padding: "10px",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  background: "transparent",
                  color: "var(--text-secondary)",
                  fontSize: "13px",
                  fontFamily: "var(--font-body)",
                  cursor: "pointer",
                  transition: "all var(--t-fast) ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-hover)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--text-secondary)";
                }}
              >
                ↺ Regenerate
              </button>

              {/* New message */}
              <button
                onClick={() => {
                  setMessage("");
                  setReply("");
                  setError(undefined);
                  // businessContext is intentionally kept — user likely wants same business for next reply
                }}
                style={{
                  flex: 1,
                  padding: "10px",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  background: "transparent",
                  color: "var(--text-secondary)",
                  fontSize: "13px",
                  fontFamily: "var(--font-body)",
                  cursor: "pointer",
                  transition: "all var(--t-fast) ease",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border-hover)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--border)";
                  (e.currentTarget as HTMLElement).style.color =
                    "var(--text-secondary)";
                }}
              >
                + New Message
              </button>
            </div>
          )}
        </div>
      </main>

      {/* ── History Panel ─────────────────────────────────────────────────── */}
      {showHistory && (
        <div
          style={{
            borderTop: "1px solid var(--border)",
            padding: "32px",
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
            animation: "fadeUp 0.3s var(--ease) both",
          }}
        >
          <HistoryPanel
            items={history}
            onSelect={handleSelectHistory}
            onClear={() => setHistory([])}
          />
        </div>
      )}

      {/* ── Footer ───────────────────────────────────────────────────────── */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "20px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "auto",
        }}
      >
        <span
          style={{
            fontSize: "12px",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          SalesReply AI · Powered by Gemini 1.5 Flash
        </span>
        <span
          style={{
            fontSize: "12px",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          API key is kept server-side ·{" "}
          <span style={{ color: "var(--success)" }}>●</span> Secure
        </span>
      </footer>
    </div>
  );
}
