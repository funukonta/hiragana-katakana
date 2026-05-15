"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { ActionButtons } from "@/components/study/ActionButtons";
import { Flashcard } from "@/components/study/Flashcard";
import { ScoreBar } from "@/components/study/ScoreBar";
import { SessionSummary } from "@/components/study/SessionSummary";
import { speakKana } from "@/lib/audio";
import type { KanaEntry } from "@/lib/kana-data";
import type { HistorySession } from "@/lib/history-utils";
import {
  buildStudyUrl,
  filterKanaByConfig,
  generateSessionId,
  parseAudioParam,
  parseGroupsParam,
  parseScriptsParam,
  shuffleDeck,
  type StudyConfig,
} from "@/lib/session-utils";

type SessionState = {
  cards: KanaEntry[];
  currentIndex: number;
  revealed: boolean;
  score: number;
  skipped: number;
  sessionId: string;
  startedAt: string;
};

type SaveStatus = "idle" | "saving" | "saved" | "error";

export function StudySession() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const savedRef = useRef(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);

  const config = useMemo<StudyConfig>(() => {
    return {
      scripts: parseScriptsParam(searchParams.get("scripts")),
      groups: parseGroupsParam(searchParams.get("groups")),
      audioEnabled: parseAudioParam(searchParams.get("audio")),
    };
  }, [searchParams]);

  const [session, setSession] = useState<SessionState>(() => {
    const scripts = parseScriptsParam(searchParams.get("scripts"));
    const groups = parseGroupsParam(searchParams.get("groups"));

    return {
      cards: shuffleDeck(filterKanaByConfig(scripts, groups)),
      currentIndex: 0,
      revealed: false,
      score: 0,
      skipped: 0,
      sessionId: searchParams.get("sessionId") ?? generateSessionId(),
      startedAt: searchParams.get("startedAt") ?? new Date().toISOString(),
    };
  });

  const currentCard = session.cards[session.currentIndex];
  const isComplete = session.currentIndex >= session.cards.length;
  const saving = saveStatus === "saving";

  async function saveSession(score: number, skipped: number) {
    if (savedRef.current || session.cards.length === 0) return;

    savedRef.current = true;
    setSaveStatus("saving");
    setSaveError(null);

    const payload: HistorySession = {
      sessionId: session.sessionId,
      startedAt: session.startedAt,
      endedAt: new Date().toISOString(),
      scripts: config.scripts,
      groups: config.groups,
      totalCards: session.cards.length,
      score,
      skipped,
    };

    try {
      const response = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(result?.error ?? "Unable to save session history");
      }

      setSaveStatus("saved");
    } catch (error) {
      savedRef.current = false;
      setSaveStatus("error");
      setSaveError(error instanceof Error ? error.message : "Unable to save session history");
    }
  }

  function finishCard(nextScore: number, nextSkipped: number) {
    const nextIndex = session.currentIndex + 1;

    setSession((current) => ({
      ...current,
      currentIndex: nextIndex,
      revealed: false,
      score: nextScore,
      skipped: nextSkipped,
    }));

    if (nextIndex >= session.cards.length) {
      void saveSession(nextScore, nextSkipped);
    }
  }

  function handleReveal() {
    if (!currentCard) return;
    setSession((current) => ({ ...current, revealed: true }));

    if (config.audioEnabled) {
      speakKana(currentCard.kana, currentCard.romaji);
    }
  }

  function handleSkip() {
    finishCard(session.score, session.skipped + 1);
  }

  function handleGotIt() {
    finishCard(session.score + 1, session.skipped);
  }

  async function handleQuit() {
    await saveSession(session.score, session.skipped);
    router.push("/");
  }

  function studyAgain() {
    router.push(buildStudyUrl(config));
  }

  if (session.cards.length === 0) {
    return (
      <main className="page-shell items-center justify-center">
        <section className="paper-panel max-w-xl rounded-[2rem] p-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-vermillion">No cards selected</p>
          <h1 className="mt-3 text-4xl font-black tracking-[-0.05em] text-sumi">Build a deck first.</h1>
          <p className="mt-4 text-sm leading-6 text-stone">
            The study route needs at least one script and one kana row. Return to setup and choose a focused practice set.
          </p>
          <Link
            href="/"
            className="focus-ring mt-6 inline-flex rounded-2xl bg-sumi px-5 py-3 text-sm font-black text-white transition hover:bg-vermillion"
          >
            Back to setup
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <ScoreBar
        score={session.score}
        total={session.cards.length}
        currentIndex={session.currentIndex}
        completed={isComplete}
        saving={saving}
        onQuit={handleQuit}
      />

      {isComplete ? (
        <SessionSummary
          score={session.score}
          total={session.cards.length}
          skipped={session.skipped}
          saving={saving}
          saveError={saveError}
          onStudyAgain={studyAgain}
          onNewSession={() => router.push("/")}
          onViewHistory={() => router.push("/history")}
        />
      ) : currentCard ? (
        <div className="flex flex-1 flex-col justify-center pb-8">
          <Flashcard card={currentCard} revealed={session.revealed} audioEnabled={config.audioEnabled} />
          <ActionButtons
            revealed={session.revealed}
            onReveal={handleReveal}
            onSkip={handleSkip}
            onGotIt={handleGotIt}
          />
        </div>
      ) : null}
    </main>
  );
}
