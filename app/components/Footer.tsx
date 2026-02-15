"use client";

const DISCLAIMER = [
  "Nothing on this site or provided through Usely’s services constitutes financial, investment, trading, or legal advice. We provide data feeds only. We do not recommend or endorse any trade, strategy, or decision.",
  "Data is sourced from third parties (e.g. NOAA) and we do not guarantee its accuracy, completeness, or timeliness. Use it at your own risk. You are solely responsible for your trading and investment decisions.",
  "Past performance or data quality does not imply future results.",
];

export function Footer() {
  return (
    <footer className="relative z-20 overflow-hidden border-t border-white/10 bg-[#030303]">
      <div className="section-glow section-glow--footer" aria-hidden />
      <div className="relative z-10 mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 pt-6 pb-3 sm:px-6">
        <a href="#faq" className="min-h-[44px] min-w-[44px] flex items-center justify-center text-sm text-[#888] transition hover:text-white">FAQ</a>
        <a href="/privacy" className="min-h-[44px] min-w-[44px] flex items-center justify-center text-sm text-[#888] transition hover:text-white">Privacy</a>
        <a href="/terms" className="min-h-[44px] min-w-[44px] flex items-center justify-center text-sm text-[#888] transition hover:text-white">Terms</a>
        <span className="text-[#555]">·</span>
        <div className="flex items-center gap-2">
          <span className="text-sm text-[#888]">Follow us</span>
          <a
            href="https://x.com/uselydotdev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[48px] min-w-[48px] items-center justify-center transition-colors hover:opacity-90"
            aria-label="Usely on X"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#888] hover:text-white" fill="currentColor" aria-hidden>
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
      <div className="mx-auto max-w-2xl space-y-2 px-4 pb-4 pt-0 text-center sm:px-6">
        {DISCLAIMER.map((p, i) => (
          <p key={i} className="text-xs leading-[1.6] text-[#888]">
            {p}
          </p>
        ))}
      </div>
      <p className="mx-auto max-w-2xl px-4 pb-6 text-center text-sm text-[#666] sm:px-6">
        © 2026 Usely
      </p>
    </footer>
  );
}
