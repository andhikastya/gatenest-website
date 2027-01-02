"use client";

import type { ReactNode } from "react";
import { FORM_ID, TOPIC_ID, type Topic } from "@/lib/contact";

/** Link ke form dengan topik yang sudah dipilihkan. */
export function TopicLink({ topic, className, children }: { topic: Topic; className?: string; children: ReactNode }) {
  return (
    <a
      className={className}
      href={`#${FORM_ID}`}
      onClick={() => {
        const select = document.getElementById(TOPIC_ID);
        if (select instanceof HTMLSelectElement) select.value = topic;
      }}
    >
      {children}
    </a>
  );
}
