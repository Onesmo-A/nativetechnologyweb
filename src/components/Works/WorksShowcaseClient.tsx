"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export type PortfolioWork = {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image?: string;
  url?: string;
};

export default function WorksShowcaseClient({
  works,
}: {
  works: PortfolioWork[];
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(works.map((w) => w.category).filter(Boolean)));
    return ["All", ...unique];
  }, [works]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return works;
    return works.filter((w) => w.category === selectedCategory);
  }, [selectedCategory, works]);

  return (
    <div>
      {/* Minimal Category Filter Pills */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {categories.map((cat) => {
          const active = cat === selectedCategory;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all ${
                active
                  ? "bg-[#0b192c] text-white shadow-xs"
                  : "border border-[#e5ebf1] bg-white text-[#5b6778] hover:border-[#cbd5e1] hover:text-[#0b192c]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* 3-Column Portfolio Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#e5ebf1] bg-white shadow-[0_8px_30px_rgba(11,25,44,0.035)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d3dde8] hover:shadow-[0_16px_38px_rgba(11,25,44,0.06)]"
          >
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#eef2f6] bg-[#f1f5f9]">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e6f6f7] to-[#f8fafc] text-[13px] font-semibold text-[#02666d]">
                    {item.title}
                  </div>
                )}
              </div>

              <div className="p-6">
                <span className="inline-flex items-center rounded-full bg-[#e6f6f7] px-2.5 py-0.5 text-[11px] font-semibold text-[#02666d]">
                  {item.category}
                </span>

                <h2 className="mt-3 text-[19px] font-bold tracking-[-0.02em] text-[#0b192c]">
                  {item.title}
                </h2>

                <p className="mt-2 text-[14px] leading-[1.6] text-[#5b6778]">
                  {item.description}
                </p>

                {item.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-[#f5f7fa] px-2.5 py-1 text-[11px] font-medium text-[#475569]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="border-t border-[#f1f5f9] px-6 py-4">
              {item.url && item.url.startsWith("http") ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#02666d] transition-colors hover:text-[#149da3]"
                >
                  <span>Visit live platform</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#02666d] transition-colors hover:text-[#149da3]"
                >
                  <span>Request a demo</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
