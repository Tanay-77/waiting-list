import { NextResponse } from "next/server";
import { addWaitlistSignup, getWaitlistCount } from "@/lib/waitlistStore";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  const count = await getWaitlistCount();
  return NextResponse.json(
    { count },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request: Request) {
  let body: { email?: unknown; editor?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; editor?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const editor =
    typeof body.editor === "string" && body.editor.trim()
      ? body.editor.trim()
      : "Not specified";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const formspreeUrl =
    process.env.FORMSPREE_URL?.trim() ||
    process.env.NEXT_PUBLIC_FORMSPREE_URL?.trim();

  if (formspreeUrl) {
    try {
      const formspreeRes = await fetch(formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, editor }),
      });

      if (!formspreeRes.ok) {
        return NextResponse.json(
          { error: "Could not submit right now. Please try again." },
          { status: 502 }
        );
      }
    } catch {
      return NextResponse.json(
        { error: "Could not submit right now. Please try again." },
        { status: 502 }
      );
    }
  }

  try {
    const { count } = await addWaitlistSignup(email, editor);
    return NextResponse.json({ ok: true, count });
  } catch (error) {
    console.error("Waitlist signup storage error:", error);
    return NextResponse.json(
      { error: "Could not save signup. Please try again." },
      { status: 500 }
    );
  }
}
