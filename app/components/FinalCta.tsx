"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function FinalCta() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-3xl font-bold text-white sm:text-4xl">
          Ready to trade with real data?
        </h2>
        <a
          href="/"
          className="mt-8 inline-block rounded-xl border border-white bg-white px-8 py-4 font-semibold text-black transition hover:bg-white/90"
        >
          Get Early Access
        </a>
        <p className="mt-4 text-sm text-[#a0a0a0]">
          No credit card. No BS. Just data.
        </p>
      </motion.div>
    </section>
  );
}
