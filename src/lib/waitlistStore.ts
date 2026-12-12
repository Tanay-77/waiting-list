import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

// Starting offset shown before live signups are added (set to 0 to count strictly from 0).
export const WAITLIST_BASE_COUNT = 28;

const REDIS_KEY = "video_vc:waitlist:emails";
const LOCAL_FILE = path.join(process.cwd(), ".waitlist-signups.json");
const TMP_FILE = path.join(os.tmpdir(), "video-vc-waitlist-signups.json");

// shortcut: in-memory fallback only lasts for the lifetime of a warm serverless instance; configure GOOGLE_SHEET_WEBHOOK_URL or Redis for permanent persistence.
const globalStore = globalThis as typeof globalThis & {
  __videoVcWaitlistEmails?: Set<string>;
};

function getMemoryEmails(): Set<string> {
  if (!globalStore.__videoVcWaitlistEmails) {
    globalStore.__videoVcWaitlistEmails = new Set<string>();
  }
  return globalStore.__videoVcWaitlistEmails;
}

function getGoogleSheetUrl(): string | null {
  return process.env.GOOGLE_SHEET_WEBHOOK_URL?.trim() || null;
}

function getRedisConfig() {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL
  )
    ?.trim()
    .replace(/\/+$/, "");
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN
  )?.trim();
  return url && token ? { url, token } : null;
}

async function readJsonEmails(filePath: string): Promise<string[] | null> {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return null;
  }
}

async function readFallbackEmails(): Promise<Set<string>> {
  const local = await readJsonEmails(LOCAL_FILE);
  if (local) return new Set(local.map((e) => e.toLowerCase()));

  const tmp = await readJsonEmails(TMP_FILE);
  if (tmp) return new Set(tmp.map((e) => e.toLowerCase()));

  return getMemoryEmails();
}

async function writeFallbackEmails(set: Set<string>): Promise<void> {
  const payload = JSON.stringify([...set], null, 2);
  for (const target of [LOCAL_FILE, TMP_FILE]) {
    try {
      await fs.writeFile(target, payload, "utf8");
      return;
    } catch {
      // Read-only filesystem (e.g. serverless cwd); try next target.
    }
  }
}

export async function getWaitlistCount(): Promise<number> {
  const sheetUrl = getGoogleSheetUrl();
  if (sheetUrl) {
    try {
      const res = await fetch(sheetUrl, {
        redirect: "follow",
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { count?: number };
        if (typeof data.count === "number") {
          return WAITLIST_BASE_COUNT + data.count;
        }
      }
    } catch {
      // Fall back to base count if Google Apps Script is temporarily unreachable.
    }
    return WAITLIST_BASE_COUNT;
  }

  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/scard/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: number };
        if (typeof data.result === "number") {
          return WAITLIST_BASE_COUNT + data.result;
        }
      }
    } catch {
      // Fall back to base/fallback count if Redis is temporarily unreachable.
    }
  }

  const emails = await readFallbackEmails();
  return WAITLIST_BASE_COUNT + emails.size;
}

export async function addWaitlistSignup(
  email: string,
  editor = "Not specified"
): Promise<{ added: boolean; count: number }> {
  const normalized = email.trim().toLowerCase();

  const sheetUrl = getGoogleSheetUrl();
  if (sheetUrl) {
    const res = await fetch(sheetUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: normalized, editor }),
      redirect: "follow",
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Google Sheet webhook failed with status ${res.status}`);
    }

    const data = (await res.json()) as {
      ok?: boolean;
      added?: boolean;
      count?: number;
    };
    if (!data.ok || typeof data.count !== "number") {
      throw new Error("Invalid response from Google Sheet webhook");
    }

    return {
      added: Boolean(data.added),
      count: WAITLIST_BASE_COUNT + data.count,
    };
  }

  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redis.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["SADD", REDIS_KEY, normalized],
          ["SCARD", REDIS_KEY],
        ]),
        cache: "no-store",
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const added = data[0]?.result === 1;
        const storedCount =
          typeof data[1]?.result === "number" ? data[1].result : 0;
        return { added, count: WAITLIST_BASE_COUNT + storedCount };
      }
      console.error(`Waitlist Redis pipeline failed with status ${res.status}`);
    } catch (error) {
      console.error("Waitlist Redis error:", error);
    }
  }

  const set = await readFallbackEmails();
  const mem = getMemoryEmails();
  for (const item of set) mem.add(item);

  const added = !mem.has(normalized);
  if (added) {
    mem.add(normalized);
    await writeFallbackEmails(mem);
  }
  return { added, count: WAITLIST_BASE_COUNT + mem.size };
}
