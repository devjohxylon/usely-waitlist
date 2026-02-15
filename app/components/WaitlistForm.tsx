"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";

const schema = z.object({
  email: z.string().min(1, "Email required").max(320).email("Enter a valid email"),
  website: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

async function getCount(): Promise<number> {
  const res = await fetch("/api/waitlist/count", { cache: "no-store" });
  const data = await res.json();
  return typeof data.count === "number" ? data.count : 0;
}

const SUBMITTED_KEY = "usely_waitlist_submitted";

export function WaitlistForm({ onSuccess }: { onSuccess?: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem(SUBMITTED_KEY) === "1") {
      setSubmitted(true);
    }
  }, []);

  useEffect(() => {
    let dead = false;
    const load = () => getCount().then((n) => { if (!dead) setCount(n); });
    load();
    const t = setInterval(load, 30_000);
    return () => { dead = true; clearInterval(t); };
  }, []);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", website: "" },
  });

  async function onSubmit(data: FormData) {
    setError(null);
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Requested-With": "XMLHttpRequest" },
        body: JSON.stringify({ email: data.email.trim().toLowerCase(), website: data.website ?? "" }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(res.status === 429 ? "Too many attempts. Try again in a minute." : (typeof json.error === "string" ? json.error : "Something went wrong."));
        return;
      }
      if (typeof window !== "undefined") sessionStorage.setItem(SUBMITTED_KEY, "1");
      setCount(await getCount());
      setSubmitted(true);
      onSuccess?.();
    } catch {
      setError("Something went wrong. Try again.");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="done"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="flex flex-col items-center gap-4 text-center"
          role="status"
          aria-live="polite"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 400, damping: 12, delay: 0.2 }}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/20"
          >
            <svg className="h-7 w-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </motion.div>
          <h3 className="text-base font-semibold text-white">You&apos;re on the list</h3>
          <p className="text-[13px] text-[#888]">We&apos;ll email you when we open early access.</p>
          {count !== null && (
            <p className="text-[13px] text-[#888]">
              <span className="font-medium text-white/90">{count.toLocaleString()}</span> people waiting
            </p>
          )}
          <a
            href="https://x.com/uselydotdev"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-[13px] text-[#a0a0a0] transition hover:border-white/25 hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            Follow us for updates
          </a>
        </motion.div>
      ) : (
        <form key="form" onSubmit={handleSubmit(onSubmit)} className="flex w-full flex-col gap-4">
          <input {...register("website")} type="text" tabIndex={-1} autoComplete="off" className="absolute -left-[9999px] h-0 w-0 opacity-0 pointer-events-none" aria-hidden />
          <div>
            <input
              {...register("email")}
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-err" : undefined}
              className="w-full rounded-lg border border-white/15 bg-[#0c0c0e] px-4 py-3.5 text-[15px] text-white placeholder-[#666] outline-none transition focus:border-white/30 focus:ring-1 focus:ring-white/20 min-h-[48px]"
            />
            {errors.email && (
              <p id="email-err" className="mt-1.5 text-sm text-red-400" role="alert">{errors.email.message}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="min-h-[48px] w-full rounded-lg bg-white px-4 py-3.5 font-semibold text-[#0a0a0a] transition hover:bg-[#e5e5e5] active:scale-[0.99] disabled:opacity-50"
          >
            {isSubmitting ? "Joining..." : "Join Waitlist"}
          </button>
          {error && <p className="text-center text-sm text-red-400" role="alert">{error}</p>}
          <p className="text-center text-[11px] text-[#666]">We&apos;ll only email you about launch. Unsubscribe anytime.</p>
          <p className="text-center text-[13px] text-[#888]">
            {count !== null ? <><span className="font-medium text-white/90">{count.toLocaleString()}</span> people waiting</> : "Loading..."}
          </p>
        </form>
      )}
    </AnimatePresence>
  );
}
