"use client";

export function PremiumDarkBackground() {
  return (
    <div className="premium-dark-bg pointer-events-none fixed inset-0 z-0" aria-hidden>
      <div className="premium-dark-bg__base" />
      <div className="premium-dark-bg__orb premium-dark-bg__orb--1" />
      <div className="premium-dark-bg__orb premium-dark-bg__orb--2" />
      <div className="premium-dark-bg__orb premium-dark-bg__orb--3" />
      <div className="premium-dark-bg__glow premium-dark-bg__glow--1" />
      <div className="premium-dark-bg__glow premium-dark-bg__glow--2" />
      <div className="premium-dark-bg__glow premium-dark-bg__glow--3" />
      <div className="premium-dark-bg__grain" />
    </div>
  );
}
