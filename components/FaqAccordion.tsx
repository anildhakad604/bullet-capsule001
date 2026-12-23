"use client";

import { useState } from "react";

export type FaqItem = { question: string; answer: string };

/** FAQ list where opening one question closes the others. The first starts open. */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-accordion">
      {items.map((item, i) => (
        <details
          key={item.question}
          className="faq-item"
          open={openIndex === i}
          onToggle={(e) => {
            const isOpen = e.currentTarget.open;
            setOpenIndex((current) => (isOpen ? i : current === i ? null : current));
          }}
        >
          <summary className="faqtitlt">{item.question}</summary>
          <div className="faq-ans">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
