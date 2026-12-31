"use client";

import Link from "next/link";
import { useState } from "react";

type BillingCycle = "standard" | "bundle";

const PLANS = [
  {
    id: "web",
    name: "Web Platforms",
    subtitle: "For websites, portals & startups",
    standardPrice: "450k+",
    bundlePrice: "380k+",
    currency: "TSh",
    priceNoteStandard: "starting price",
    priceNoteBundle: "with annual care plan",
    featured: false,
    ctaLabel: "Get Started",
    ctaHref: "/contact?plan=web",
    features: [
      "Custom web platform & portal",
      "Standard cloud hosting & SSL",
      "Email & chat support",
    ],
  },
  {
    id: "apps",
    name: "Mobile & Business Apps",
    subtitle: "For iOS, Android & growing teams",
    standardPrice: "1M+",
    bundlePrice: "850k+",
    currency: "TSh",
    priceNoteStandard: "starting price",
    priceNoteBundle: "with annual care plan",
    featured: true,
    badge: "POPULAR",
    ctaLabel: "Book a Demo",
    ctaHref:
      "https://wa.me/255743331626?text=Hello%2C%20I%27d%20like%20to%20book%20a%20demo%20for%20mobile%20and%20business%20apps.",
    features: [
      "iOS, Android & web applications",
      "POS & business automation systems",
      "Priority 24/7 support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "For custom corporate scale",
    standardPrice: null,
    bundlePrice: null,
    currency: null,
    priceNoteStandard: "tailored pricing",
    priceNoteBundle: "tailored pricing",
    featured: false,
    ctaLabel: "Contact Sales",
    ctaHref: "/contact?plan=enterprise",
    features: [
      "Dedicated infrastructure",
      "Advanced security & audits",
      "24/7 dedicated SLA support",
    ],
  },
];

const PricingSection = () => {
  const [billing, setBilling] = useState<BillingCycle>("standard");

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-[#f5f7fa] py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Header Row + Billing Toggle */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
              PRICING
            </span>
            <h2 className="mt-4 text-[34px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0b192c] sm:text-[42px]">
              <span className="block">Affordable, Transparent</span>
              <span className="block">Plans</span>
            </h2>
          </div>

          {/* Interactive Standard / Annual Care Bundle Toggle */}
          <div
            className="inline-flex self-start rounded-full border border-[#e5ebf1] bg-white p-1.5 shadow-[0_4px_14px_rgba(11,25,44,0.03)] sm:self-auto"
            role="group"
            aria-label="Pricing mode"
          >
            <button
              type="button"
              onClick={() => setBilling("standard")}
              aria-pressed={billing === "standard"}
              className={`rounded-full px-5 py-2 text-[13px] font-semibold transition-all ${
                billing === "standard"
                  ? "bg-[#0b192c] text-white shadow-xs"
                  : "text-[#5b6778] hover:text-[#0b192c]"
              }`}
            >
              Project
            </button>
            <button
              type="button"
              onClick={() => setBilling("bundle")}
              aria-pressed={billing === "bundle"}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                billing === "bundle"
                  ? "bg-[#0b192c] text-white shadow-xs"
                  : "text-[#5b6778] hover:text-[#0b192c]"
              }`}
            >
              <span>Care Bundle</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  billing === "bundle"
                    ? "bg-[#149da3] text-white"
                    : "bg-[#02666d] text-white"
                }`}
              >
                Save 15%
              </span>
            </button>
          </div>
        </div>

        {/* 3-Column Pricing Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {PLANS.map((plan) => {
            const price =
              billing === "standard" ? plan.standardPrice : plan.bundlePrice;
            const note =
              billing === "standard"
                ? plan.priceNoteStandard
                : plan.priceNoteBundle;

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between rounded-2xl bg-white p-6 transition-all duration-300 lg:p-8 ${
                  plan.featured
                    ? "border-[1.5px] border-[#0d9488] shadow-[0_14px_38px_rgba(2,102,109,0.09)]"
                    : "border border-[#e5ebf1] shadow-[0_8px_30px_rgba(11,25,44,0.035)] hover:border-[#d3dde8]"
                }`}
              >
                {plan.badge && (
                  <span className="absolute right-6 top-6 rounded-full bg-[#149da3] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-white">
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#0b192c]">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-[13.5px] text-[#5b6778]">
                    {plan.subtitle}
                  </p>

                  {/* Price */}
                  <div className="mt-8">
                    {price !== null ? (
                      <div>
                        <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                          <span className="text-[20px] font-bold tracking-tight text-[#5b6778] lg:text-[24px]">
                            {plan.currency}
                          </span>
                          <span className="text-[38px] font-bold leading-none tracking-[-0.035em] text-[#0b192c] lg:text-[44px]">
                            {price}
                          </span>
                        </div>
                        <p className="mt-2 text-[13px] text-[#5b6778]">
                          {note}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <div className="text-[38px] font-bold leading-none tracking-[-0.035em] text-[#0b192c] lg:text-[44px]">
                          Custom
                        </div>
                        <p className="mt-2 text-[13px] text-[#5b6778]">
                          {note}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Divider */}
                  <div className="my-7 h-px w-full bg-[#eef2f6]" />

                  {/* Features */}
                  <ul className="space-y-3.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-3 text-[14px] text-[#334155]"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 16 16"
                          fill="none"
                          className="shrink-0 text-[#0c7c84]"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <div className="mt-9">
                  {plan.featured ? (
                    <a
                      href={plan.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-full items-center justify-between rounded-full bg-[#0b192c] py-2 pl-6 pr-2 text-[14px] font-semibold text-white shadow-[0_10px_22px_rgba(11,25,44,0.16)] transition-all hover:bg-[#132944]"
                    >
                      <span>{plan.ctaLabel}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#149da3] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={plan.ctaHref}
                      className="flex w-full items-center justify-center rounded-full border border-[#0b192c]/70 bg-white px-6 py-3 text-[14px] font-semibold text-[#0b192c] transition-all hover:border-[#0b192c] hover:bg-[#f8fafc]"
                    >
                      {plan.ctaLabel}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
