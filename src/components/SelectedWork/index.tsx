import Image from "next/image";
import Link from "next/link";
import React from "react";
import { BrandNMark } from "@/components/Common/BrandLogo";

const SelectedWork = () => {
  return (
    <section
      id="products"
      className="scroll-mt-20 bg-[#f5f7fa] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
              SELECTED WORK
            </span>
            <h2 className="mt-4 text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0b192c] sm:text-[42px]">
              <span className="block">Proven Platforms in</span>
              <span className="block">Production</span>
            </h2>
          </div>

          <Link
            href="/works"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#02666d] transition-colors hover:text-[#0c7c84]"
          >
            <span>View all projects</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        {/* 3-Column Product Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: StokaPOS */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white pt-6 shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,25,44,0.06)]">
            <div className="px-6">
              <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#0b192c]">
                StokaPOS
              </h3>
              <p className="mt-1 text-[13.5px] text-[#5b6778]">
                Retail &amp; inventory
              </p>
            </div>

            {/* Cropped StokaPOS UI Preview */}
            <div className="mt-6 pl-5">
              <div className="overflow-hidden rounded-tl-xl border border-b-0 border-r-0 border-[#e5ebf1] bg-[#f8fafc] shadow-[0_-2px_16px_rgba(11,25,44,0.03)]">
                {/* Top App Bar */}
                <div className="flex items-center gap-2 border-b border-[#eef2f6] bg-white px-3.5 py-2.5">
                  <BrandNMark className="h-3.5 w-4" />
                  <span className="text-[11px] font-bold text-[#0b192c]">
                    StokaPOS
                  </span>
                </div>

                <div className="grid grid-cols-12">
                  {/* Left Sidebar Icons */}
                  <div className="col-span-2 flex flex-col items-center gap-3 border-r border-[#eef2f6] bg-white py-3 text-[#94a3b8]">
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#e6f6f7] text-[#02666d]">
                      <span className="h-2 w-2 rounded-xs bg-[#02666d]" />
                    </span>
                    <span className="h-2 w-2 rounded-xs bg-[#cbd5e1]" />
                    <span className="h-2 w-2 rounded-xs bg-[#cbd5e1]" />
                    <span className="h-2 w-2 rounded-xs bg-[#cbd5e1]" />
                    <span className="h-2 w-2 rounded-xs bg-[#cbd5e1]" />
                  </div>

                  {/* Main Dashboard Content */}
                  <div className="col-span-10 p-3">
                    <div className="grid grid-cols-12 gap-2.5">
                      {/* Daily Sales Chart */}
                      <div className="col-span-8 rounded-xl border border-[#eef2f6] bg-white p-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-medium text-[#5b6778]">
                            Daily Sales
                          </span>
                          <span className="rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[7.5px] font-medium text-[#64748b]">
                            Last Month
                          </span>
                        </div>
                        <div className="mt-0.5 text-[15px] font-bold tracking-tight text-[#0b192c]">
                          $12,450
                        </div>
                        <div className="text-[8px] font-semibold text-[#0c7c84]">
                          +$2,430 (+12%)
                        </div>
                        <svg viewBox="0 0 150 48" fill="none" className="mt-1.5 h-11 w-full">
                          <defs>
                            <linearGradient id="stokaGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#149da3" stopOpacity="0.24" />
                              <stop offset="100%" stopColor="#149da3" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M2 42 C 24 30, 44 38, 68 28 C 92 18, 114 30, 146 6 L 146 48 L 2 48 Z"
                            fill="url(#stokaGrad)"
                          />
                          <path
                            d="M2 42 C 24 30, 44 38, 68 28 C 92 18, 114 30, 146 6"
                            stroke="#0c7c84"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                        <div className="mt-1 flex justify-between text-[7px] text-[#94a3b8]">
                          <span>Sun</span>
                          <span>Mon</span>
                          <span>Tue</span>
                          <span>Wed</span>
                          <span>Thu</span>
                          <span>Fri</span>
                          <span>Sat</span>
                        </div>
                      </div>

                      {/* Right Stock Levels */}
                      <div className="col-span-4 rounded-xl border border-[#eef2f6] bg-white p-2">
                        <div className="text-[8.5px] font-bold text-[#0b192c]">
                          Analytics
                        </div>
                        <div className="mt-1.5 text-[7.5px] font-semibold text-[#5b6778]">
                          Stock levels
                        </div>
                        <div className="mt-1.5 space-y-2">
                          {["w-[86%]", "w-[68%]", "w-[74%]", "w-[52%]"].map(
                            (w, idx) => (
                              <div key={idx} className="space-y-0.5">
                                <div className="h-1 w-10 rounded-full bg-[#e2e8f0]" />
                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e6f6f7]">
                                  <div className={`h-full rounded-full bg-[#0c7c84] ${w}`} />
                                </div>
                              </div>
                            ),
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Inventory Table */}
                    <div className="mt-2.5 rounded-xl border border-[#eef2f6] bg-white p-2.5">
                      <div className="mb-1.5 text-[9px] font-bold text-[#0b192c]">
                        Inventory
                      </div>
                      <div className="space-y-1.5 text-[8px]">
                        {[
                          { name: "POS Terminals", qty: "12 items", price: "$15", pill: "+25%", tone: "bg-[#e6f6f7] text-[#02666d]" },
                          { name: "Thermal Rolls", qty: "24 items", price: "$26", pill: "+15%", tone: "bg-[#e6f6f7] text-[#02666d]" },
                          { name: "Barcode Scanners", qty: "8 items", price: "$29", pill: "-3%", tone: "bg-[#fef2f2] text-[#dc2626]" },
                        ].map((row) => (
                          <div
                            key={row.name}
                            className="flex items-center justify-between border-t border-[#f1f5f9] pt-1.5"
                          >
                            <span className="truncate font-medium text-[#334155]">
                              {row.name}
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="text-[#8492a6]">{row.price}</span>
                              <span className={`rounded-full px-1.5 py-0.5 text-[7.5px] font-semibold ${row.tone}`}>
                                {row.pill}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 2: TAPHE Awards */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white pt-6 shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,25,44,0.06)]">
            <div className="px-6">
              <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#0b192c]">
                TAPHE Awards
              </h3>
              <p className="mt-1 text-[13.5px] text-[#5b6778]">
                Voting portal
              </p>
            </div>

            {/* Cropped TAPHE Live Voting UI Preview */}
            <div className="mt-6 px-5">
              <div className="overflow-hidden rounded-t-xl border border-b-0 border-[#e5ebf1] bg-[#f8fafc] shadow-[0_-2px_16px_rgba(11,25,44,0.03)]">
                {/* Top App Bar */}
                <div className="flex items-center justify-between border-b border-[#eef2f6] bg-white px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    <BrandNMark className="h-3.5 w-4" />
                    <span className="text-[11px] font-bold text-[#0b192c]">
                      Live Voting Portal
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f6f7] px-2 py-0.5 text-[8px] font-semibold text-[#02666d]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#149da3]" />
                    Verified Live
                  </span>
                </div>

                <div className="p-3">
                  <div className="text-[10.5px] font-bold text-[#0b192c]">
                    Live voting
                  </div>
                  <div className="text-[8px] text-[#8492a6]">
                    Real-time verified tally for active award categories.
                  </div>

                  {/* 3 Candidate Cards */}
                  <div className="mt-2.5 grid grid-cols-3 gap-2">
                    {[
                      { img: "/images/testimonials/auth-01.png", pct: "64%", active: true },
                      { img: "/images/testimonials/auth-02.png", pct: "28%", active: false },
                      { img: "/images/testimonials/auth-03.png", pct: "8%", active: false },
                    ].map((cand, idx) => (
                      <div
                        key={cand.img}
                        className={`rounded-xl border p-2 ${
                          cand.active
                            ? "border-[#149da3] bg-[#f0fdfa]"
                            : "border-[#eef2f6] bg-white"
                        }`}
                      >
                        <div className="relative h-7 w-7 overflow-hidden rounded-full border border-white shadow-xs">
                          <Image
                            src={cand.img}
                            alt={`Nominee ${idx + 1}`}
                            fill
                            sizes="28px"
                            className="object-cover"
                          />
                        </div>
                        <div className="mt-2 h-1.5 w-12 rounded-full bg-[#cbd5e1]" />
                        <div className="mt-1.5 text-[11px] font-bold text-[#0b192c]">
                          {cand.pct}{" "}
                          <span className="text-[8px] font-medium text-[#5b6778]">
                            votes
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Candidates Progress Bars */}
                  <div className="mt-2.5 rounded-xl border border-[#eef2f6] bg-white p-2.5">
                    <div className="mb-2 text-[9px] font-bold text-[#0b192c]">
                      Candidates
                    </div>
                    <div className="space-y-2">
                      {[
                        { img: "/images/testimonials/auth-01.png", pct: "64%", w: "w-[68%]" },
                        { img: "/images/testimonials/auth-02.png", pct: "28%", w: "w-[36%]" },
                        { img: "/images/testimonials/auth-03.png", pct: "8%", w: "w-[14%]" },
                      ].map((row, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="relative h-4 w-4 shrink-0 overflow-hidden rounded-full">
                            <Image src={row.img} alt="" fill sizes="16px" className="object-cover" />
                          </div>
                          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#eef2f6]">
                            <div className={`h-full rounded-full bg-[#149da3] ${row.w}`} />
                          </div>
                          <span className="w-7 text-right text-[8.5px] font-semibold text-[#334155]">
                            {row.pct}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Votes Activity */}
                  <div className="mt-2.5 rounded-xl border border-[#eef2f6] bg-white px-2.5 py-2">
                    <div className="text-[8.5px] font-bold text-[#0b192c]">
                      Votes Activity
                    </div>
                    <div className="mt-1 grid grid-cols-3 gap-2">
                      <div>
                        <div className="text-[12px] font-bold text-[#0b192c]">446</div>
                        <div className="text-[7px] text-[#8492a6]">Verified/min</div>
                      </div>
                      <div>
                        <div className="text-[12px] font-bold text-[#0b192c]">8</div>
                        <div className="text-[7px] text-[#8492a6]">Active rounds</div>
                      </div>
                      <div>
                        <div className="text-[12px] font-bold text-[#0b192c]">194</div>
                        <div className="text-[7px] text-[#8492a6]">Nominees</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          {/* Card 3: DERMS Portal */}
          <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white pt-6 shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(11,25,44,0.06)] md:col-span-2 md:mx-auto md:w-full md:max-w-[440px] lg:col-span-1 lg:max-w-none">
            <div className="px-6">
              <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#0b192c]">
                DERMS Portal
              </h3>
              <p className="mt-1 text-[13.5px] text-[#5b6778]">
                Examination Results Portal
              </p>
            </div>

            {/* Cropped DERMS Portal UI Preview */}
            <div className="mt-6 pl-5">
              <div className="overflow-hidden rounded-tl-xl border border-b-0 border-r-0 border-[#e5ebf1] bg-[#f8fafc] shadow-[0_-2px_16px_rgba(11,25,44,0.03)]">
                {/* Top App Bar */}
                <div className="flex items-center gap-2 border-b border-[#eef2f6] bg-white px-3.5 py-2.5">
                  <BrandNMark className="h-3.5 w-4" />
                  <span className="text-[11px] font-bold text-[#0b192c]">
                    Examination Results Portal
                  </span>
                </div>

                <div className="p-3">
                  {/* District Performance Chart */}
                  <div className="rounded-xl border border-[#eef2f6] bg-white p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] font-bold text-[#0b192c]">
                        District Performance
                      </span>
                      <span className="rounded bg-[#f1f5f9] px-1.5 py-0.5 text-[7.5px] font-medium text-[#64748b]">
                        All Districts
                      </span>
                    </div>
                    <svg viewBox="0 0 210 54" preserveAspectRatio="none" fill="none" className="mt-2 h-12 w-full">
                      <defs>
                        <linearGradient id="dermsGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#149da3" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#149da3" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 46 C 30 32, 62 28, 96 32 C 134 36, 170 24, 210 6 L 210 54 L 0 54 Z"
                        fill="url(#dermsGrad)"
                      />
                      <path
                        d="M0 46 C 30 32, 62 28, 96 32 C 134 36, 170 24, 210 6"
                        stroke="#0c7c84"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="mt-1 flex justify-between text-[7px] text-[#94a3b8]">
                      <span>Sun</span>
                      <span>Mon</span>
                      <span>Tue</span>
                      <span>Wed</span>
                      <span>Thu</span>
                      <span>Fri</span>
                      <span>Sat</span>
                    </div>
                  </div>

                  {/* Summary 4-Stat Row */}
                  <div className="mt-2.5 rounded-xl border border-[#eef2f6] bg-white p-2.5">
                    <div className="text-[8.5px] font-bold text-[#0b192c]">
                      Summary
                    </div>
                    <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                      {[
                        { label: "Completion", val: "98.4%" },
                        { label: "Pass Rate", val: "72.2%" },
                        { label: "Variance", val: "18.7%" },
                        { label: "Avg Score", val: "91.0%" },
                      ].map((stat) => (
                        <div key={stat.label}>
                          <div className="truncate text-[6.5px] text-[#8492a6]">
                            {stat.label}
                          </div>
                          <div className="text-[10.5px] font-bold text-[#0b192c]">
                            {stat.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Regional Heatmap + Progress History */}
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <div className="rounded-xl border border-[#eef2f6] bg-white p-2">
                      <div className="text-[8px] font-bold text-[#0b192c]">
                        Regional Heatmap
                      </div>
                      <div className="mt-1.5 grid grid-cols-6 gap-1">
                        {[
                          0.2, 0.4, 0.6, 0.3, 0.5, 0.2,
                          0.3, 0.5, 0.85, 0.95, 0.7, 0.3,
                          0.2, 0.4, 0.75, 0.65, 0.5, 0.2,
                        ].map((op, i) => (
                          <span
                            key={i}
                            className="h-2.5 rounded-[2px] bg-[#0c7c84]"
                            style={{ opacity: op }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#eef2f6] bg-white p-2">
                      <div className="text-[8px] font-bold text-[#0b192c]">
                        Progress History
                      </div>
                      <div className="mt-2 space-y-2">
                        <div>
                          <div className="text-[7px] text-[#8492a6]">Term 1</div>
                          <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e6f6f7]">
                            <div className="h-full w-[82%] rounded-full bg-[#0c7c84]" />
                          </div>
                        </div>
                        <div>
                          <div className="text-[7px] text-[#8492a6]">Term 2</div>
                          <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-[#e6f6f7]">
                            <div className="h-full w-[68%] rounded-full bg-[#149da3]" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default SelectedWork;
