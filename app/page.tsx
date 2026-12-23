"use client";

import { useEffect, useState } from "react";
import LanguageGate from "@/components/LanguageGate";
import { readStoredLocale, writeStoredLocale } from "@/lib/locale";
import type { Locale } from "@/lib/content";

export default function RootPage() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStoredLocale();
    if (stored) {
      window.location.replace(stored === "fr" ? "/fr" : "/en");
      return;
    }
    // The saved language is only readable in the browser, so the picker can only be shown after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReady(true);
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  function choose(locale: Locale) {
    writeStoredLocale(locale);
    window.location.replace(locale === "fr" ? "/fr" : "/en");
  }

  return (
    <main className="language-landing" aria-busy={!ready}>
      {ready ? <LanguageGate onChoose={choose} /> : <span className="visually-hidden">Loading…</span>}
    </main>
  );
}
