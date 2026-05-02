// ─────────────────────────────────────────────────────────────────────────────
// app/api/generate/route.ts
// POST /api/generate
//
// Accepts: { message, tone, niche, businessContext }
// Returns: { reply } or { error }
// ─────────────────────────────────────────────────────────────────────────────

import { NextRequest, NextResponse } from "next/server";
import { buildSalesPrompt } from "@/lib/prompts";
import { callLLM } from "@/lib/llm";
import type { GenerateRequest, GenerateResponse } from "@/lib/types";

// ─── Rate limiting (simple in-memory) ─────────────────────────────────────────
// For production, replace with Redis + sliding window.
// This is a minimal implementation for a single-server setup.
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000; // 1 minute window
  const maxRequests = 20;  // 20 requests per minute per IP

  const existing = requestCounts.get(ip);

  if (!existing || now > existing.resetAt) {
    requestCounts.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (existing.count >= maxRequests) {
    return false;
  }

  existing.count++;
  return true;
}

// ─── Validation ────────────────────────────────────────────────────────────────
const VALID_TONES = ["professional", "friendly", "urgent", "soft"];
const VALID_NICHES = ["ecommerce", "saas", "service", "general"];

function validateRequest(body: unknown): body is GenerateRequest {
  if (!body || typeof body !== "object") return false;
  const b = body as Record<string, unknown>;

  if (typeof b.message !== "string" || b.message.trim().length === 0)
    return false;
  if (b.message.length > 2000) return false; // prevent abuse
  if (!VALID_TONES.includes(b.tone as string)) return false;
  if (!VALID_NICHES.includes(b.niche as string)) return false;

  // businessContext is optional — but if provided must be a string under 1000 chars
  if (b.businessContext !== undefined) {
    if (typeof b.businessContext !== "string") return false;
    if (b.businessContext.length > 1000) return false;
  }

  return true;
}

// ─── Main handler ──────────────────────────────────────────────────────────────
export async function POST(req: NextRequest): Promise<NextResponse<GenerateResponse>> {
  // ── 1. Rate limiting ──
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { reply: "", error: "Too many requests. Please wait a moment." },
      { status: 429 }
    );
  }

  // ── 2. Parse & validate body ──
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { reply: "", error: "Invalid JSON in request body." },
      { status: 400 }
    );
  }

  if (!validateRequest(body)) {
    return NextResponse.json(
      {
        reply: "",
        error:
          "Invalid request. Ensure message, tone, and niche are all provided.",
      },
      { status: 400 }
    );
  }

  const { message, tone, niche, businessContext = "" } = body;

  // ── 3. Check API key ──
  const apiKey = process.env.HF_TOKEN;
  if (!apiKey) {
    console.error("[API] HF_TOKEN is not set in environment variables.");
    return NextResponse.json(
      {
        reply: "",
        error:
          "Server configuration error: HF_TOKEN is missing. Check your .env.local file.",
      },
      { status: 500 }
    );
  }

  // ── 4. Build prompt — now includes businessContext ──
  const prompt = buildSalesPrompt(message, tone, niche, businessContext);

  // ── 5. Call Gemini ──
  const { reply, error } = await callLLM(prompt, apiKey);

  if (error || !reply) {
    return NextResponse.json(
      { reply: "", error: error || "Gemini returned no response." },
      { status: 502 }
    );
  }

  // ── 6. Return success ──
  return NextResponse.json({ reply }, { status: 200 });
}

// Block non-POST methods
export async function GET() {
  return NextResponse.json(
    { error: "Method not allowed. Use POST." },
    { status: 405 }
  );
}
