"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/Common/BrandLogo";

const NAV_ITEMS = [
  { label: "Solutions", href: "/#solutions" },
  { label: "Products", href: "/#products" },
  { label: "Clients", href: "/#clients" },
  { label: "Pricing", href: "/#pricing" },
];

const Header = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-[#e5ebf1] bg-[#f5f7fa]/90 shadow-[0_1px_12px_rgba(11,25,44,0.03)] backdrop-blur-md"
          : "border-b border-transparent bg-[#f5f7fa]/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <Link
          href="/"
          aria-label="Native Technology home"
          className="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02666d]"
        >
          <BrandLogo />
        </Link>

        {/* Center Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-9 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[14px] font-medium text-[#334155] transition-colors hover:text-[#0b192c] focus:outline-none focus-visible:text-[#02666d]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/signin"
            className="text-[14px] font-medium text-[#334155] transition-colors hover:text-[#0b192c]"
          >
            Sign in
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full bg-[#0b192c] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_2px_10px_rgba(11,25,44,0.14)] transition-all hover:bg-[#142a46] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02666d] focus-visible:ring-offset-2"
          >
            Let&apos;s Start
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5ebf1] bg-white text-[#0b192c] transition-colors hover:bg-[#f8fafc] md:hidden"
        >
          {mobileOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#e5ebf1] bg-white/95 px-5 pb-6 pt-4 shadow-lg backdrop-blur-md md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#1e293b] transition-colors hover:bg-[#f5f7fa] hover:text-[#02666d]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#e5ebf1] pt-4">
            <Link
              href="/signin"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-full border border-[#d6dfe8] bg-white px-5 py-2.5 text-center text-[14px] font-semibold text-[#0b192c] transition-colors hover:bg-[#f5f7fa]"
            >
              Sign in
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-full bg-[#0b192c] px-5 py-2.5 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#142a46]"
            >
              Let&apos;s Start
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
