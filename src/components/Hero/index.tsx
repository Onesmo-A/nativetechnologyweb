"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { BrandNBadge } from "@/components/Common/BrandLogo";

export type HeroSlideInput = {
  image: string;
  title: string;
  description: string;
};

type ShowcaseSlide = {
  id: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  rightCardTitle: string;
  checklist: { label: string; muted?: boolean }[];
  kpiLabel: string;
  kpiValue: string;
  kpiSubtext?: string;
  kpiInline?: boolean;
  taglineLine1: string;
  taglineLine2?: string;
};

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: "mobile",
    badge: "MOBILE APP DEVELOPMENT",
    titleLine1: "Mobile Apps",
    titleLine2: "Built to Perform",
    description:
      "Custom iOS and Android apps designed for speed and daily use.",
    rightCardTitle: "Mobile Apps",
    checklist: [
      { label: "iOS & Android" },
      { label: "Fast & offline-ready" },
    ],
    kpiLabel: "App Speed",
    kpiValue: "60 fps",
    taglineLine1: "Native Feel.",
  },
  {
    id: "enterprise",
    badge: "ENTERPRISE SOFTWARE & AI",
    titleLine1: "Smart Systems",
    titleLine2: "Built to Scale",
    description:
      "Empower your organization with custom software, cloud infrastructure, and intelligent automation built for modern Africa.",
    rightCardTitle: "Automate daily sales",
    checklist: [
      { label: "Auto-sync stock levels" },
      { label: "Instant receipt generation" },
      { label: "Daily revenue summaries" },
      { label: "Real-time analytics reporting" },
    ],
    kpiLabel: "System Uptime",
    kpiValue: "99.9%",
    kpiSubtext: "+14% efficiency this month",
    kpiInline: true,
    taglineLine1: "Your Systems",
    taglineLine2: "Never Sleep.",
  },
  {
    id: "cloud",
    badge: "CLOUD & SECURITY",
    titleLine1: "Cloud Systems",
    titleLine2: "Built to Last",
    description:
      "Resilient cloud architecture, automated monitoring, and enterprise-grade security engineered for 24/7 reliability.",
    rightCardTitle: "Cloud & DevOps",
    checklist: [
      { label: "Zero-downtime deploys" },
      { label: "Automated daily backups" },
      { label: "24/7 threat monitoring" },
    ],
    kpiLabel: "Avg. Latency",
    kpiValue: "18 ms",
    kpiSubtext: "99.98% verified SLA",
    kpiInline: true,
    taglineLine1: "Always Online.",
  },
];

const AVATARS = [
  "/images/testimonials/auth-01.png",
  "/images/testimonials/auth-02.png",
  "/images/testimonials/auth-03.png",
  "/images/team/member-01.png",
];

const SLIDE_INTERVAL_MS = 7000;

function CheckIcon({ muted = false }: { muted?: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 ${muted ? "text-[#94a3b8]" : "text-[#0c7c84]"}`}
      aria-hidden="true"
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileAppMockup() {
  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-[380px] items-center justify-center sm:h-[430px]">
      {/* Soft Teal Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 52% 52%, rgba(20,157,163,0.18) 0%, rgba(20,157,163,0.05) 45%, rgba(20,157,163,0) 72%)",
        }}
      />

      {/* Sleek Slightly Tilted iPhone Frame */}
      <div className="relative z-10 w-[212px] rotate-[5deg] rounded-[38px] bg-gradient-to-br from-[#d8e0e8] via-[#94a3b8] to-[#e2e8f0] p-[2px] shadow-[0_28px_60px_rgba(11,25,44,0.18)] sm:w-[228px]">
        <div className="rounded-[36px] border-[4px] border-[#1f2937] bg-[#f8fafc] p-2.5">
        {/* Dynamic Island */}
        <div className="mx-auto mb-2 flex items-center justify-between px-2 pt-0.5 text-[9px] font-semibold text-[#0b192c]">
          <span>9:41</span>
          <span className="h-3.5 w-14 rounded-full bg-[#0b192c]" />
          <span className="flex items-center gap-0.5">
            <span className="h-1.5 w-2.5 rounded-[2px] bg-[#0b192c]" />
          </span>
        </div>

        {/* App Header */}
        <div className="mb-2.5 flex items-center justify-between px-1.5">
          <span className="text-[12px] font-bold tracking-tight text-[#0b192c]">
            Native App
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#5b6778] shadow-xs">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
          </span>
        </div>

        {/* Chart Card inside Phone */}
        <div className="mb-2.5 rounded-2xl border border-[#e5ebf1] bg-white p-2.5 shadow-[0_2px_8px_rgba(11,25,44,0.03)]">
          <div className="mb-2 flex items-center justify-between">
            <div className="space-y-1">
              <div className="h-1.5 w-12 rounded-full bg-[#cbd5e1]" />
              <div className="h-1.5 w-8 rounded-full bg-[#e2e8f0]" />
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f6f7] px-2 py-0.5 text-[8px] font-semibold text-[#02666d]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#149da3]" />
              Verified
            </span>
          </div>
          <svg viewBox="0 0 170 64" fill="none" className="h-[58px] w-full">
            <defs>
              <linearGradient id="heroPhoneArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#149da3" stopOpacity="0.24" />
                <stop offset="100%" stopColor="#149da3" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M4 54 C 24 44, 34 38, 52 46 C 72 54, 86 24, 108 26 C 128 28, 140 36, 166 12 L 166 64 L 4 64 Z"
              fill="url(#heroPhoneArea)"
            />
            <path
              d="M4 54 C 24 44, 34 38, 52 46 C 72 54, 86 24, 108 26 C 128 28, 140 36, 166 12"
              stroke="#0c7c84"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Mini App Rows */}
        <div className="space-y-2">
          <div className="rounded-xl border border-[#e5ebf1] bg-white p-2">
            <div className="mb-1.5 flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#e6f6f7] text-[#02666d]">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                </svg>
              </span>
              <div className="h-1.5 w-16 rounded-full bg-[#cbd5e1]" />
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-4 rounded-md bg-[#e6f6f7]" />
              <div className="h-4 rounded-md bg-[#f1f5f9]" />
              <div className="h-4 rounded-md bg-[#e6f6f7]" />
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl border border-[#e5ebf1] bg-white px-2.5 py-2">
            <div className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-md bg-[#f1f5f9]" />
              <div className="space-y-1">
                <div className="h-1.5 w-14 rounded-full bg-[#cbd5e1]" />
                <div className="h-1 w-10 rounded-full bg-[#e2e8f0]" />
              </div>
            </div>
            <span className="text-[10px] text-[#94a3b8]">&rsaquo;</span>
          </div>
        </div>

        {/* Bottom Tab Bar */}
        <div className="mt-2.5 flex items-center justify-around border-t border-[#e5ebf1] pt-2 text-[#94a3b8]">
          <span className="text-[#02666d]">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
            </svg>
          </span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v8M8 12h8" />
          </svg>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M4 10h16" />
          </svg>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
          </svg>
        </div>
        </div>
      </div>

      {/* Floating Glassmorphic Active Users Card */}
      <div className="absolute bottom-20 left-0 z-20 w-[144px] rounded-2xl border border-white/90 bg-white/88 p-3 shadow-[0_14px_34px_rgba(11,25,44,0.1)] backdrop-blur-md sm:-left-1">
        <div className="flex items-center justify-between text-[10px] font-medium text-[#5b6778]">
          <span>Active Users</span>
          <span className="text-[#94a3b8]">&rsaquo;</span>
        </div>
        <div className="mt-0.5 text-[20px] font-bold tracking-tight text-[#0b192c]">
          12.8k
        </div>
        <div className="mt-1.5 overflow-hidden rounded-lg">
          <svg viewBox="0 0 120 34" fill="none" className="h-7 w-full">
            <defs>
              <linearGradient id="activeUsersSpark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#149da3" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#149da3" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="activeUsersFade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="white" stopOpacity="0" />
                <stop offset="8%" stopColor="white" stopOpacity="1" />
                <stop offset="92%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <mask id="sparkMask">
                <rect x="0" y="0" width="120" height="34" fill="url(#activeUsersFade)" />
              </mask>
            </defs>
            <g mask="url(#sparkMask)">
              <path
                d="M4 28 C 20 23, 28 17, 42 21 C 58 25, 70 11, 86 15 C 98 18, 106 10, 116 5 L 116 34 L 4 34 Z"
                fill="url(#activeUsersSpark)"
              />
              <path
                d="M4 28 C 20 23, 28 17, 42 21 C 58 25, 70 11, 86 15 C 98 18, 106 10, 116 5"
                stroke="#0c7c84"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function EnterpriseDashboardMockup() {
  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-center justify-center sm:h-[430px]">
      {/* Soft Teal Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(20,157,163,0.16) 0%, rgba(20,157,163,0.04) 48%, rgba(20,157,163,0) 72%)",
        }}
      />

      {/* Sleek Translucent Glass macOS Dashboard Window */}
      <div className="relative z-10 w-full -rotate-[1.5deg] rounded-[22px] border border-white/90 bg-white/85 p-4 shadow-[0_24px_60px_rgba(11,25,44,0.1),0_0_0_1px_rgba(229,235,241,0.9)] backdrop-blur-md sm:p-5">
        {/* Window Traffic Lights */}
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
        </div>

        {/* Top Bar */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-[13px] font-bold tracking-tight text-[#0b192c]">
            Sales &amp; Inventory Overview
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#e5ebf1] bg-[#f8fafc] px-2.5 py-1 text-[10px] font-medium text-[#5b6778]">
            Last 30 Days
          </span>
        </div>

        {/* Main Metric + Chart Card */}
        <div className="mb-3 rounded-2xl border border-[#e5ebf1] bg-white p-3.5 shadow-[0_2px_10px_rgba(11,25,44,0.025)]">
          <div className="mb-1 flex items-center gap-2.5">
            <span className="text-[22px] font-bold tracking-tight text-[#0b192c]">
              $24,850
            </span>
            <span className="rounded-md bg-[#e6f6f7] px-2 py-0.5 text-[10px] font-semibold text-[#02666d]">
              +18.2%
            </span>
          </div>

          <svg viewBox="0 0 320 96" fill="none" className="h-[88px] w-full">
            <defs>
              <linearGradient id="enterpriseArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#149da3" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#149da3" stopOpacity="0" />
              </linearGradient>
            </defs>
            <line x1="0" y1="24" x2="320" y2="24" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="54" x2="320" y2="54" stroke="#f1f5f9" strokeWidth="1" />
            <line x1="0" y1="84" x2="320" y2="84" stroke="#f1f5f9" strokeWidth="1" />
            <path
              d="M6 82 C 36 60, 56 62, 86 70 C 122 80, 152 38, 192 38 C 232 38, 256 44, 312 12 L 312 96 L 6 96 Z"
              fill="url(#enterpriseArea)"
            />
            <path
              d="M6 82 C 36 60, 56 62, 86 70 C 122 80, 152 38, 192 38 C 232 38, 256 44, 312 12"
              stroke="#0c7c84"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="96" cy="72" r="4" fill="#149da3" stroke="#ffffff" strokeWidth="2" />
            <circle cx="192" cy="38" r="4" fill="#149da3" stroke="#ffffff" strokeWidth="2" />
            <circle cx="312" cy="12" r="4.5" fill="#02666d" stroke="#ffffff" strokeWidth="2" />
          </svg>
        </div>

        {/* Bottom 3 Mini Cards */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-3 rounded-xl border border-[#e5ebf1] bg-white p-2.5">
            <div className="text-[9.5px] font-medium text-[#5b6778]">
              Total Orders:
            </div>
            <div className="mt-1 text-[17px] font-bold tracking-tight text-[#0b192c]">
              1,482
            </div>
          </div>
          <div className="col-span-3 rounded-xl border border-[#e5ebf1] bg-white p-2.5">
            <div className="text-[9.5px] font-medium text-[#5b6778]">
              Stock Health:
            </div>
            <div className="mt-1 text-[17px] font-bold tracking-tight text-[#0b192c]">
              98%
            </div>
          </div>
          <div className="col-span-6 space-y-1.5 rounded-xl border border-[#e5ebf1] bg-white p-2.5">
            {[
              { name: "Product A · 450 units", w: "w-[82%]" },
              { name: "Product B · 210 units", w: "w-[62%]" },
              { name: "Product C · 85 units", w: "w-[44%]" },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 truncate text-[9px] font-medium text-[#334155]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#149da3]" />
                  {item.name}
                </span>
                <span className="h-1.5 w-12 shrink-0 overflow-hidden rounded-full bg-[#e6f6f7]">
                  <span className={`block h-full rounded-full bg-[#0c7c84] ${item.w}`} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CloudMonitorMockup() {
  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-center justify-center sm:h-[430px]">
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(20,157,163,0.16) 0%, rgba(20,157,163,0.04) 48%, rgba(20,157,163,0) 72%)",
        }}
      />

      <div className="relative z-10 w-full rotate-[1.2deg] rounded-[22px] border border-white/90 bg-white/85 p-4 shadow-[0_24px_60px_rgba(11,25,44,0.1),0_0_0_1px_rgba(229,235,241,0.9)] backdrop-blur-md sm:p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f6f7] px-2.5 py-0.5 text-[10px] font-semibold text-[#02666d]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#149da3]" />
            All Systems Operational
          </span>
        </div>

        <div className="mb-3 flex items-center justify-between">
          <span className="text-[13px] font-bold tracking-tight text-[#0b192c]">
            Infrastructure Health
          </span>
          <span className="text-[10.5px] font-medium text-[#5b6778]">
            Live Telemetry
          </span>
        </div>

        <div className="mb-3 rounded-2xl border border-[#e5ebf1] bg-white p-3.5">
          <div className="mb-2 flex items-baseline justify-between">
            <div>
              <span className="text-[22px] font-bold tracking-tight text-[#0b192c]">
                99.98%
              </span>
              <span className="ml-2 text-[11px] font-medium text-[#5b6778]">
                Uptime
              </span>
            </div>
            <span className="rounded-md bg-[#e6f6f7] px-2 py-0.5 text-[10px] font-semibold text-[#02666d]">
              0 Incidents
            </span>
          </div>

          {/* Live Uptime Bars */}
          <div className="mt-2 flex h-12 items-end gap-1">
            {[72, 85, 92, 88, 96, 94, 100, 95, 98, 92, 97, 100, 96, 99, 95, 98, 100, 97].map(
              (val, idx) => (
                <span
                  key={idx}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-[#02666d] to-[#149da3]"
                  style={{ height: `${val}%`, opacity: idx > 12 ? 1 : 0.72 }}
                />
              ),
            )}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {[
            { region: "Dar es Salaam", ms: "14 ms", status: "Primary" },
            { region: "Nairobi Edge", ms: "19 ms", status: "Synced" },
            { region: "Frankfurt EU", ms: "22 ms", status: "Backup" },
          ].map((node) => (
            <div
              key={node.region}
              className="rounded-xl border border-[#e5ebf1] bg-white p-2.5"
            >
              <div className="truncate text-[9.5px] font-medium text-[#5b6778]">
                {node.region}
              </div>
              <div className="mt-1 text-[15px] font-bold text-[#0b192c]">
                {node.ms}
              </div>
              <div className="mt-0.5 text-[9px] font-semibold text-[#0c7c84]">
                {node.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type PartnerItem = {
  name: string;
  image?: string;
  imageClassName?: string;
  icon?: React.ReactNode;
};

const PARTNER_LOGOS: PartnerItem[] = [
  {
    name: "AZAM Pay",
    icon: (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0057b8] shadow-xs">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.5L4.5 19.5H8.4L10 15.8H14L15.6 19.5H19.5L12 3.5ZM11.1 12.8L12 10.2L12.9 12.8H11.1Z"
            fill="#ffffff"
          />
          <circle cx="18.5" cy="6.5" r="2.2" fill="#38bdf8" />
        </svg>
      </span>
    ),
  },
  {
    name: "ZenoPay",
    icon: (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0b192c] shadow-xs">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M6 6.5H18L7.5 17.5H18"
            stroke="#38bdf8"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 6.5H13.5"
            stroke="#ffffff"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
    ),
  },
  {
    name: "Business Awards",
    image: "/images/brands/client-01.png",
    imageClassName: "h-9 w-9 object-contain",
  },
  {
    name: "TAPHE Awards",
    image: "/images/brands/client-02.png",
    imageClassName: "h-9 w-9 object-contain",
  },
  {
    name: "Mutual Generation International",
    image: "/images/brands/client-04.png",
    imageClassName: "h-9 w-9 object-contain",
  },
  {
    name: "WICOL Company",
    image: "/images/brands/client-06.png",
    imageClassName: "h-6 w-auto max-w-[78px] object-contain",
  },
  {
    name: "Delphine Company",
    image: "/images/brands/client-03.png",
    imageClassName: "h-9 w-11 scale-[1.55] object-contain",
  },
  {
    name: "Ziwani Academy",
    icon: (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0f2d52] shadow-xs">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 3.5L3.5 8L12 12.5L20.5 8L12 3.5Z"
            fill="#f59e0b"
          />
          <path
            d="M6.5 10.5V15.5C6.5 17.2 9 18.8 12 18.8C15 18.8 17.5 17.2 17.5 15.5V10.5"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 9.5V15"
            stroke="#fbbf24"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
    ),
  },
];

const Hero = ({ slides: _slides }: { slides?: HeroSlideInput[] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length,
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isPaused, nextSlide]);

  const current = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") nextSlide();
        if (e.key === "ArrowLeft") prevSlide();
      }}
      className="relative overflow-hidden bg-[#f5f7fa] pb-14 pt-10 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Main 3-Column Hero Grid */}
        <div
          key={current.id}
          className="nt-slide-enter grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6"
        >
          {/* Left Column: Editorial Copy & Social Proof */}
          <div className="lg:col-span-4">
            <span className="inline-flex items-center rounded-full bg-[#02666d] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.09em] text-white">
              {current.badge}
            </span>

            <h1 className="mt-5 text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-[#0b192c] sm:text-[46px] lg:text-[48px]">
              <span className="block">{current.titleLine1}</span>
              <span className="block">{current.titleLine2}</span>
            </h1>

            <p className="mt-4 max-w-[350px] text-[15px] leading-[1.65] text-[#5b6778]">
              {current.description}
            </p>

            <div className="mt-7">
              <a
                href="https://wa.me/255743331626?text=Hello%2C%20I%27d%20like%20to%20book%20a%20demo."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3.5 rounded-full bg-[#0b192c] py-1.5 pl-5 pr-1.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(11,25,44,0.16)] transition-all hover:bg-[#132944] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02666d] focus-visible:ring-offset-2"
              >
                <span>Book a Demo</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#149da3] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </a>
            </div>

            {/* Social Proof Row */}
            <div className="mt-12 flex items-center gap-3 lg:mt-16">
              <div className="flex -space-x-2">
                {AVATARS.map((src, i) => (
                  <div
                    key={src}
                    className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-[#f5f7fa] bg-white shadow-xs"
                  >
                    <Image
                      src={src}
                      alt={`Enterprise client ${i + 1}`}
                      fill
                      sizes="32px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-0.5 text-[#0c7c84]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <svg key={idx} width="12" height="12" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 1.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8L10 1.5z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-0.5 text-[11.5px] font-medium text-[#5b6778]">
                  4.9 rating &middot; Trusted by growing enterprises
                </p>
              </div>
            </div>
          </div>

          {/* Center Column: Interactive Product Showcase */}
          <div className="lg:col-span-5">
            {activeIndex === 0 && <MobileAppMockup />}
            {activeIndex === 1 && <EnterpriseDashboardMockup />}
            {activeIndex === 2 && <CloudMonitorMockup />}
          </div>

          {/* Right Column: Feature Floating Cards + KPI + Tagline */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start lg:col-span-3 lg:flex lg:flex-col lg:justify-between lg:gap-8 lg:pl-4">
            {/* Floating Feature Pill + Checklist */}
            <div>
              <div className="flex items-center gap-3 rounded-2xl border border-[#e5ebf1] bg-white px-4 py-3 shadow-[0_12px_30px_rgba(11,25,44,0.06)]">
                <BrandNBadge />
                <span className="text-[13.5px] font-semibold text-[#0b192c]">
                  {current.rightCardTitle}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 pl-2">
                {current.checklist.map((item) => (
                  <li
                    key={item.label}
                    className={`flex items-center gap-2.5 text-[12.5px] font-medium ${
                      item.muted ? "text-[#94a3b8]" : "text-[#475569]"
                    }`}
                  >
                    <CheckIcon muted={item.muted} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* KPI Card + Bold Tagline */}
            <div>
              <div className="rounded-2xl border border-[#e5ebf1] bg-white p-4 shadow-[0_10px_28px_rgba(11,25,44,0.04)]">
                {current.kpiInline ? (
                  <>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[12px] font-medium text-[#5b6778]">
                        {current.kpiLabel}
                      </span>
                      <span className="text-[22px] font-bold tracking-tight text-[#02666d]">
                        {current.kpiValue}
                      </span>
                    </div>
                    {current.kpiSubtext && (
                      <p className="mt-1.5 text-right text-[11px] font-semibold text-[#0b192c]">
                        <span className="text-[#0c7c84]">
                          {current.kpiSubtext.split(" ")[0]}
                        </span>{" "}
                        {current.kpiSubtext.split(" ").slice(1).join(" ")}
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <div className="text-[12px] font-medium text-[#5b6778]">
                      {current.kpiLabel}
                    </div>
                    <div className="mt-1.5 text-[24px] font-bold tracking-tight text-[#02666d]">
                      {current.kpiValue}
                    </div>
                  </>
                )}
              </div>

              <p className="mt-5 text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0b192c] sm:text-[32px]">
                <span className="block">{current.taglineLine1}</span>
                {current.taglineLine2 && (
                  <span className="block">{current.taglineLine2}</span>
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div
          className="mt-8 flex items-center justify-center gap-2"
          role="tablist"
          aria-label="Hero slides"
        >
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${slide.titleLine1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02666d] ${
                  active
                    ? "w-7 bg-[#149da3]"
                    : "w-2 bg-[#cbd5e1] hover:bg-[#94a3b8]"
                }`}
              />
            );
          })}
        </div>

        {/* Trusted Platforms & Partners Strip */}
        <div id="clients" className="mt-12 scroll-mt-24 pt-2">
          <p className="text-center text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#5b6778]">
            TRUSTED PLATFORMS &amp; PARTNERS
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 xs:grid-cols-2 md:grid-cols-4">
            {PARTNER_LOGOS.map((partner) => (
              <div
                key={partner.name}
                className="flex min-h-[58px] items-center justify-center gap-2.5 rounded-xl border border-[#e5ebf1] bg-white px-4 py-2.5 shadow-[0_2px_8px_rgba(11,25,44,0.02)] transition-all hover:border-[#d3dde8] hover:shadow-[0_6px_16px_rgba(11,25,44,0.05)]"
              >
                {partner.image ? (
                  <span className="flex h-9 shrink-0 items-center justify-center overflow-hidden">
                    <Image
                      src={partner.image}
                      alt={`${partner.name} logo`}
                      width={48}
                      height={48}
                      className={partner.imageClassName ?? "h-9 w-9 object-contain"}
                    />
                  </span>
                ) : (
                  partner.icon
                )}
                <span className="text-[12.5px] font-semibold leading-tight tracking-tight text-[#1e293b]">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
