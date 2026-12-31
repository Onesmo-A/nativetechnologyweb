import Link from "next/link";
import React from "react";

const CtaBanner = () => {
  return (
    <section
      id="get-started"
      className="scroll-mt-20 bg-[#f5f7fa] pb-20 pt-10 lg:pb-28 lg:pt-14"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="relative overflow-hidden rounded-[28px] bg-[#091727] px-7 py-12 shadow-[0_24px_60px_rgba(9,23,39,0.22),0_14px_44px_-8px_rgba(20,157,163,0.22)] sm:px-12 sm:py-16 lg:px-14 lg:py-16">
          {/* Subtle Right-Side Teal Radial Glow */}
          <div
            className="pointer-events-none absolute -bottom-16 -right-12 h-[320px] w-[360px] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(20,157,163,0.42) 0%, rgba(12,124,132,0.16) 45%, rgba(9,23,39,0) 74%)",
            }}
          />

          {/* Architectural Translucent Glass Panels on Right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] overflow-hidden md:block"
          >
            {/* Top-left angled facet */}
            <div className="absolute right-[42%] top-[-24%] h-[62%] w-[48%] -skew-x-[18deg] rounded-2xl border border-white/[0.06] bg-white/[0.025]" />
            {/* Top-right rectangle */}
            <div className="absolute right-[-6%] top-[-16%] h-[54%] w-[44%] rounded-2xl border border-white/[0.06] bg-white/[0.02]" />
            {/* Bottom-left angled facet */}
            <div className="absolute bottom-[-18%] right-[42%] h-[58%] w-[48%] skew-x-[-18deg] rounded-2xl border border-white/[0.06] bg-white/[0.025]" />
            {/* Bottom-right glowing teal panel */}
            <div className="absolute bottom-[-12%] right-[-4%] h-[56%] w-[42%] rounded-2xl border border-[#149da3]/35 bg-gradient-to-br from-[#149da3]/20 via-[#0c7c84]/12 to-transparent backdrop-blur-xs" />
          </div>

          {/* Content */}
          <div className="relative z-10 max-w-[640px]">
            <span className="inline-flex items-center rounded-full bg-[#0e7c86] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
              GET STARTED
            </span>

            <h2 className="mt-5 text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]">
              Ready to Build Your Next System?
            </h2>

            <p className="mt-3.5 text-[15.5px] leading-[1.6] text-[#94a3b8]">
              Book a consultation with our engineering team today.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="https://wa.me/255743331626?text=Hello%2C%20I%27d%20like%20to%20book%20a%20demo."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3.5 rounded-full bg-white py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-[#0b192c] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all hover:bg-[#f1f5f9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#149da3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091727]"
              >
                <span>Book a Demo</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0c7c84] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>

              <a
                href="mailto:nativetechnology53@gmail.com"
                className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#cbd5e1] transition-colors hover:text-white"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-[#94a3b8]">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                <span>nativetechnology53@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
