"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/Common/BrandLogo";

const Footer = () => {
  return (
    <footer className="border-t border-[#e5ebf1] bg-[#f5f7fa]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          {/* Col 1: Brand + Contact */}
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center">
              <BrandLogo />
            </Link>

            <p className="mt-4 max-w-[270px] text-[13.5px] leading-[1.6] text-[#5b6778]">
              Software &amp; cloud infrastructure for modern Africa.
            </p>

            <ul className="mt-6 space-y-2.5 text-[13px] text-[#5b6778]">
              <li>
                <a
                  href="mailto:nativetechnology53@gmail.com"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#02666d]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#64748b]">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M3 7l9 6 9-6" />
                  </svg>
                  <span>nativetechnology53@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+255743331626"
                  className="inline-flex items-center gap-2.5 transition-colors hover:text-[#02666d]"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#64748b]">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
                  </svg>
                  <span>+255 743 331 626</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-[#64748b]">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>Dar es Salaam Tanzania</span>
              </li>
            </ul>
          </div>

          {/* Col 2: Solutions */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h3 className="text-[13.5px] font-bold text-[#0b192c]">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#5b6778]">
              <li>
                <Link href="/services" className="transition-colors hover:text-[#02666d]">
                  Web Platforms
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[#02666d]">
                  Mobile Apps
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[#02666d]">
                  Business Systems
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-[#02666d]">
                  Cloud &amp; Security
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Products */}
          <div className="lg:col-span-2">
            <h3 className="text-[13.5px] font-bold text-[#0b192c]">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#5b6778]">
              <li>
                <Link href="/works" className="transition-colors hover:text-[#02666d]">
                  StokaPOS
                </Link>
              </li>
              <li>
                <Link href="/works" className="transition-colors hover:text-[#02666d]">
                  TAPHE Awards
                </Link>
              </li>
              <li>
                <Link href="/works" className="transition-colors hover:text-[#02666d]">
                  DERMS Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-[13.5px] font-bold text-[#0b192c]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px] text-[#5b6778]">
              <li>
                <Link href="/about" className="transition-colors hover:text-[#02666d]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#clients" className="transition-colors hover:text-[#02666d]">
                  Clients
                </Link>
              </li>
              <li>
                <Link href="/#pricing" className="transition-colors hover:text-[#02666d]">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#02666d]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-2 border-t border-[#e5ebf1] pb-16 pt-6 text-[12.5px] text-[#5b6778] sm:flex-row sm:pb-6">
          <p>&copy; 2027 Native Technology. All rights reserved.</p>
          <p>nativetechnology.africa</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
