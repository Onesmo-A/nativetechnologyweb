import ScrollUp from "@/components/Common/ScrollUp";
import CtaBanner from "@/components/CtaBanner";
import Hero from "@/components/Hero";
import PricingSection from "@/components/PricingSection";
import SelectedWork from "@/components/SelectedWork";
import ServicesBento from "@/components/ServicesBento";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "Native Technology | Enterprise Software, Mobile Apps & Cloud",
  },
  description:
    "Custom software engineering, mobile applications, business automation, and 24/7 cloud infrastructure built for modern African enterprises.",
};

export default function Home() {
  return (
    <main className="bg-[#f5f7fa]">
      <ScrollUp />
      <Hero />
      <ServicesBento />
      <SelectedWork />
      <PricingSection />
      <CtaBanner />
    </main>
  );
}
