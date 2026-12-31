import ContactFormClient from "@/components/Contact/ContactFormClient";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Native Technology to discuss your web platform, mobile app, or enterprise business system.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ plan?: string }>;
}) {
  const resolved = searchParams ? await searchParams : undefined;

  return (
    <main className="bg-[#f5f7fa] pb-20 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#5b6778]">
          <Link href="/" className="transition-colors hover:text-[#02666d]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#0b192c]">Contact</span>
        </nav>

        <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
          GET IN TOUCH
        </span>

        <h1 className="mt-4 text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0b192c] sm:text-[46px]">
          Let&apos;s Build Your Next System
        </h1>
        <p className="mt-3 max-w-[540px] text-[15.5px] leading-[1.65] text-[#5b6778]">
          Book a consultation with our engineering team in Tanzania. We reply
          promptly with clear scope, timeline, and pricing.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <ContactFormClient initialPlan={resolved?.plan} />
          </div>

          {/* Right: Direct Contact + Pricing Reference */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#e5ebf1] bg-white p-7 shadow-[0_8px_30px_rgba(11,25,44,0.035)]">
              <h2 className="text-[18px] font-bold tracking-[-0.02em] text-[#0b192c]">
                Direct Channels
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#5b6778]">
                Reach our team directly via email, phone, or WhatsApp.
              </p>

              <ul className="mt-6 space-y-4 text-[14px] text-[#334155]">
                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f6f8] text-[#02666d]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M3 7l9 6 9-6" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#5b6778]">
                      Email
                    </div>
                    <a
                      href="mailto:nativetechnology53@gmail.com"
                      className="font-semibold text-[#0b192c] hover:text-[#02666d]"
                    >
                      nativetechnology53@gmail.com
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f6f8] text-[#02666d]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#5b6778]">
                      Phone &amp; WhatsApp
                    </div>
                    <a
                      href="tel:+255743331626"
                      className="font-semibold text-[#0b192c] hover:text-[#02666d]"
                    >
                      +255 743 331 626
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f1f6f8] text-[#02666d]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#5b6778]">
                      Location
                    </div>
                    <div className="font-semibold text-[#0b192c]">
                      Dar es Salaam, Tanzania
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-6 pt-5 border-t border-[#eef2f6]">
                <a
                  href="https://wa.me/255743331626"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#02666d] bg-[#e6f6f7]/60 px-5 py-2.5 text-[13.5px] font-semibold text-[#02666d] transition-colors hover:bg-[#02666d] hover:text-white"
                >
                  <span>Chat on WhatsApp</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#e5ebf1] bg-white p-7 shadow-[0_8px_30px_rgba(11,25,44,0.035)]">
              <h3 className="text-[15.5px] font-bold text-[#0b192c]">
                Starting Pricing Guide
              </h3>
              <div className="mt-4 space-y-3 text-[13.5px]">
                <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-2.5">
                  <span className="text-[#5b6778]">Web Platforms</span>
                  <span className="font-bold text-[#0b192c]">TSh 450k+</span>
                </div>
                <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-2.5">
                  <span className="text-[#5b6778]">Mobile &amp; Business Apps</span>
                  <span className="font-bold text-[#0b192c]">TSh 1M+</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5b6778]">Enterprise Infrastructure</span>
                  <span className="font-bold text-[#02666d]">Custom</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
