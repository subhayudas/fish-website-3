"use client";

/* Native images are used because the vinext deployment does not provide Next.js image optimization. */
/* eslint-disable @next/next/no-img-element */

import type { Locale } from "@/lib/content";

export function Brand({ priority = false }: { priority?: boolean }) {
  return (
    <span className="ps-brand">
      <img src="/sherbrooke/wordmark-640.webp" alt="Poissonnerie Sherbrooke" width="640" height="192" fetchPriority={priority ? "high" : undefined} />
    </span>
  );
}

export default function LanguageGate({
  onChoose,
}: {
  onChoose: (locale: Locale) => void;
}) {
  return (
    <div className="language-gate" role="dialog" aria-modal="true" aria-labelledby="language-gate-title">
      <div className="language-gate-card">
        <Brand />
        <p className="language-gate-eyebrow">Poissonnerie Sherbrooke · Montréal</p>
        <h2 id="language-gate-title">
          Choose your language
          <span>Choisissez votre langue</span>
        </h2>
        <div className="language-gate-actions">
          <button type="button" className="language-gate-option language-gate-option-primary" onClick={() => onChoose("en")}>
            English
          </button>
          <button type="button" className="language-gate-option" onClick={() => onChoose("fr")}>
            Français
          </button>
        </div>
      </div>
    </div>
  );
}
