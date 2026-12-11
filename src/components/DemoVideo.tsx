"use client";

import { useState } from "react";
import { Play } from "lucide-react";

interface DemoVideoProps {
  videoId: string;
}

export function DemoVideo({ videoId }: DemoVideoProps) {
  const [clickedPlaceholder, setClickedPlaceholder] = useState(false);

  if (videoId.trim()) {
    return (
      <div className="aspect-video overflow-hidden rounded-2xl border border-[#282828] bg-[#000000] shadow-2xl">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId.trim())}?rel=0`}
          title="video-vc 80-second demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="aspect-video overflow-hidden rounded-2xl border border-[#282828] bg-[#000000] shadow-2xl">
      <button
        type="button"
        onClick={() => setClickedPlaceholder((prev) => !prev)}
        className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center p-6 text-center transition-colors hover:bg-[#181818]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#f4f4f4]/50"
      >
        {/* Minimal timeline diff backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-1/2 -translate-y-1/2 space-y-2.5 opacity-30 transition-opacity group-hover:opacity-45 sm:inset-x-16"
        >
          <div className="flex items-center gap-2">
            <span className="w-8 text-left text-[10px] font-mono text-[#8e8e8e]">V2</span>
            <div className="h-6 w-1/4 rounded border border-[#282828] bg-[#181818]" />
            <div className="h-6 w-1/3 rounded border border-[#4b9b74]/40 bg-[#4b9b74]/15" />
            <div className="h-6 w-1/5 rounded border border-dashed border-[#c49552]/50 bg-[#242424]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-8 text-left text-[10px] font-mono text-[#8e8e8e]">V1</span>
            <div className="h-6 w-1/3 rounded border border-[#282828] bg-[#181818]" />
            <div className="h-6 w-1/4 rounded border border-[#282828] bg-[#242424]" />
            <div className="h-6 w-1/4 rounded border border-[#282828] bg-[#181818]" />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-8 text-left text-[10px] font-mono text-[#8e8e8e]">A1</span>
            <div className="h-5 w-4/5 rounded border border-[#282828] bg-[#181818]" />
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3.5">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#3e3e44] bg-[#242424] text-[#f4f4f4] transition-transform group-hover:scale-105 group-hover:border-[#f4f4f4]/40">
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          </span>

          {clickedPlaceholder ? (
            <div className="max-w-md rounded-xl border border-[#282828] bg-[#181818]/95 px-4 py-3 text-xs text-[#8e8e8e]">
              <p className="text-[#f4f4f4]">Walkthrough video link not set yet.</p>
              <p className="mt-1">
                Paste a YouTube ID into <code className="text-[#f4f4f4]">YOUTUBE_VIDEO_ID</code> in{" "}
                <code className="text-[#f4f4f4]">src/app/page.tsx</code>.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-sm font-medium text-[#f4f4f4]">
                Watch 80-second walkthrough
              </p>
              <p className="text-xs text-[#8e8e8e]">
                Snapshots · Ghost diffs · Side-by-side clip merges (01:20)
              </p>
            </div>
          )}
        </div>
      </button>
    </div>
  );
}
