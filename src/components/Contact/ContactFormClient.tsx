"use client";

import { useState } from "react";

const PLAN_OPTIONS = [
  { value: "web", label: "Web Platforms (TSh 450k+)" },
  { value: "apps", label: "Mobile & Business Apps (TSh 1M+)" },
  { value: "enterprise", label: "Enterprise / Custom System" },
  { value: "consulting", label: "Maintenance, Cloud & Consulting" },
];

export default function ContactFormClient({
  initialPlan = "web",
}: {
  initialPlan?: string;
}) {
  const validInitial = PLAN_OPTIONS.some((p) => p.value === initialPlan)
    ? initialPlan
    : "web";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState(validInitial);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedPlanLabel =
    PLAN_OPTIONS.find((p) => p.value === plan)?.label ?? "Project Inquiry";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hello Native Technology, my name is ${name || "a client"} (${email || "no email"}). I am interested in ${selectedPlanLabel}. ${message}`,
  );

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#e5ebf1] bg-white p-7 shadow-[0_8px_30px_rgba(11,25,44,0.035)] sm:p-9">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#e6f6f7] text-[#02666d]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </span>
        <h2 className="mt-4 text-[24px] font-bold tracking-[-0.02em] text-[#0b192c]">
          Inquiry Ready to Send
        </h2>
        <p className="mt-2 text-[14.5px] leading-[1.65] text-[#5b6778]">
          Thank you, <span className="font-semibold text-[#0b192c]">{name}</span>.
          Continue directly with our engineering team on WhatsApp or Email for
          the fastest response.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/255743331626?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-[#0b192c] px-6 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#132944]"
          >
            <span>Continue on WhatsApp</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href={`mailto:nativetechnology53@gmail.com?subject=${encodeURIComponent(
              `${selectedPlanLabel} — ${name}`,
            )}&body=${encodeURIComponent(message)}`}
            className="inline-flex items-center justify-center rounded-full border border-[#d3dde8] bg-white px-6 py-3 text-[13.5px] font-semibold text-[#0b192c] transition-colors hover:border-[#0b192c]"
          >
            Send via Email
          </a>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="px-3 py-2 text-[13px] font-medium text-[#5b6778] hover:text-[#02666d]"
          >
            Edit message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#e5ebf1] bg-white p-7 shadow-[0_8px_30px_rgba(11,25,44,0.035)] sm:p-9"
    >
      <h2 className="text-[22px] font-bold tracking-[-0.02em] text-[#0b192c]">
        Tell us about your project
      </h2>
      <p className="mt-1.5 text-[14px] text-[#5b6778]">
        Share your scope and timeline — our engineers will respond with clear
        next steps.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-[13px] font-semibold text-[#0b192c]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Onesmo Alexander"
            className="w-full rounded-xl border border-[#dce4ec] bg-[#f8fafc] px-4 py-3 text-[14px] text-[#0b192c] outline-none transition-colors placeholder:text-[#94a3b8] focus:border-[#02666d] focus:bg-white"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-[13px] font-semibold text-[#0b192c]"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.co.tz"
            className="w-full rounded-xl border border-[#dce4ec] bg-[#f8fafc] px-4 py-3 text-[14px] text-[#0b192c] outline-none transition-colors placeholder:text-[#94a3b8] focus:border-[#02666d] focus:bg-white"
          />
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-plan"
          className="mb-2 block text-[13px] font-semibold text-[#0b192c]"
        >
          Service or Plan
        </label>
        <select
          id="contact-plan"
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
          className="w-full rounded-xl border border-[#dce4ec] bg-[#f8fafc] px-4 py-3 text-[14px] text-[#0b192c] outline-none transition-colors focus:border-[#02666d] focus:bg-white"
        >
          {PLAN_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-2 block text-[13px] font-semibold text-[#0b192c]"
        >
          Project Details
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you want to build, your target launch window, and any key integrations..."
          className="w-full resize-none rounded-xl border border-[#dce4ec] bg-[#f8fafc] px-4 py-3 text-[14px] text-[#0b192c] outline-none transition-colors placeholder:text-[#94a3b8] focus:border-[#02666d] focus:bg-white"
        />
      </div>

      <div className="mt-6">
        <button
          type="submit"
          className="group inline-flex items-center gap-3.5 rounded-full bg-[#0b192c] py-1.5 pl-6 pr-1.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(11,25,44,0.16)] transition-all hover:bg-[#132944]"
        >
          <span>Send Inquiry</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#149da3] text-white transition-transform duration-200 group-hover:translate-x-0.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </button>
      </div>
    </form>
  );
}
