"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Is this a full web video editor or a plugin for Premiere / Resolve?",
    answer:
      "It started as an early browser prototype to validate timeline version control. The beta release pairs remote cloud sync with native connectors for DaVinci Resolve and Adobe Premiere Pro so you keep editing and rendering in your main NLE.",
  },
  {
    question: "Can I try it right now?",
    answer:
      "The prototype shown in the demo is currently private while I build remote cloud sync and editor connectors—join the waitlist above for early beta access.",
  },
  {
    question: "How will 4K video files sync across teammates?",
    answer:
      "Snapshots only store tiny JSON timelines, so versions themselves are kilobytes. The upcoming cloud release deduplicates and syncs media once by file hash, delivering fast lightweight proxies first while 4K originals sync in the background.",
  },
  {
    question: "What happens if two editors change the same clip?",
    answer:
      "Sync stops before overwriting anything and displays both versions side-by-side on mini timeline strips, letting you compare the cuts and pick which version to keep.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-2.5">
      {FAQ_ITEMS.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-trigger-${index}`;

        return (
          <div
            key={item.question}
            className="rounded-xl border border-[#282828] bg-[#181818] transition-colors hover:border-[#3e3e44]"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-sm font-medium text-[#f4f4f4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f4f4]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121212] sm:text-[15px]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#8e8e8e] transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#f4f4f4]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="border-t border-[#282828] px-5 py-4 text-sm leading-relaxed text-[#8e8e8e]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
