"use client";

import { useState } from "react";
import { Hero } from "./components/Hero";
import { WhatWeDo } from "./components/WhatWeDo";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main id="main" className="relative z-10 min-h-screen bg-transparent" role="main">
      <Hero onSuccess={() => setSubmitted(true)} />
      <WhatWeDo />
      <FAQ />
      <Footer />
    </main>
  );
}
