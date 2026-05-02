// ─────────────────────────────────────────────────────────────────────────────
// lib/types.ts
// Shared types used by both the API route and frontend components.
// ─────────────────────────────────────────────────────────────────────────────

export type Tone = "professional" | "friendly" | "urgent" | "soft";
export type Niche = "ecommerce" | "saas" | "service" | "general";

// ─── Request body sent from frontend → /api/generate ─────────────────────────
export interface GenerateRequest {
  message: string;
  tone: Tone;
  niche: Niche;
  businessContext: string; // NEW: user's business description
}

// ─── Response returned from /api/generate → frontend ─────────────────────────
export interface GenerateResponse {
  reply: string;
  error?: string;
}

// ─── A saved reply in history ─────────────────────────────────────────────────
export interface HistoryItem {
  id: string;
  inputMessage: string;
  reply: string;
  tone: Tone;
  niche: Niche;
  businessContext: string; // NEW
  createdAt: Date;
}

// ─── Tone option for the UI selector ─────────────────────────────────────────
export interface ToneOption {
  value: Tone;
  label: string;
  description: string;
  icon: string;
}

// ─── Niche option for the UI selector ─────────────────────────────────────────
export interface NicheOption {
  value: Niche;
  label: string;
  icon: string;
}
