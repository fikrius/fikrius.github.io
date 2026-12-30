"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { clothWidth, threads, weave, type ClothState } from "@/lib/threads";

/**
 * Holds the cloth in place and re-weaves it as chapters pass the middle of
 * the screen. Any element with data-cloth="<state>" is a chapter.
 */
export function Loom({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ClothState>("hero");

  useEffect(() => {
    const chapters = document.querySelectorAll<HTMLElement>("[data-cloth]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          el.toggleAttribute("data-current", entry.isIntersecting);
          if (entry.isIntersecting) setState(el.dataset.cloth as ClothState);
        }
      },
      // A one-pixel line across the middle of the screen.
      { rootMargin: "-50% 0px -50% 0px" },
    );
    chapters.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);

  const placed = weave(state);

  return (
    <div className="loom">
      <div className="cloth" aria-hidden="true" style={{ "--t": clothWidth[state] } as CSSProperties}>
        {threads.map((thread, i) => {
          const { x, w, mode } = placed[i];
          return (
            <div
              key={thread.id}
              className="thread"
              data-mode={mode}
              style={{ "--x": x, "--w": w, "--i": i, "--dye": thread.dye, "--tag": thread.ink } as CSSProperties}
            >
              <i className="yarn" />
              <b className="tag">{thread.name}</b>
            </div>
          );
        })}
      </div>
      <div className="story">{children}</div>
    </div>
  );
}
