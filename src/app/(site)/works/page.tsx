import CtaBanner from "@/components/CtaBanner";
import WorksShowcaseClient, {
  PortfolioWork,
} from "@/components/Works/WorksShowcaseClient";
import worksData from "@/components/Works/worksData";
import { getWorksPublic } from "@/lib/publicContent";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Works",
  description:
    "Explore live web platforms, mobile apps, voting portals, and business systems engineered by Native Technology.",
};

const DELIVERY_STEPS = [
  {
    step: "01",
    title: "Discovery & Scope",
    description:
      "We clarify business goals, user workflows, and integration needs before writing a single line of code.",
  },
  {
    step: "02",
    title: "Minimalist UI & Architecture",
    description:
      "Clean, distraction-free interfaces backed by a secure, scalable database and API architecture.",
  },
  {
    step: "03",
    title: "Iterative Engineering",
    description:
      "Fast milestone releases with real staging links so your team sees progress every week.",
  },
  {
    step: "04",
    title: "Launch & 24/7 Care",
    description:
      "Zero-downtime deployment, automated backups, monitoring, and ongoing engineering support.",
  },
];

export default async function WorksPage() {
  const dbWorks = await getWorksPublic();

  const works: PortfolioWork[] =
    dbWorks && dbWorks.length > 0
      ? dbWorks.map((item) => ({
          id: String(item.id),
          title: item.title,
          category: item.category,
          description: item.description,
          tags: item.tags,
          image: item.image,
        }))
      : worksData.map((item) => ({
          id: String(item.id),
          title: item.title,
          category: item.category,
          description: item.description,
          tags: item.tags,
          image: item.image,
          url: item.url,
        }));

  return (
    <main className="bg-[#f5f7fa]">
      {/* Page Hero */}
      <section className="pb-10 pt-12 sm:pt-16 lg:pb-12 lg:pt-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[13px] font-medium text-[#5b6778]">
            <Link href="/" className="transition-colors hover:text-[#02666d]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#0b192c]">Works</span>
          </nav>

          <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
            SELECTED WORK
          </span>

          <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div>
              <h1 className="text-[36px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0b192c] sm:text-[46px]">
                Proven Platforms in Production
              </h1>
              <p className="mt-3 max-w-[580px] text-[15.5px] leading-[1.65] text-[#5b6778]">
                A curated collection of retail POS systems, live voting portals,
                and corporate platforms engineered for performance and reliability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="pb-16 pt-2 lg:pb-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <WorksShowcaseClient works={works} />
        </div>
      </section>

      {/* Minimal Process Strip */}
      <section id="process" className="scroll-mt-20 border-t border-[#e5ebf1] bg-white/60 py-14 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
            OUR PROCESS
          </span>
          <h2 className="mt-4 text-[30px] font-bold leading-[1.12] tracking-[-0.03em] text-[#0b192c] sm:text-[38px]">
            How We Take Ideas to Production
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#e5ebf1] bg-white p-6 shadow-[0_6px_24px_rgba(11,25,44,0.03)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#e6f6f7] text-[12.5px] font-bold text-[#02666d]">
                  {item.step}
                </span>
                <h3 className="mt-4 text-[17px] font-bold tracking-[-0.015em] text-[#0b192c]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5b6778]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
