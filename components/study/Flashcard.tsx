"use client";

import { useEffect } from "react";
import type { KanaEntry } from "@/lib/kana-data";
import { speakKana } from "@/lib/audio";
import { displayScriptName } from "@/lib/session-utils";

type FlashcardProps = {
  card: KanaEntry;
  revealed: boolean;
  audioEnabled: boolean;
};

export function Flashcard({ card, revealed, audioEnabled }: FlashcardProps) {
  useEffect(() => {
    if (audioEnabled) {
      speakKana(card.kana, card.romaji);
    }
  }, [audioEnabled, card.kana, card.romaji]);

  function replayAudio() {
    if (audioEnabled) {
      speakKana(card.kana, card.romaji);
    }
  }

  return (
    <section className="flex justify-center py-6 sm:py-8">
      <div className="paper-panel relative w-full max-w-2xl overflow-hidden rounded-[2.5rem] px-6 py-8 text-center sm:px-10 sm:py-12">
        <div aria-hidden="true" className="absolute -left-16 -top-16 h-44 w-44 rounded-full border-[18px] border-vermillion/10" />
        <div aria-hidden="true" className="absolute -bottom-24 right-8 h-52 w-52 rounded-full border border-sumi/10" />

        <div className="relative z-10 flex items-center justify-between gap-3 text-left">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-vermillion">Listen · Recall · Reveal</p>
            <p className="mt-1 text-sm font-semibold text-stone">
              {displayScriptName(card.script)} • {card.group}
            </p>
          </div>
          <button
            type="button"
            onClick={replayAudio}
            disabled={!audioEnabled}
            className="focus-ring rounded-full border border-sumi/10 bg-white/80 px-4 py-3 text-xl shadow-sm transition hover:-translate-y-0.5 hover:border-vermillion/40 disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
            aria-label={audioEnabled ? `Replay pronunciation for ${card.romaji}` : "Audio is disabled"}
            title={audioEnabled ? "Replay pronunciation" : "Audio disabled"}
          >
            🔊
          </button>
        </div>

        <div className="relative z-10 mx-auto mt-8 flex min-h-[22rem] max-w-md flex-col items-center justify-center rounded-[2rem] border border-sumi/10 bg-gradient-to-br from-white via-rice to-washi/80 shadow-card sm:min-h-[25rem]">
          <div className="kana-glyph brush-circle select-none text-[11rem] font-black leading-none tracking-[-0.08em] text-sumi sm:text-[14rem]">
            {card.kana}
          </div>

          <div
            className={`mt-6 min-h-14 transition duration-300 ${
              revealed ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
            }`}
            aria-live="polite"
          >
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-stone">Romaji</p>
            <p className="mt-1 text-4xl font-black tracking-[-0.04em] text-vermillion">{card.romaji}</p>
          </div>
        </div>

        <p className="relative z-10 mx-auto mt-6 max-w-md text-sm leading-6 text-stone">
          Say the sound out loud before revealing. If you hesitated, skip it and revisit the row later.
        </p>
      </div>
    </section>
  );
}
