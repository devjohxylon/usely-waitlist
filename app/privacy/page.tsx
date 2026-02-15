import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "../components/Footer";

export const metadata: Metadata = {
  title: "Privacy - Usely",
  description: "Privacy policy for Usely. How we collect, use, and protect your information.",
};

export default function PrivacyPage() {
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
              Privacy
            </h1>
            <p className="mt-2 text-sm text-[#666]">
              Last updated: February 15th 2026
            </p>

            <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#a0a0a0]">
              <section>
                <h2 className="text-base font-semibold text-white">
                  Introduction
                </h2>
                <p className="mt-2">
                  Usely (&quot;we,&quot; &quot;us,&quot; &quot;our&quot;) provides real time data
                  infrastructure for prediction markets. This policy describes how we collect, use,
                  and protect your information when you use our website at usely.dev, join our
                  waitlist, or (in the future) use our APIs and services. We only collect what we need
                  to run the product and communicate with you.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Information we collect
                </h2>
                <ul className="mt-2 list-inside list-disc space-y-1.5">
                  <li>
                    <strong className="text-[#c0c0c0]">Waitlist</strong> When you join the
                    waitlist we store your email address and the date and time you signed up. We use
                    this solely to notify you about product launch and relevant product updates.
                  </li>
                  <li>
                    <strong className="text-[#c0c0c0]">Website usage</strong> We use Vercel
                    Analytics to see how the site is used, this data is
                    aggregated and anonymous we do not tie it to your identity or email.
                  </li>
                  <li>
                    <strong className="text-[#c0c0c0]">Future services.</strong> When we launch,
                    account sign up and API usage may involve additional data. We will describe that in product specific terms and
                    update this policy as needed.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  How we use your information
                </h2>
                <p className="mt-2">
                  We use waitlist emails only to send launch and product related updates. We use
                  analytics to improve the site and understand how people find us. We do not sell or
                  rent your data to third parties for marketing. We may share data with service
                  providers only as needed to operate the service, under
                  contracts that protect your data.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Cookies and tracking
                </h2>
                <p className="mt-2">
                  Our site uses minimal tracking. Vercel Analytics for anonymous usage stats. We do
                  not use advertising cookies or third party ad trackers. You can block or delete
                  cookies in your browser the site will still work, but we may not count your visit
                  in analytics.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Where we store your data
                </h2>
                <p className="mt-2">
                  Waitlist data is stored with Supabase (database and infrastructure). Our website
                  and analytics run on Vercel. These providers process data in accordance with their
                  own privacy and security practices. We choose providers that commit to appropriate
                  safeguards for personal data.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Retention
                </h2>
                <p className="mt-2">
                  We keep your waitlist email until you ask us to delete it or we no longer need it
                  for the purposes above. You can request deletion at any time see &quot;Your rights&quot; below. If we add
                  accounts or API usage later, we will define retention for that data in our product
                  terms.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Security
                </h2>
                <p className="mt-2">
                  We use industry standard practices to protect your data. No system is completely secure, and we do not guarantee
                  absolute security but we take reasonable steps to protect your information.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Your rights
                </h2>
                <p className="mt-2">
                  You can unsubscribe from our emails at any time using the link in each message.
                  To request access to, correction of, or deletion of your waitlist data, contact
                  us via X @uselydotdev. We will respond within a reasonable time. If you are
                  in the European Economic Area or the UK, you also have the right to object to
                  processing, request portability, and lodge a complaint with a supervisory
                  authority.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Children
                </h2>
                <p className="mt-2">
                  Our services are not directed at anyone under 18. We do not knowingly collect
                  personal data from children. If you believe we have collected data from a child,
                  please contact us.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Changes to this policy
                </h2>
                <p className="mt-2">
                  We may update this policy from time to time. The &quot;Last updated&quot; date at
                  the top will change when we do. If we make material changes, we will notify
                  waitlist subscribers by email where appropriate. Continued use of the site or
                  services after changes constitutes acceptance of the updated policy.
                </p>
              </section>

              <section>
                <h2 className="text-base font-semibold text-white">
                  Contact
                </h2>
                <p className="mt-2">
                  For privacy related questions or requests, reach us at{" "}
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
