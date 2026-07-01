"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionItem {
  title: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export default function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(allowMultiple ? prev : []);
      if (prev.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndices.has(index);
        return (
          <div
            key={index}
            className="warm-card overflow-hidden hover:translate-y-0"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full flex items-center gap-3 p-5 text-left transition-colors duration-200 hover:bg-beige-100/40"
              aria-expanded={isOpen}
            >
              {item.icon && (
                <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
              )}
              <span className="flex-1 font-bold text-brown font-serif text-base">
                {item.title}
              </span>
              <ChevronDown
                size={20}
                className={`text-brown-100 shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`grid transition-all duration-300 ease-in-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 text-brown-100 text-sm leading-relaxed space-y-3">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
