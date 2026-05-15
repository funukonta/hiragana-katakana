import { Suspense } from "react";
import { StudySession } from "@/components/study/StudySession";

function StudyLoading() {
  return (
    <main className="page-shell items-center justify-center">
      <div className="paper-panel rounded-[2rem] px-8 py-6 text-center">
        <p className="kana-glyph text-5xl font-black text-vermillion">あ</p>
        <p className="mt-3 text-sm font-bold uppercase tracking-[0.22em] text-stone">Preparing deck…</p>
      </div>
    </main>
  );
}

export default function StudyPage() {
  return (
    <Suspense fallback={<StudyLoading />}>
      <StudySession />
    </Suspense>
  );
}
