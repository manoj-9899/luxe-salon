"use client";

import { useState } from "react";

export function AboutStoryBody({ paragraphs }: { paragraphs: readonly string[] }) {
  const [expanded, setExpanded] = useState(false);
  const hasMore = paragraphs.length > 2;
  const visible = expanded || !hasMore ? paragraphs : paragraphs.slice(0, 2);

  return (
    <div className="space-y-5 text-warm-700 type-body-lg max-w-lg text-sm md:text-base leading-relaxed">
      {visible.map((p) => (
        <p key={p.slice(0, 48)}>{p}</p>
      ))}
      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="link-luxury text-left"
          aria-expanded={expanded}
        >
          {expanded ? "Show less" : "Read full story"}
        </button>
      )}
    </div>
  );
}
