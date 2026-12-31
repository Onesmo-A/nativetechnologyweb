import React from "react";
import { BrandNMark } from "@/components/Common/BrandLogo";

const ServicesBento = () => {
  return (
    <section
      id="solutions"
      className="scroll-mt-20 bg-[#f5f7fa] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
            OUR SERVICES
          </span>
          <h2 className="mt-4 text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0b192c] sm:text-[42px]">
            Built for Modern Business
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#5b6778]">
            Custom software engineering and automated infrastructure for African
            enterprises.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Card 1: Web Platforms (7 cols) */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white pt-6 shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,25,44,0.06)] lg:col-span-7">
            <div className="flex items-start gap-3.5 px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5ebf1] bg-[#f8fafc] text-[#02666d]">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="4" width="18" height="16" rx="2.5" />
                  <path d="M3 9h18" />
                  <circle cx="6.5" cy="6.5" r="0.7" fill="currentColor" />
                  <circle cx="9.5" cy="6.5" r="0.7" fill="currentColor" />
                </svg>
              </div>
              <div>
                <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#0b192c]">
                  Web Platforms
                </h3>
                <p className="mt-0.5 text-[13px] text-[#5b6778]">
                  Fast &amp; scalable
                </p>
              </div>
            </div>

            {/* Browser Window Mockup */}
            <div className="mt-6 px-6 sm:px-10">
              <div className="overflow-hidden rounded-t-2xl border border-b-0 border-[#e5ebf1] bg-[#fbfdff] shadow-[0_-4px_20px_rgba(11,25,44,0.03)]">
                {/* Browser Chrome */}
                <div className="flex items-center justify-between border-b border-[#eef2f6] bg-white px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#f87171]" />
                    <span className="h-2 w-2 rounded-full bg-[#fbbf24]" />
                    <span className="h-2 w-2 rounded-full bg-[#34d399]" />
                  </div>
                  <div className="h-2 w-28 rounded-full bg-[#eef2f6]" />
                  <div className="w-8" />
                </div>

                {/* App Nav Bar */}
                <div className="flex items-center justify-between border-b border-[#f1f5f9] bg-white px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <BrandNMark className="h-3.5 w-4" />
                    <span className="h-2 w-10 rounded-full bg-[#cbd5e1]" />
                  </div>
                  <div className="hidden items-center gap-2.5 sm:flex">
                    <span className="h-1.5 w-7 rounded-full bg-[#e2e8f0]" />
                    <span className="h-1.5 w-7 rounded-full bg-[#e2e8f0]" />
                    <span className="h-1.5 w-7 rounded-full bg-[#e2e8f0]" />
                    <span className="h-1.5 w-7 rounded-full bg-[#e2e8f0]" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-4 w-9 rounded-md bg-[#cbd5e1]" />
                    <span className="h-4 w-4 rounded-full bg-[#e2e8f0]" />
                  </div>
                </div>

                {/* Dashboard Body */}
                <div className="grid grid-cols-12 gap-3 p-4 pb-0">
                  <div className="col-span-8 rounded-t-xl border border-b-0 border-[#e5ebf1] bg-white p-3.5">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1.5">
                        <div className="h-2 w-14 rounded-full bg-[#cbd5e1]" />
                        <div className="h-1.5 w-20 rounded-full bg-[#e2e8f0]" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-md bg-[#e6f6f7] px-2 py-0.5 text-[9.5px] font-semibold text-[#02666d]">
                          &#8599; 15%
                        </span>
                        <span className="rounded-md bg-[#e6f6f7] px-2 py-0.5 text-[9.5px] font-semibold text-[#02666d]">
                          &#8599; 20%
                        </span>
                      </div>
                    </div>
                    <svg viewBox="0 0 260 92" fill="none" className="mt-3 h-[86px] w-full">
                      <defs>
                        <linearGradient id="webChartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#149da3" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#149da3" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2 88 C 36 62, 62 60, 96 68 C 132 76, 158 58, 188 34 C 212 16, 234 14, 258 18 L 258 92 L 2 92 Z"
                        fill="url(#webChartGrad)"
                      />
                      <path
                        d="M2 88 C 36 62, 62 60, 96 68 C 132 76, 158 58, 188 34 C 212 16, 234 14, 258 18"
                        stroke="#0c7c84"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <div className="col-span-4 space-y-2.5">
                    <div className="rounded-xl border border-[#e5ebf1] bg-white p-2.5">
                      <div className="h-2 w-12 rounded-full bg-[#cbd5e1]" />
                      <div className="mt-2 h-8 rounded-lg bg-[#f1f5f9]" />
                      <div className="mt-2 h-1.5 w-16 rounded-full bg-[#e2e8f0]" />
                    </div>
                    <div className="rounded-t-xl border border-b-0 border-[#e5ebf1] bg-white p-2.5">
                      <div className="h-2 w-14 rounded-full bg-[#cbd5e1]" />
                      <div className="mt-2 h-3 rounded bg-[#f1f5f9]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Mobile Apps (5 cols) */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white pt-6 shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,25,44,0.06)] lg:col-span-5">
            <div className="flex items-start gap-3.5 px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5ebf1] bg-[#f8fafc] text-[#02666d]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
                  <path d="M10.5 18h3" />
                </svg>
              </div>
              <div>
                <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#0b192c]">
                  Mobile Apps
                </h3>
                <p className="mt-0.5 text-[13px] text-[#5b6778]">
                  iOS &amp; Android
                </p>
              </div>
            </div>

            {/* Tilted Mobile Device + Floating Widgets */}
            <div className="relative mt-5 flex h-[230px] items-end justify-center overflow-hidden px-6">
              {/* Soft glow */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 52% 65%, rgba(20,157,163,0.16) 0%, rgba(20,157,163,0) 65%)",
                }}
              />

              {/* Angled Phone */}
              <div className="relative z-10 -mb-6 w-[178px] rotate-[12deg] rounded-[28px] border-[4px] border-[#111827] bg-white p-2.5 shadow-[0_18px_38px_rgba(11,25,44,0.16)]">
                <div className="mx-auto mb-2 h-2.5 w-12 rounded-full bg-[#111827]" />
                <div className="flex items-center justify-between px-1">
                  <span className="text-[10.5px] font-bold text-[#0b192c]">
                    Native App
                  </span>
                  <span className="rounded-full bg-[#e6f6f7] px-1.5 py-0.5 text-[7.5px] font-semibold text-[#02666d]">
                    Verified
                  </span>
                </div>
                <svg viewBox="0 0 140 50" fill="none" className="mt-2 h-12 w-full">
                  <path
                    d="M2 38 C 22 24, 38 42, 62 28 C 82 16, 102 36, 138 14"
                    stroke="#0c7c84"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="mt-2 space-y-1.5 rounded-xl bg-[#f8fafc] p-2">
                  <div className="h-2 w-16 rounded-full bg-[#cbd5e1]" />
                  <div className="h-1.5 w-24 rounded-full bg-[#e2e8f0]" />
                  <div className="h-1.5 w-12 rounded-full bg-[#e2e8f0]" />
                </div>
              </div>

              {/* Left Floating Donut Widget */}
              <div className="absolute bottom-7 left-5 z-20 flex items-center gap-2.5 rounded-xl border border-[#e5ebf1] bg-white/95 px-3 py-2.5 shadow-[0_10px_24px_rgba(11,25,44,0.08)] backdrop-blur-xs">
                <svg width="28" height="28" viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="13" fill="none" stroke="#e6f6f7" strokeWidth="4" />
                  <circle
                    cx="18"
                    cy="18"
                    r="13"
                    fill="none"
                    stroke="#0c7c84"
                    strokeWidth="4"
                    strokeDasharray="58 24"
                    strokeLinecap="round"
                    transform="rotate(-90 18 18)"
                  />
                </svg>
                <div className="space-y-1">
                  <div className="h-1.5 w-10 rounded-full bg-[#cbd5e1]" />
                  <div className="h-1.5 w-7 rounded-full bg-[#e2e8f0]" />
                </div>
              </div>

              {/* Right Floating Trend Widget */}
              <div className="absolute bottom-11 right-5 z-20 flex items-center gap-2 rounded-xl border border-[#e5ebf1] bg-white/95 px-3 py-2 shadow-[0_10px_24px_rgba(11,25,44,0.08)] backdrop-blur-xs">
                <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0c7c84] text-white">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M3 17l6-6 4 4 8-8" />
                  </svg>
                </span>
                <div className="space-y-1">
                  <div className="h-1.5 w-12 rounded-full bg-[#cbd5e1]" />
                  <div className="h-1.5 w-8 rounded-full bg-[#e2e8f0]" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Business Systems (4 cols) */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white pt-6 shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,25,44,0.06)] lg:col-span-4">
            <div className="flex items-start gap-3.5 px-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5ebf1] bg-[#f8fafc] text-[#02666d]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
                  <path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
                  <path d="M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
                </svg>
              </div>
              <div>
                <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#0b192c]">
                  Business Systems
                </h3>
                <p className="mt-0.5 text-[13px] text-[#5b6778]">
                  POS &amp; automation
                </p>
              </div>
            </div>

            {/* POS Metrics Frame */}
            <div className="mt-6 px-6">
              <div className="rounded-t-2xl border border-b-0 border-[#e5ebf1] bg-[#fbfdff] p-4 shadow-[0_-4px_18px_rgba(11,25,44,0.025)]">
                <div className="space-y-3">
                  {[
                    { pct: "w-[78%]", badge: "+25%", tone: "bg-[#e6f6f7] text-[#02666d]" },
                    { pct: "w-[46%]", badge: "+15%", tone: "bg-[#e6f6f7] text-[#02666d]" },
                    { pct: "w-[68%]", badge: "+9%", tone: "bg-[#fef2f2] text-[#dc2626]" },
                  ].map((row, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-3">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#e6eef4]">
                        <div
                          className={`h-full rounded-full ${
                            idx === 0
                              ? "bg-[#02666d]"
                              : idx === 1
                                ? "bg-[#0c7c84]"
                                : "bg-[#149da3]"
                          } ${row.pct}`}
                        />
                      </div>
                      <span
                        className={`w-11 shrink-0 rounded-full px-1.5 py-0.5 text-center text-[9.5px] font-semibold ${row.tone}`}
                      >
                        {row.badge}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2.5 border-t border-[#eef2f6] pt-3.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f1f5f9] text-[11px] font-bold text-[#475569]">
                        $
                      </span>
                      <div className="space-y-1">
                        <div className="h-1.5 w-16 rounded-full bg-[#cbd5e1]" />
                        <div className="h-1 w-10 rounded-full bg-[#e2e8f0]" />
                      </div>
                    </div>
                    <div className="h-1.5 w-10 rounded-full bg-[#cbd5e1]" />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#f1f5f9] text-[#475569]">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="9" cy="20" r="1.5" />
                          <circle cx="17" cy="20" r="1.5" />
                          <path d="M3 4h2l2.4 11h10.2l2-7H6.2" />
                        </svg>
                      </span>
                      <div className="space-y-1">
                        <div className="h-1.5 w-14 rounded-full bg-[#cbd5e1]" />
                        <div className="h-1 w-12 rounded-full bg-[#e2e8f0]" />
                      </div>
                    </div>
                    <div className="h-1.5 w-8 rounded-full bg-[#cbd5e1]" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Cloud & Security (8 cols) */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white p-6 shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,25,44,0.06)] lg:col-span-8">
            <div className="flex items-start gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5ebf1] bg-[#f8fafc] text-[#02666d]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-[17px] font-bold tracking-[-0.015em] text-[#0b192c]">
                  Cloud &amp; Security
                </h3>
                <p className="mt-0.5 text-[13px] text-[#5b6778]">
                  24/7 monitoring
                </p>
              </div>
            </div>

            {/* Architectural Network Diagram */}
            <div className="relative mt-4 flex h-[205px] w-full items-center justify-center">
              <svg
                viewBox="0 0 640 190"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-full w-full max-w-[620px]"
                aria-label="Cloud and security monitoring architecture"
              >
                <defs>
                  <radialGradient id="cloudGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#149da3" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#149da3" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Central Glow */}
                <circle cx="320" cy="95" r="78" fill="url(#cloudGlow)" />

                {/* Connecting Lines to Outer Nodes */}
                <path d="M196 42 H244 L274 68" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.7" />
                <path d="M148 118 V152 H234 L274 122" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.7" />
                <path d="M366 68 L412 36 H452" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.7" />
                <path d="M366 122 L408 152 H444" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.7" />
                <path d="M494 36 H538 V78" stroke="#94a3b8" strokeWidth="1.3" strokeOpacity="0.7" />

                {/* Hexagon Wireframe */}
                <polygon
                  points="320,30 376,62 376,128 320,160 264,128 264,62"
                  stroke="#0c7c84"
                  strokeWidth="1.5"
                  fill="#ffffff"
                  fillOpacity="0.65"
                />
                {/* Inner spokes */}
                <line x1="320" y1="30" x2="320" y2="66" stroke="#149da3" strokeWidth="1.2" strokeOpacity="0.7" />
                <line x1="320" y1="124" x2="320" y2="160" stroke="#149da3" strokeWidth="1.2" strokeOpacity="0.7" />
                <line x1="264" y1="62" x2="294" y2="80" stroke="#149da3" strokeWidth="1.2" strokeOpacity="0.7" />
                <line x1="376" y1="62" x2="346" y2="80" stroke="#149da3" strokeWidth="1.2" strokeOpacity="0.7" />
                <line x1="264" y1="128" x2="294" y2="110" stroke="#149da3" strokeWidth="1.2" strokeOpacity="0.7" />
                <line x1="376" y1="128" x2="346" y2="110" stroke="#149da3" strokeWidth="1.2" strokeOpacity="0.7" />

                {/* Hexagon Vertex Nodes */}
                {[
                  [320, 30],
                  [376, 62],
                  [376, 128],
                  [320, 160],
                  [264, 128],
                  [264, 62],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <circle cx={cx} cy={cy} r="10" fill="#149da3" fillOpacity="0.18" />
                    <circle cx={cx} cy={cy} r="5.5" fill="#0c7c84" stroke="#ffffff" strokeWidth="1.8" />
                  </g>
                ))}

                {/* Central Database Cylinder */}
                <g transform="translate(298, 70)">
                  <rect x="0" y="7" width="44" height="36" rx="4" fill="#ffffff" stroke="#02666d" strokeWidth="1.8" />
                  <ellipse cx="22" cy="7" rx="22" ry="7" fill="#e6f6f7" stroke="#02666d" strokeWidth="1.8" />
                  <path d="M0 19 C 0 23, 44 23, 44 19" stroke="#02666d" strokeWidth="1.5" />
                  <path d="M0 31 C 0 35, 44 35, 44 31" stroke="#02666d" strokeWidth="1.5" />
                  <circle cx="34" cy="14" r="1.8" fill="#149da3" />
                  <circle cx="34" cy="26" r="1.8" fill="#149da3" />
                  <circle cx="34" cy="38" r="1.8" fill="#149da3" />
                </g>

                {/* Top-Left Callout Pill: 50.4% */}
                <g transform="translate(136, 26)">
                  <rect width="60" height="28" rx="8" fill="#ffffff" stroke="#e5ebf1" strokeWidth="1.2" />
                  <text x="30" y="18" textAnchor="middle" fill="#0b192c" fontSize="11.5" fontWeight="600">
                    50.4%
                  </text>
                </g>

                {/* Mid-Left Mini Module Pill */}
                <g transform="translate(92, 92)">
                  <rect width="84" height="26" rx="7" fill="#ffffff" stroke="#e5ebf1" strokeWidth="1.2" />
                  <rect x="10" y="8" width="10" height="10" rx="2.5" fill="#149da3" fillOpacity="0.8" />
                  <rect x="26" y="8" width="10" height="10" rx="2.5" fill="#0c7c84" fillOpacity="0.35" />
                  <rect x="44" y="11" width="14" height="4" rx="2" fill="#cbd5e1" />
                  <rect x="64" y="8" width="10" height="10" rx="2.5" fill="#02666d" fillOpacity="0.7" />
                </g>

                {/* Bottom-Left Server Rack */}
                <g transform="translate(192, 134)">
                  <rect width="38" height="36" rx="5" fill="#ffffff" stroke="#02666d" strokeWidth="1.6" />
                  <line x1="0" y1="12" x2="38" y2="12" stroke="#02666d" strokeWidth="1.2" />
                  <line x1="0" y1="24" x2="38" y2="24" stroke="#02666d" strokeWidth="1.2" />
                  <circle cx="8" cy="6" r="1.5" fill="#149da3" />
                  <circle cx="8" cy="18" r="1.5" fill="#149da3" />
                  <circle cx="8" cy="30" r="1.5" fill="#149da3" />
                </g>

                {/* Top-Right Server Rack */}
                <g transform="translate(454, 18)">
                  <rect width="38" height="36" rx="5" fill="#ffffff" stroke="#02666d" strokeWidth="1.6" />
                  <line x1="0" y1="12" x2="38" y2="12" stroke="#02666d" strokeWidth="1.2" />
                  <line x1="0" y1="24" x2="38" y2="24" stroke="#02666d" strokeWidth="1.2" />
                  <circle cx="8" cy="6" r="1.5" fill="#149da3" />
                  <circle cx="8" cy="18" r="1.5" fill="#149da3" />
                  <circle cx="8" cy="30" r="1.5" fill="#149da3" />
                </g>

                {/* Mid-Right Mini Module Pill */}
                <g transform="translate(496, 78)">
                  <rect width="84" height="26" rx="7" fill="#ffffff" stroke="#e5ebf1" strokeWidth="1.2" />
                  <rect x="10" y="8" width="10" height="10" rx="2.5" fill="#0c7c84" fillOpacity="0.8" />
                  <rect x="26" y="8" width="10" height="10" rx="2.5" fill="#149da3" fillOpacity="0.4" />
                  <rect x="44" y="11" width="14" height="4" rx="2" fill="#cbd5e1" />
                  <rect x="64" y="8" width="10" height="10" rx="2.5" fill="#02666d" fillOpacity="0.7" />
                </g>

                {/* Bottom-Right Callout Pill: 99.9% uptime */}
                <g transform="translate(444, 138)">
                  <rect width="98" height="28" rx="8" fill="#ffffff" stroke="#e5ebf1" strokeWidth="1.2" />
                  <text x="49" y="18" textAnchor="middle" fill="#0b192c" fontSize="11" fontWeight="600">
                    99.9% uptime
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;
