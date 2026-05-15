"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { AudioToggle } from "@/components/setup/AudioToggle";
import { GroupSelector } from "@/components/setup/GroupSelector";
import { ScriptSelector } from "@/components/setup/ScriptSelector";
import { SessionPreview } from "@/components/setup/SessionPreview";
import { StartButton } from "@/components/setup/StartButton";
import type { KanaGroup, ScriptType } from "@/lib/kana-data";
import { buildStudyUrl, countCardsForSelection } from "@/lib/session-utils";

export default function SetupPage() {
  const router = useRouter();
  const [scripts, setScripts] = useState<ScriptType[]>(["hiragana"]);
  const [groups, setGroups] = useState<KanaGroup[]>(["A-row", "KA-row"]);
  const [audioEnabled, setAudioEnabled] = useState(true);

  const totalCards = useMemo(() => countCardsForSelection(scripts, groups), [scripts, groups]);
  const isValid = scripts.length > 0 && groups.length > 0 && totalCards > 0;

  function handleStart() {
    if (!isValid) return;
    router.push(buildStudyUrl({ scripts, groups, audioEnabled }));
  }

  return (
    <main className="page-shell">
      <header className="flex items-center justify-between gap-4 py-2">
        <Link href="/" className="focus-ring rounded-full text-sm font-black uppercase tracking-[0.28em] text-sumi">
          KanaFlash
        </Link>
        <Link
          href="/history"
          className="focus-ring rounded-full border border-sumi/10 bg-white/60 px-4 py-2 text-sm font-bold text-ink transition hover:border-vermillion/40 hover:bg-white"
        >
          View history
        </Link>
      </header>

      <section className="grid flex-1 items-center gap-8 py-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:py-12 xl:grid-cols-[minmax(0,1fr)_28rem]">
        <div className="space-y-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(18rem,0.45fr)] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-vermillion">Friendly kana drills</p>
              <h1 className="mt-4 max-w-3xl text-5xl font-black leading-[0.96] tracking-[-0.05em] text-sumi sm:text-6xl lg:text-7xl">
                Learn kana in calm, memorable rows.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-stone sm:text-lg">
                Build a focused deck, hear each sound, reveal only after recall, and keep a lightweight history of your
                practice without an account or database.
              </p>
            </div>

            <div className="paper-panel overflow-hidden rounded-[2rem] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-stone">Today’s warm-up</p>
                  <p className="mt-2 text-sm leading-6 text-stone">Try to say the sound before pressing reveal.</p>
                </div>
                <div className="kana-glyph brush-circle animate-breathe text-7xl font-black leading-none text-vermillion">ア</div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs font-bold text-stone">
                <span className="rounded-full bg-white/70 px-3 py-2">listen</span>
                <span className="rounded-full bg-white/70 px-3 py-2">recall</span>
                <span className="rounded-full bg-white/70 px-3 py-2">confirm</span>
              </div>
            </div>
          </div>

          <section className="paper-panel rounded-[2rem] p-5 sm:p-7">
            <div className="mb-7 flex flex-col gap-4 border-b border-sumi/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-black tracking-[-0.03em] text-sumi">Build your deck</h2>
                <p className="mt-1 text-sm text-stone">Short, deliberate sessions beat one overwhelming deck.</p>
              </div>
              <div className="rounded-full bg-vermillion/10 px-4 py-2 text-sm font-bold text-vermillion">
                {totalCards} card{totalCards === 1 ? "" : "s"}
              </div>
            </div>

            <div className="space-y-8">
              <ScriptSelector selected={scripts} onChange={setScripts} />
              <GroupSelector selected={groups} onChange={setGroups} />
              <AudioToggle enabled={audioEnabled} onChange={setAudioEnabled} />
              <div className="grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center">
                <StartButton
                  disabled={!isValid}
                  totalCards={totalCards}
                  scriptCount={scripts.length}
                  groupCount={groups.length}
                  onStart={handleStart}
                />
                <Link
                  href="/history"
                  className="focus-ring flex items-center justify-center rounded-2xl border border-sumi/10 bg-white/70 px-5 py-4 text-sm font-bold text-ink transition hover:border-vermillion/40 hover:bg-white"
                >
                  View history
                </Link>
              </div>
            </div>
          </section>
        </div>

        <SessionPreview scripts={scripts} groups={groups} totalCards={totalCards} audioEnabled={audioEnabled} />
      </section>
    </main>
  );
}
