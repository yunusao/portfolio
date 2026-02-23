"use client";

import { useEffect, useMemo, useState } from "react";

type Segment = {
  text: string;
  className?: string;
};

export default function TypedText({
  segments,
  speed = 50,
  start = true,
  cursor = false,
}: {
  segments: Segment[];
  speed?: number;
  start?: boolean;
  cursor?: boolean;
}) {
  const full = useMemo(() => segments.map((s) => s.text).join(""), [segments]);

  const [count, setCount] = useState(0);

  // Reset when we want to start typing (e.g., when it enters view)
  useEffect(() => {
    if (!start) return;
    setCount(0);
  }, [start, full]);

  useEffect(() => {
    if (!start) return;
    if (count >= full.length) return;

    const t = setTimeout(() => setCount((c) => c + 1), speed);
    return () => clearTimeout(t);
  }, [start, count, full.length, speed]);

  let remaining = count;

  return (
    <span className="inline-block">
      {segments.map((seg, i) => {
        const take = Math.max(0, Math.min(seg.text.length, remaining));
        remaining -= take;
        return (
          <span key={i} className={seg.className}>
            {seg.text.slice(0, take)}
          </span>
        );
      })}

      {cursor && count < full.length ? (
        <span className="ml-1 animate-pulse text-[#67e7fb]">|</span>
      ) : null}
    </span>
  );
}
