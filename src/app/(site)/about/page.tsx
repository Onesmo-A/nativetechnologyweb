import CtaBanner from "@/components/CtaBanner";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Native Technology — custom software engineering, mobile applications, business automation, and cloud infrastructure for modern Africa.",
};

const METRICS = [
  { value: "4.9/5", label: "Enterprise Client Rating" },
  { value: "99.9%", label: "Verified System Uptime" },
  { value: "15+", label: "Production Platforms" },
  { value: "24/7", label: "Dedicated Engineering Support" },
];

const CAPABILITIES = [
  "Web & Mobile Application Development",
  "Business Systems & POS Automation",
  "Product Architecture & UI/UX Design",
  "Cloud Hosting, Security & Audits",
  "Payment Gateway & API Integrations",
  "Long-Term Maintenance & IT Advisory",
];

const PRINCIPLES = [
  {
    step: "01",
    title: "Reliable Engineering",
    description:
      "Clean architecture, security-first practices, and rigorous testing that keep your platform fast and dependable as your operations scale.",
  },
  {
    step: "02",
    title: "Built for Real Operations",
    description:
      "Every interface is designed around daily speed — offline resilience, local payment workflows like AZAM Pay and ZenoPay, and clear reporting.",
  },
  {
    step: "03",
    title: "Long-Term Partnership",
    description:
      "We stay with you beyond launch with proactive monitoring, structured updates, and practical technical guidance as your business grows.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#f5f7fa]">
      {/* Page Hero */}
      <section className="pb-12 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#5b6778]">
            <Link href="/" className="transition-colors hover:text-[#02666d]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0b192c]">About Us</span>
          </nav>

          <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
            ABOUT NATIVE TECHNOLOGY
          </span>

          <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h1 className="text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0b192c] sm:text-[46px]">
                Engineering Reliable Digital Infrastructure for Modern Africa.
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15.5px] leading-[1.7] text-[#5b6778]">
                Native Technology is a Tanzania-based software engineering studio
                focused on fast web platforms, native mobile apps, and dependable
                business systems built for everyday scale.
              </p>
            </div>
          </div>

          {/* 4-Column Metrics */}
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
            {METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#e5ebf1] bg-white p-6 shadow-[0_8px_28px_rgba(11,25,44,0.03)]"
              >
                <div className="text-[32px] font-bold tracking-[-0.03em] text-[#02666d] sm:text-[36px]">
                  {item.value}
                </div>
                <p className="mt-1.5 text-[13.5px] font-medium text-[#5b6778]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Principles */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left: Capabilities Card */}
            <div className="rounded-2xl border border-[#e5ebf1] bg-white p-7 shadow-[0_8px_30px_rgba(11,25,44,0.035)] sm:p-9 lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-[#e6f6f7] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#02666d]">
                WHY NATIVE TECHNOLOGY
              </span>

              <h2 className="mt-4 text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0b192c] sm:text-[32px]">
                Thoughtful design paired with disciplined engineering.
              </h2>

              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#5b6778]">
                From early startups to established institutions, we translate
                complex operational workflows into calm, intuitive software that
                teams genuinely enjoy using every day.
              </p>

              <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {CAPABILITIES.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 text-[14px] font-medium text-[#1e293b]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e6f6f7] text-[#02666d]">
                      <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path
                          d="M3.5 8.5L6.5 11.5L12.5 4.5"
                          stroke="currentColor"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/works"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0b192c] py-1.5 pl-5 pr-1.5 text-[13.5px] font-semibold text-white shadow-[0_8px_20px_rgba(11,25,44,0.14)] transition-all hover:bg-[#132944]"
                >
                  <span>Explore Our Work</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#149da3] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-full border border-[#d3dde8] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0b192c] transition-colors hover:border-[#0b192c]"
                >
                  View Services
                </Link>
              </div>
            </div>

            {/* Right: 3 Minimalist Principle Cards */}
            <div className="space-y-4 lg:col-span-6">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-[#e5ebf1] bg-white p-6 shadow-[0_8px_28px_rgba(11,25,44,0.03)] sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f6f8] text-[13px] font-bold text-[#02666d]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#0b192c]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#5b6778]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
