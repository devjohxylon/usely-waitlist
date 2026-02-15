"use client";

const WHY_BULLETS = [
  "Sub second latency vs 15–60 min on free APIs",
  "Real time ingestion + ensemble models",
  "Resolution alignment for prediction market edge",
];

export function WhatWeDo() {
  return (
    <section
      className="relative z-[30] overflow-hidden bg-[#030303] px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      id="what-we-do"
    >
      <div className="section-glow section-glow--what" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl">
        <h2 className="text-center text-sm font-medium uppercase tracking-widest text-[#666]">
          What we do
        </h2>
        <div className="mt-6 space-y-4 text-center">
          <p className="text-sm leading-relaxed text-[#a0a0a0] sm:text-base">
            We&apos;re building high frequency, low latency weather data feeds and probabilistic
            forecasting APIs to power automated trading bots on Kalshi and Polymarket weather
            contracts. Think real time ingestion, ensemble models, and seamless resolution
            alignment for edge in prediction markets.
          </p>
          <p className="text-sm leading-relaxed text-[#a0a0a0] sm:text-base">
            Weather&apos;s our launchpad, more pipelines are on the way.</p>
        </div>
        <div className="mt-8 border-t border-white/10 pt-8">
          <p className="text-center text-xs font-medium uppercase tracking-widest text-[#666]">
            Why Usely
          </p>
          <ul className="mt-3 space-y-1.5 text-center text-sm text-[#888] sm:text-base">
            {WHY_BULLETS.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0a0a0a] transition hover:bg-[#e5e5e5]"
          >
            Get early access
          </a>
        </div>
      </div>
    </section>
  );
}
