"use client";

type ActionButtonsProps = {
  revealed: boolean;
  onReveal: () => void;
  onSkip: () => void;
  onGotIt: () => void;
};

export function ActionButtons({ revealed, onReveal, onSkip, onGotIt }: ActionButtonsProps) {
  if (revealed) {
    return (
      <div className="mx-auto grid w-full max-w-2xl gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onGotIt}
          className="focus-ring rounded-2xl bg-vermillion px-6 py-4 text-base font-black text-white shadow-card transition hover:-translate-y-0.5 hover:bg-[#d93f30]"
        >
          Got it ✓
        </button>
        <button
          type="button"
          onClick={onSkip}
          className="focus-ring rounded-2xl border border-sumi/10 bg-white/75 px-6 py-4 text-base font-black text-ink transition hover:-translate-y-0.5 hover:border-vermillion/40 hover:bg-white"
        >
          Skip
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid w-full max-w-2xl gap-3 sm:grid-cols-2">
      <button
        type="button"
        onClick={onReveal}
        className="focus-ring rounded-2xl bg-sumi px-6 py-4 text-base font-black text-white shadow-paper transition hover:-translate-y-0.5 hover:bg-vermillion"
      >
        Reveal
      </button>
      <button
        type="button"
        onClick={onSkip}
        className="focus-ring rounded-2xl border border-sumi/10 bg-white/75 px-6 py-4 text-base font-black text-ink transition hover:-translate-y-0.5 hover:border-vermillion/40 hover:bg-white"
      >
        Skip
      </button>
    </div>
  );
}
