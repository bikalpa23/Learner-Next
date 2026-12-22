import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | Learner",
  description: "Learn what Learner stands for and how we make growth feel achievable.",
};

const values = [
  {
    number: "01",
    title: "Curiosity first",
    text: "We make room for questions, experiments, and the honest process of figuring things out.",
  },
  {
    number: "02",
    title: "Progress over perfection",
    text: "Small, consistent steps create stronger learners than pressure ever could.",
  },
  {
    number: "03",
    title: "Learning together",
    text: "We believe the best ideas become clearer when they are shared with others.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5ef] text-[#17231d]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-6 md:px-10"
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-[19px] font-bold tracking-tight"
        >
          <span className="grid size-8 place-items-center rounded-full bg-[#ef795a] text-sm text-white">
            L
          </span>
          Learner
        </Link>
        <div className="flex items-center gap-6 text-sm font-semibold">
          <Link href="/" className="hidden text-[#667069] transition-colors hover:text-[#17231d] sm:block">
            Home
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-[#17231d]/15 px-5 py-2.5 transition-colors hover:bg-[#17231d] hover:text-white"
            aria-current="page"
          >
            About
          </Link>
        </div>
      </nav>

      <section className="relative mx-auto max-w-[1200px] px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-20">
        <div className="absolute right-[-180px] top-[-30px] size-[420px] rounded-full border border-[#d6d0c1]" />
        <div className="absolute right-[-95px] top-[55px] size-[250px] rounded-full border border-[#d6d0c1]" />

        <div className="relative grid items-end gap-12 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-[#ef795a]">
              <span className="h-px w-8 bg-[#ef795a]" />
              Our story
            </p>
            <h1 className="max-w-[760px] text-[clamp(3.5rem,8vw,7.5rem)] font-semibold leading-[0.86] tracking-[-0.065em]">
              Learning for
              <span className="block font-serif italic font-normal text-[#ef795a]">
                real life.
              </span>
            </h1>
          </div>

          <div className="mb-2 max-w-md lg:justify-self-end">
            <p className="text-xl leading-8 text-[#667069] md:text-2xl md:leading-9">
              We are building a calmer, more human way to learn, grow, and turn
              curiosity into confidence.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="grid size-11 place-items-center rounded-full bg-[#17231d] text-white">
                <svg viewBox="0 0 24 24" fill="none" className="size-5" aria-hidden="true">
                  <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-sm font-bold uppercase tracking-[0.16em]">Built for everyday growth</span>
            </div>
          </div>
        </div>

        <div className="relative mt-16 grid min-h-[280px] overflow-hidden rounded-[32px] bg-[#dfe8d8] md:grid-cols-[1fr_1.15fr]">
          <div className="flex flex-col justify-between p-8 md:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#697368]">
              Our belief
            </p>
            <p className="max-w-md text-3xl font-semibold leading-tight tracking-tight md:text-[42px]">
              Knowledge matters most when it changes what you do next.
            </p>
          </div>
          <div className="relative min-h-[280px] overflow-hidden bg-[#ef795a]">
            <div className="absolute -bottom-28 -right-16 size-[420px] rounded-full border-[56px] border-[#f5b7a6]" />
            <div className="absolute bottom-10 right-10 size-20 rounded-full bg-[#17231d]" />
            <div className="absolute left-10 top-10 font-serif text-[170px] leading-none text-[#f7f5ef]/70">
              ?
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#17231d] text-[#f7f5ef]">
        <div className="mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-28">
          <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#ef795a]">
                What guides us
              </p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
                Simple by
                <br />
                <span className="font-serif font-normal italic text-[#f5b7a6]">design.</span>
              </h2>
            </div>
            <div className="divide-y divide-white/10">
              {values.map((value) => (
                <article key={value.number} className="grid gap-5 py-8 first:pt-0 md:grid-cols-[70px_1fr_1fr] md:items-start md:py-10">
                  <span className="font-serif text-xl italic text-[#ef795a]">{value.number}</span>
                  <h3 className="text-xl font-semibold md:text-2xl">{value.title}</h3>
                  <p className="leading-7 text-[#bdc6bf]">{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 py-20 md:px-10 md:py-28">
        <div className="grid items-center gap-12 rounded-[32px] border border-[#d8d3c6] p-8 md:grid-cols-[1fr_auto] md:p-12">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#ef795a]">
              Keep growing
            </p>
            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              There is always another good question.
            </h2>
          </div>
          <Link
            href="/"
            className="group flex size-32 items-center justify-center rounded-full bg-[#ef795a] text-center text-sm font-bold text-white transition-transform hover:scale-105 md:size-40"
          >
            <span>
              Explore
              <br />
              Learner
              <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
