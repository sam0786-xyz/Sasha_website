// Watermelon UI "faq-5" (registry.watermelon.sh/r/faq-5.json), adapted for SASHA.
// forceMount keeps every answer in the server-rendered HTML, so search and answer engines read closed ones too.

import * as React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export interface FaqItem {
  question: string;
  answer: React.ReactNode;
}

export function Faq5({ items }: { items: FaqItem[] }) {
  return (
    <Accordion type="multiple" defaultValue={["q-0"]} className="w-full border-t border-input">
      {items.map((item, i) => (
        <AccordionItem key={item.question} value={`q-${i}`} className="border-b border-input last:border-b">
          <AccordionTrigger className="py-5 text-start text-[1.08rem] font-semibold leading-snug transition-colors hover:text-brand-text hover:no-underline md:text-[1.2rem] [&>svg]:size-5 [&>svg]:text-brand-text">
            {item.question}
          </AccordionTrigger>
          <AccordionContent forceMount className="max-w-[68ch] pb-6 text-[1.05rem] leading-relaxed text-muted-foreground">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
