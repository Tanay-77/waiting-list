"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check, ChevronDown, Loader2 } from "lucide-react";

const EDITORS = [
  "DaVinci Resolve",
  "Premiere Pro",
  "Final Cut Pro",
  "Web / Browser",
  "Other",
] as const;

const AVATARS = [
  { initial: "S", bg: "bg-[#2c2c30]" },
  { initial: "M", bg: "bg-[#3a5c4b]" },
  { initial: "A", bg: "bg-[#6b5230]" },
  { initial: "K", bg: "bg-[#38383d]" },
  { initial: "J", bg: "bg-[#463f38]" },
] as const;

interface WaitlistFormProps {
  initialCount?: number;
}

export function WaitlistForm({ initialCount = 0 }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [editor, setEditor] = useState("");
  const [count, setCount] = useState(initialCount);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/waitlist", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { count?: number } | null) => {
        if (active && typeof data?.count === "number") {
          setCount(data.count);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedEmail = email.trim();
    if (!trimmedEmail) return;

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: trimmedEmail,
          editor: editor || "Not specified",
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { count?: number; error?: string }
        | null;

      if (!response.ok) {
        throw new Error(data?.error || "Could not submit right now. Please try again.");
      }

      if (typeof data?.count === "number") {
        setCount(data.count);
      }
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not submit right now. Please try again."
      );
    }
  }

  const displayCount = count;

  const socialProof = (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <div className="flex -space-x-2" aria-hidden="true">
        {AVATARS.map((avatar) => (
          <span
            key={avatar.initial}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#3e3e44]/60 text-[11px] font-semibold text-[#f4f4f4] ring-2 ring-[#121212] select-none ${avatar.bg}`}
          >
            {avatar.initial}
          </span>
        ))}
      </div>
      <p className="text-sm text-[#8e8e8e]">
        {displayCount > 0 ? (
          <>
            Join{" "}
            <span className="font-semibold text-[#f4f4f4] tabular-nums">
              {displayCount}+
            </span>{" "}
            editors on the waitlist
          </>
        ) : (
          "Join editors on the early beta waitlist"
        )}
      </p>
    </div>
  );

  if (status === "success") {
    return (
      <div>
        <div
          role="status"
          aria-live="polite"
          className="inline-flex items-center gap-2.5 rounded-xl border border-[#282828] bg-[#181818] px-4 py-3 text-sm text-[#f4f4f4]"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#4b9b74]/15 text-[#4b9b74]">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>You&apos;re on the waitlist — thanks!</span>
        </div>
        {socialProof}
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <label htmlFor="waitlist-email" className="sr-only">
          Email address
        </label>
        <input
          id="waitlist-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          className="h-11 w-full shrink-0 rounded-lg border border-[#282828] bg-[#181818] px-3.5 text-sm text-[#f4f4f4] placeholder:text-[#8e8e8e] transition-colors hover:border-[#3e3e44] focus-visible:border-[#3e3e44] focus-visible:bg-[#242424] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f4f4]/25 sm:w-auto sm:min-w-0 sm:flex-1"
        />

        <div className="relative w-full sm:w-48">
          <label htmlFor="waitlist-editor" className="sr-only">
            How do you edit?
          </label>
          <select
            id="waitlist-editor"
            name="editor"
            value={editor}
            onChange={(e) => setEditor(e.target.value)}
            className="h-11 w-full appearance-none rounded-lg border border-[#282828] bg-[#181818] pl-3.5 pr-9 text-sm text-[#f4f4f4] transition-colors hover:border-[#3e3e44] focus-visible:border-[#3e3e44] focus-visible:bg-[#242424] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f4f4]/25"
          >
            <option value="" className="bg-[#181818] text-[#8e8e8e]">
              How do you edit?
            </option>
            {EDITORS.map((item) => (
              <option key={item} value={item} className="bg-[#181818] text-[#f4f4f4]">
                {item}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8e8e8e]"
            aria-hidden="true"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#ffffff] px-5 text-sm font-medium text-[#121212] transition-colors hover:bg-[#e2e2e2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffffff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Joining...</span>
            </>
          ) : (
            "Join Waitlist"
          )}
        </button>
      </div>

      {status === "error" && errorMessage ? (
        <p role="alert" className="mt-2.5 text-xs text-[#c49552]">
          {errorMessage}
        </p>
      ) : null}
      </form>
      {socialProof}
    </div>
  );
}
