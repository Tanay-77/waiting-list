import { Check, Clock } from "lucide-react";
import { DemoVideo } from "@/components/DemoVideo";
import { FaqAccordion } from "@/components/FaqAccordion";
import { WaitlistForm } from "@/components/WaitlistForm";
import { getWaitlistCount } from "@/lib/waitlistStore";

export const dynamic = "force-dynamic";

// Paste your YouTube video ID here (e.g. "dQw4w9WgXcQ") when ready.
const YOUTUBE_VIDEO_ID = "7q7MESZHaWk";

const CONTACT_URL = "https://x.com/TanayMahaj7";

const LIVE_TODAY_ITEMS = [
  <>Local multi-track timeline snapshots &amp; collaborator variations (runs across two browser tabs)</>,
  <>Visual ghost overlays on the timeline (removed clips, trimmed tails, previous clip positions)</>,
  <>
    Clickable change cards +{" "}
    <code className="rounded bg-[#242424] px-1.5 py-0.5 font-mono text-[12px] text-[#f4f4f4]">
      Git text
    </code>{" "}
    diff
  </>,
  <>
    Side-by-side clip merge conflict resolver (
    <code className="rounded bg-[#242424] px-1.5 py-0.5 font-mono text-[12px] text-[#f4f4f4]">
      Keep Lead
    </code>{" "}
    vs.{" "}
    <code className="rounded bg-[#242424] px-1.5 py-0.5 font-mono text-[12px] text-[#f4f4f4]">
      Keep Mine
    </code>
    )
  </>,
  <>
    <code className="rounded bg-[#242424] px-1.5 py-0.5 font-mono text-[12px] text-[#f4f4f4]">
      .otio
    </code>{" "}
    and{" "}
    <code className="rounded bg-[#242424] px-1.5 py-0.5 font-mono text-[12px] text-[#f4f4f4]">
      .fcpxml
    </code>{" "}
    timeline import &amp; export
  </>,
];

const COMING_NEXT_ITEMS = [
  "Remote multi-user workspaces via shareable links (collaborate across different computers)",
  "Deduplicated cloud media (fast proxies first + background 4K asset sync)",
  "Native Premiere Pro and DaVinci Resolve connectors so you edit and render in your existing app and review on video-vc",
  "Visual branch tree with 1-click rollback to any past snapshot",
];

const REDDIT_QUOTES = [
  {
    quote:
      "Ripple delete sometimes messes up stuff outside of the current view so far back it's impractical to undo all the way back... A branching project model could make that easier.",
    attribution: "— DaVinci Resolve editor on Reddit",
  },
  {
    quote:
      "This seems like a great project! I'll be sure to sign up and test it out.",
    attribution: "— Video editor on Reddit",
  },
];

function TimelineLogoMark() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#f4f4f4]"
    >
      <rect
        x="1.5"
        y="3.5"
        width="10"
        height="3.5"
        rx="1"
        fill="currentColor"
      />
      <rect
        x="6.5"
        y="8.5"
        width="12"
        height="3.5"
        rx="1"
        fill="currentColor"
        fillOpacity="0.6"
      />
      <rect
        x="1.5"
        y="13.5"
        width="7.5"
        height="3.5"
        rx="1"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <line
        x1="12.5"
        y1="2"
        x2="12.5"
        y2="18"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default async function HomePage() {
  const waitlistCount = await getWaitlistCount();

  return (
    <div className="min-h-screen bg-[#121212] text-[#f4f4f4]">
      <div className="mx-auto flex max-w-4xl flex-col px-4 sm:px-6">
        {/* 1. Minimal Top Navbar */}
        <header className="flex h-16 items-center justify-between border-b border-[#282828]/70">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 rounded-md text-sm font-medium text-[#f4f4f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f4f4]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
          >
            <TimelineLogoMark />
            <span>video-vc</span>
          </a>

          <nav aria-label="Primary" className="flex items-center gap-6">
            <a
              href="#demo-heading"
              className="rounded-md text-sm text-[#8e8e8e] transition-colors hover:text-[#f4f4f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f4f4]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
            >
              Demo
            </a>
            <a
              href="#faq-heading"
              className="rounded-md text-sm text-[#8e8e8e] transition-colors hover:text-[#f4f4f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f4f4]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212]"
            >
              FAQ
            </a>
          </nav>
        </header>

        <main className="flex flex-col gap-14 py-12 sm:gap-24 sm:py-24">
          {/* 2. Hero Section + Email Waitlist Input */}
          <section aria-labelledby="hero-heading" className="flex flex-col items-start">
            <div className="mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-[#282828] bg-[#181818] px-3 py-1 text-[11px] text-[#8e8e8e] sm:text-xs">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#4b9b74]"
                aria-hidden="true"
              />
              <span>Git for Video Timelines · Early Beta Waitlist</span>
            </div>

            <h1
              id="hero-heading"
              className="max-w-2xl text-3xl font-semibold tracking-[-0.02em] text-[#f4f4f4] sm:text-5xl sm:leading-[1.1]"
            >
              Version control and visual timeline diffs for video editors.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#8e8e8e] sm:text-lg">
              The demo below shows an early private browser prototype syncing
              locally across two tabs-saving snapshots, branching cuts,
              inspecting ghost diffs, and resolving clip conflicts. Join the
              waitlist for early beta access with remote cloud sync, 4K media
              sharing, and Premiere / DaVinci Resolve connectors.
            </p>

            <div className="mt-8 w-full">
              <WaitlistForm initialCount={waitlistCount} />
              <p className="mt-2.5 text-xs text-[#8e8e8e]">
                Waitlist goal: 200 editors to greenlight the full cloud + editor plugin build.
              </p>
            </div>
          </section>

          {/* 3. Demo Video Section */}
          <section aria-labelledby="demo-heading" className="space-y-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h2
                id="demo-heading"
                className="text-lg font-medium text-[#f4f4f4] sm:text-xl"
              >
                Watch the demo
              </h2>
              <span className="text-xs text-[#8e8e8e]">01:43</span>
            </div>
            <p className="text-sm text-[#8e8e8e]">
              Early private browser prototype shown syncing locally across two browser tabs using real clips.
            </p>
            <DemoVideo videoId={YOUTUBE_VIDEO_ID} />
          </section>

          {/* Minimal Reddit Social Proof Quotes */}
          <section aria-labelledby="reddit-quotes-heading">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2
                id="reddit-quotes-heading"
                className="text-sm font-medium text-[#8e8e8e]"
              >
                From the Reddit thread
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#282828] bg-[#181818] px-2.5 py-1 text-xs text-[#8e8e8e]">
                <span className="font-mono font-semibold text-[#f4f4f4] tabular-nums">
                  300+
                </span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M12 3.5L4 12.8h4.5v7.2h7v-7.2H20L12 3.5z"
                    fill="#FF4500"
                    stroke="#FF4500"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>on</span>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle cx="12" cy="12" r="12" fill="#FF4500" />
                  <circle cx="5.7" cy="12.1" r="1.6" fill="#FFFFFF" />
                  <circle cx="18.3" cy="12.1" r="1.6" fill="#FFFFFF" />
                  <ellipse cx="12" cy="14.1" rx="6.3" ry="4.5" fill="#FFFFFF" />
                  <path
                    d="M12 9.6 L13.4 4.8 L17.1 5.6"
                    stroke="#FFFFFF"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <circle cx="18.2" cy="5.9" r="1.35" fill="#FFFFFF" />
                  <circle cx="9.6" cy="13.4" r="1.1" fill="#FF4500" />
                  <circle cx="14.4" cy="13.4" r="1.1" fill="#FF4500" />
                  <path
                    d="M9.4 16.1 C10.4 17.1 13.6 17.1 14.6 16.1"
                    stroke="#FF4500"
                    strokeWidth="1.15"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {REDDIT_QUOTES.map((item) => (
                <figure
                  key={item.attribution}
                  className="flex flex-col justify-between gap-3 rounded-xl border border-[#282828] bg-[#181818] p-4"
                >
                  <blockquote className="text-[13px] leading-relaxed text-[#d4d4d8]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="text-[11px] text-[#8e8e8e]">
                    {item.attribution}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          {/* 4. What's Live Today vs. What's Coming Next */}
          <section aria-labelledby="roadmap-heading" className="space-y-5">
            <h2
              id="roadmap-heading"
              className="text-lg font-medium text-[#f4f4f4] sm:text-xl"
            >
              In the prototype vs. what&apos;s coming in beta
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* Shown in Private Prototype */}
              <div className="flex flex-col rounded-xl border border-[#282828] bg-[#181818] p-6 transition-colors hover:border-[#3e3e44]">
                <div className="flex items-center gap-2.5 border-b border-[#282828] pb-4">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#4b9b74]"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-medium text-[#f4f4f4] sm:text-[15px]">
                    Shown in Private Prototype (Demo)
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#8e8e8e]">
                  {LIVE_TODAY_ITEMS.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#4b9b74]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Coming Next (Waitlist Roadmap) */}
              <div className="flex flex-col rounded-xl border border-[#282828] bg-[#181818] p-6 transition-colors hover:border-[#3e3e44]">
                <div className="flex items-center gap-2.5 border-b border-[#282828] pb-4">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#c49552]"
                    aria-hidden="true"
                  />
                  <h3 className="text-sm font-medium text-[#f4f4f4] sm:text-[15px]">
                    Coming Next (Waitlist Roadmap)
                  </h3>
                </div>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#8e8e8e]">
                  {COMING_NEXT_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Clock
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#c49552]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 5. FAQ Accordion Section */}
          <section aria-labelledby="faq-heading" className="space-y-5">
            <h2
              id="faq-heading"
              className="text-lg font-medium text-[#f4f4f4] sm:text-xl"
            >
              Frequently asked questions
            </h2>
            <FaqAccordion />
          </section>
        </main>

        {/* 6. Minimal Footer */}
        <footer className="flex flex-col items-start justify-between gap-4 border-t border-[#282828] py-8 text-xs text-[#8e8e8e] sm:flex-row sm:items-center">
          <p>video-vc - Timeline version control for video editors</p>
          <div className="flex items-center gap-5">
            <a
              href={CONTACT_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm transition-colors hover:text-[#f4f4f4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f4f4]/40"
            >
              Contact / X
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
