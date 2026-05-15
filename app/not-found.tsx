import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell items-center justify-center">
      <section className="paper-panel max-w-xl rounded-[2rem] p-8 text-center">
        <p className="kana-glyph text-6xl font-black text-vermillion">迷</p>
        <h1 className="mt-4 text-3xl font-black tracking-[-0.04em] text-sumi">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-stone">This path drifted off the practice mat. Return to setup and start a focused deck.</p>
        <Link href="/" className="focus-ring mt-6 inline-flex rounded-2xl bg-sumi px-5 py-3 text-sm font-black text-white transition hover:bg-vermillion">
          Back to setup
        </Link>
      </section>
    </main>
  );
}
