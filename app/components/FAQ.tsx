"use client";

const ITEMS = [
  {
    q: "How fast is the data compared to what I can get elsewhere?",
    a: "Most consumer apps and free APIs update every 15–60 minutes, and even pro weather vendors often have 5–15 minute delays. We subscribe directly to NOAA’s publication pipelines and push updates as soon as they’re available. This is typically within a few seconds for METAR and NWS alerts, and within a couple of minutes for new HRRR runs and radar composites. On prediction markets where weather outcomes settle on official observations, that gap is the difference between reacting with everyone else and reacting first.",
  },
  {
    q: "What weather data do you actually provide?",
    a: "At launch we cover the main NOAA sources people use for trading and research: METAR from 900+ ASOS/AWOS stations (temp, dewpoint, visibility, conditions, etc.), HRRR model output at 3 km resolution (hourly out to 18–48 hours depending on the run), NEXRAD Level-III radar mosaics for the CONUS, GOES-16/17 satellite imagery (visible, IR, water vapor), and NWS watches/warnings/advisories. Everything is normalized to a consistent schema with timestamps and station IDs so you can join across feeds. We’re not a weather app, we don’t interpret or display it, we just get the raw data to you fast.",
  },
  {
    q: "Is Usely a trading platform? Do you execute trades?",
    a: "No. We only provide data. You keep your accounts on Kalshi, Polymarket, or wherever you trade. We don’t hold funds, place orders, or see your positions. You plug our API into your own strategy, scripts, or dashboards and trade (or not) on your own.",
  },
  {
    q: "How do I access the data?",
    a: "Two ways, a REST API for one off or batch requests, and a WebSocket for real time streaming so you get new observations and model runs as they’re published. You sign up, get an API key, and hit the docs. We’ll ship official Python and JavaScript SDKs at launch so you’re not hand rolling HTTP calls. WebSocket clients can subscribe by feed type and optional filters to keep payloads small.",
  },
  {
    q: "What are the rate limits and pricing?",
    a: "Free tier has rate limits and a subset of feeds so you can build and test. Pro tiers unlock full real time streams, higher limits, historical backfill, and no cap on stations or grid cells. Exact numbers and tiers will be published at launch. If you’re on the waitlist, you get early access and locked in launch pricing so it doesn’t go up as we add more feeds.",
  },
  {
    q: "Who is this for?",
    a: "Anyone making decisions on real world data where speed matters. That’s mostly prediction market traders right now, or researchers backtesting models, or teams building internal tools. If you’re tired of being last because your data is 20 minutes old, this is for you.",
  },
];

export function FAQ() {
  return (
    <section
      className="relative z-[40] overflow-hidden bg-[#030303] px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
      id="faq"
    >
      <div className="section-glow section-glow--faq" aria-hidden />
      <div className="relative z-10 mx-auto max-w-2xl">
        <h2 className="text-center text-sm font-medium uppercase tracking-widest text-[#666]">
          FAQ
        </h2>
        <div className="mt-6 space-y-0">
          {ITEMS.map((item, i) => (
            <details
              key={item.q}
              className={`group ${i < ITEMS.length - 1 ? "border-b border-white/10" : ""}`}
            >
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 py-4 text-left text-[15px] font-medium text-white transition-colors hover:text-white/90 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 pr-2">{item.q}</span>
                <span className="shrink-0 text-[#666] transition-transform duration-200 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="pb-5 text-sm leading-[1.7] text-[#999]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
