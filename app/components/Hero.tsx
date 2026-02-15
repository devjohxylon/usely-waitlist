"use client";

import { useState } from "react";
import Image from "next/image";
import { WaitlistForm } from "./WaitlistForm";

export function Hero({ onSuccess }: { onSuccess?: () => void }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <section className="relative min-h-screen w-full bg-transparent" id="hero">
      <div className="hero-fade" aria-hidden />
      <div
        className="absolute inset-0 z-[1] flex flex-col items-center justify-center px-4 py-20 sm:px-6"
        style={{ isolation: "isolate" }}
      >
        <div className="mx-auto w-full max-w-lg text-center">
          <div className="mb-6 flex justify-center">
            {!logoError ? (
              <Image
                src="/logo.png"
                alt="Usely"
                width={120}
                height={40}
                className="h-auto w-[120px] opacity-90"
                onError={() => setLogoError(true)}
                priority
                sizes="120px"
              />
            ) : (
              <span className="text-2xl font-semibold text-white">Usely</span>
            )}
          </div>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl">
            See Reality Before The Market Does
          </h1>
          <p className="mt-4 text-sm text-[#a0a0a0] sm:text-base">
          High frequency, low latency weather data feeds.
          </p>
          <p className="mt-1 text-xs text-[#666] sm:text-sm">
            Sub second latency · 900+ weather stations
          </p>
          <div className="mt-4 flex w-full justify-center">
            <div className="w-full max-w-sm">
              <WaitlistForm onSuccess={onSuccess} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
