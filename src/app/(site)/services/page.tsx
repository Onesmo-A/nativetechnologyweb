import CtaBanner from "@/components/CtaBanner";
import PricingSection from "@/components/PricingSection";
import ServicesBento from "@/components/ServicesBento";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Native Technology services: custom web platforms, mobile applications, POS & business automation systems, and 24/7 cloud security.",
};

export default function ServicesPage() {
  return (
    <main className="bg-[#f5f7fa]">
      <section className="pb-2 pt-12 sm:pt-16 lg:pt-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[13px] font-medium text-[#5b6778]">
            <Link href="/" className="transition-colors hover:text-[#02666d]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0b192c]">Services</span>
          </nav>
        </div>
      </section>

      <ServicesBento />
      <PricingSection />
      <CtaBanner />
    </main>
  );
}
