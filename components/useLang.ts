"use client";

import { useCallback, useEffect, useState } from "react";
import { flushSync } from "react-dom";
import type { Lang } from "@/lib/copy";

const KEY = "lang";
const isLang = (v: string | null): v is Lang => v === "en" || v === "id";

/** English first. ?lang=id opens in Indonesian, and the last choice is remembered. */
export function useLang() {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    let saved: string | null = new URLSearchParams(location.search).get("lang");
    try {
      if (!isLang(saved)) saved = localStorage.getItem(KEY);
    } catch {}
    if (isLang(saved)) setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const change = useCallback((next: Lang) => {
    try {
      localStorage.setItem(KEY, next);
    } catch {}

    // Text lengths differ, so keep the current chapter where it is on screen.
    const update = () => {
      const chapter = document.querySelector("[data-current]");
      const before = chapter?.getBoundingClientRect().top ?? 0;
      flushSync(() => setLang(next));
      const after = chapter?.getBoundingClientRect().top ?? 0;
      window.scrollBy({ top: after - before, behavior: "instant" });
    };

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !still) document.startViewTransition(update);
    else update();
  }, []);

  return [lang, change] as const;
}
