import type { NextRequest } from "next/server";

/*
 * A small per-visitor limit for the form endpoints, on top of the hidden
 * spam-trap field. Counts are kept in memory on each server instance, so it
 * stops bursts from one address without a database or a CAPTCHA.
 */

const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

export function rateLimited(request: NextRequest, key: string, max = 5) {
  const ip = (request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
  const id = `${key}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(id) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(id, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return recent.length > max;
}

export const TOO_MANY = { error: "Too many requests. Please wait a few minutes, or email info@revolutionmedia.agency." };
