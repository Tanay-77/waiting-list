import fs from "node:fs/promises";
import path from "node:path";

// Starting offset shown before live signups are added (set to 0 to count strictly from 0).
export const WAITLIST_BASE_COUNT = 28;

const REDIS_KEY = "video_vc:waitlist:emails";
const LOCAL_FILE = path.join(process.cwd(), ".waitlist-signups.json");

function getUpstashConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, "");
  const token = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
  return url && token ? { url, token } : null;
}

async function readLocalEmails(): Promise<string[]> {
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}

export async function getWaitlistCount(): Promise<number> {
  const upstash = getUpstashConfig();
  if (upstash) {
    try {
      const res = await fetch(`${upstash.url}/scard/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${upstash.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { result?: number };
        if (typeof data.result === "number") {
          return WAITLIST_BASE_COUNT + data.result;
        }
      }
    } catch {
      // Fall back to base count if Upstash is temporarily unreachable.
    }
    return WAITLIST_BASE_COUNT;
  }

  // shortcut: local JSON file only persists on a single Node host; set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN for serverless deployments.
  const emails = await readLocalEmails();
  return WAITLIST_BASE_COUNT + emails.length;
}

export async function addWaitlistSignup(
  email: string
): Promise<{ added: boolean; count: number }> {
  const normalized = email.trim().toLowerCase();
  const upstash = getUpstashConfig();

  if (upstash) {
    const res = await fetch(`${upstash.url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${upstash.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["SADD", REDIS_KEY, normalized],
        ["SCARD", REDIS_KEY],
      ]),
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to persist signup");
    }

    const data = (await res.json()) as Array<{ result?: number }>;
    const added = data[0]?.result === 1;
    const storedCount = typeof data[1]?.result === "number" ? data[1].result : 0;
    return { added, count: WAITLIST_BASE_COUNT + storedCount };
  }

  // shortcut: local JSON file only persists on a single Node host; set UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN for serverless deployments.
  const existing = await readLocalEmails();
  const set = new Set(existing.map((item) => item.toLowerCase()));
  const added = !set.has(normalized);
  if (added) {
    set.add(normalized);
    await fs.writeFile(LOCAL_FILE, JSON.stringify([...set], null, 2), "utf8");
  }
  return { added, count: WAITLIST_BASE_COUNT + set.size };
}
