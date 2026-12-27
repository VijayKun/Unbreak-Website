"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/faq";

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <div className="border-t border-[#262626] divide-y divide-[#262626]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-btn-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(item.id)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left group min-h-[56px]"
              >
                <span className="font-display text-[17px] sm:text-[18.5px] font-medium tracking-[-0.02em] text-[#FAFAFA] group-hover:text-white transition-colors">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 w-7 h-7 inline-flex items-center justify-center border border-[#262626] group-hover:border-[#3F3F46] rounded-[2px] text-[#A1A1AA] group-hover:text-[#FAFAFA] transition-colors"
                >
                  {isOpen ? (
                    <Minus className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-6 pr-8 sm:pr-12 text-[15.5px] leading-[1.68] text-[#C4C4CC] max-w-[68ch]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
