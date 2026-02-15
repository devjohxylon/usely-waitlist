import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service - Usely",
  description: "Terms of service for using the Usely website and services.",
};

export default function TermsPage() {
  return (
    <>
      <main id="main" className="relative z-10 min-h-screen bg-transparent" role="main">
        <section className="relative z-[30] overflow-hidden bg-[#030303] px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-14 lg:px-8">
          <div className="section-glow section-glow--page" aria-hidden />
          <div className="relative z-10 mx-auto max-w-2xl">
            <Link
              href="/"
              className="text-sm text-[#888] transition hover:text-white"
            >
              ← Home
            </Link>
            <h1 className="mt-6 text-2xl font-semibold text-white sm:text-3xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-sm text-[#666]">
              Last updated: February 15th 2026
            </p>

            <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#a0a0a0]">
              <section>
                <h2 className="text-base font-semibold text-white">
                  Acceptance
                </h2>
                <p className="mt-2">
                  By using the Usely website (usely.dev) or any related services, you agree to these
                  Terms of Service. If you do not agree, do not use the site or services. We may
                  update these terms from time to time, the &quot;Last updated&quot; date above will
                  change. Continued use after changes means you accept the updated terms.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Description of services
                </h2>
                <p className="mt-2">
                  Usely provides data infrastructure for prediction markets. Our website currently offers an early access signup
                  (waitlist). We have not yet launched our data or API products, when we do, use of
                  those services may be subject to additional terms, acceptable use policies, and
                  pricing.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Use of the website
                </h2>
                <p className="mt-2">
                  You may use the site for lawful purposes only. You may not attempt to gain
                  unauthorized access to our systems or other users&apos; data, send spam or
                  malicious content through our forms, scrape or overload the site, or use it in any
                  way that could harm Usely or third parties. We may suspend or block access for
                  violations or at our discretion.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  No advice disclaimer
                </h2>
                <p className="mt-2">
                  Nothing on this site or provided through Usely constitutes financial, investment,
                  trading, or legal advice. We provide data feeds only. We do not recommend or
                  endorse any trade, strategy, or decision. Data is sourced from third parties and we do not guarantee its accuracy, completeness, or timeliness. You use
                  our site and any future services at your own risk and are solely responsible for
                  your trading and investment decisions. Past performance or data quality does not
                  imply future results.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Limitation of liability
                </h2>
                <p className="mt-2">
                  To the fullest extent permitted by law, Usely and its affiliates, officers,
                  directors, and employees are not liable for any indirect, incidental, special,
                  consequential, or punitive damages, or any loss of profits, data, or use, arising
                  from your use of the site or services. Our total liability for any claims related to
                  these terms or the site will not exceed the amount you paid us in the twelve months
                  before the claim.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Indemnity
                </h2>
                <p className="mt-2">
                  You agree to indemnify and hold harmless Usely and its affiliates and their
                  officers, directors, and employees from any claims, damages, losses, or expenses
                  including reasonable legal fees arising from your use of the site or services,
                  your violation of these terms, or your violation of any third party rights.
                </p>
              </section>
              <section>
                <h2 className="text-base font-semibold text-white">
                  Contact
                </h2>
                <p className="mt-2">
                  For questions about these terms, contact us at{" "}
                  <a
                    href="https://x.com/uselydotdev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a0a0a0] underline transition hover:text-white"
                  >
                    @uselydotdev on X
                  </a>
                  .
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
