"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Send,
  Copy,
  Check,
  HelpCircle,
} from "lucide-react";
import { DIVISIONS, FAQS, SITE_INFO } from "@/lib/data";
import { WoodenIcon } from "@/components/ui/WoodenIcon";
import { cn } from "@/lib/utils";

export function FaqAndContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [officeId, setOfficeId] = useState(SITE_INFO.offices[0].id);

  // Quote inquiry form state
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [selectedDivs, setSelectedDivs] = useState<string[]>(["Premium & Exotic Marble"]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeOffice =
    SITE_INFO.offices.find((o) => o.id === officeId) ?? SITE_INFO.offices[0];

  const toggleDivision = (label: string) => {
    setSelectedDivs((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const buildBriefText = () => {
    return [
      `Project Inquiry — Amuse Group`,
      `Name: ${name}`,
      company ? `Company / Firm: ${company}` : null,
      `Phone: ${phone}`,
      `Email: ${email}`,
      city ? `Project Location: ${city}` : null,
      `Categories: ${selectedDivs.join(", ") || "General Sourcing"}`,
      `Requirements:\n${message}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Enter your name so our sourcing desk knows who to address.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address for your quotation response.");
      return;
    }
    if (!phone.trim()) {
      setError("Enter a phone number so our team can coordinate sample visits.");
      return;
    }
    setError(null);
    setSubmitted(true);

    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedDivs[0] ?? "Architectural Sourcing"} — ${company || name}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="surface-fluted relative border-t border-[#d4a14b]/25 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ============================================================
            FAQ ACCORDION
           ============================================================ */}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="amber-heading lg:col-span-4">
            <div className="flex items-center gap-3">
              <WoodenIcon icon={HelpCircle} size="md" variant="brass" shape="circle" />
              <p className="text-sm font-medium text-[#f2c97d]">Common questions</p>
            </div>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#f4e6ce]">
              Before you specify
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#dfd0b8]">
              Clear answers for architects, procurement heads, developers, and private homeowners planning with Amuse Group.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="surface-walnut wood-panel overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-xl font-semibold leading-snug text-[#f4e6ce] sm:text-2xl">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "wood-icon-medallion h-9 w-9 shrink-0 rounded-full text-[#e8be72] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    >
                      <ChevronDown size={17} />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        className="border-t border-[#d4a14b]/18 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#dfd0b8] sm:px-6"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <div className="brass-groove my-16 sm:my-20" aria-hidden="true" />

        {/* ============================================================
            CTA, PROJECT INQUIRY FORM & DUAL GOOGLE MAPS LOCATIONS
           ============================================================ */}
        <div className="amber-heading max-w-3xl">
          <p className="text-sm font-medium text-[#f2c97d]">Begin your sourcing journey</p>
          <h2 className="mt-2 font-display text-[clamp(2.3rem,4.8vw,4rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-[#f4e6ce]">
            Let&apos;s build something timeless together
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#dfd0b8]">
            Share your project brief to request stone &amp; timber samples, Cut-to-Size estimates, or a private visit to our Faridabad headquarters or Gurugram office.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Project Inquiry Form */}
          <div className="surface-walnut wood-panel-extruded brass-corner-pins rounded-3xl p-6 sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold text-[#f4e6ce] sm:text-3xl">
              Request samples or a quote
            </h3>
            <p className="mt-1 text-xs text-[#b9a486]">
              Submitting prepares a pre-filled email directly to {SITE_INFO.email} with your full brief.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-name" className="mb-1.5 block text-xs font-medium text-[#dfd0b8]">
                    Full name *
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    className="wood-well w-full rounded-xl px-4 py-3 text-sm text-[#f4e6ce] placeholder:text-[#8c775c] focus:border-[#e8be72] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="q-company" className="mb-1.5 block text-xs font-medium text-[#dfd0b8]">
                    Company / Architecture firm
                  </label>
                  <input
                    id="q-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Studio Mehta"
                    className="wood-well w-full rounded-xl px-4 py-3 text-sm text-[#f4e6ce] placeholder:text-[#8c775c] focus:border-[#e8be72] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-phone" className="mb-1.5 block text-xs font-medium text-[#dfd0b8]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="wood-well w-full rounded-xl px-4 py-3 text-sm text-[#f4e6ce] placeholder:text-[#8c775c] focus:border-[#e8be72] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="q-email" className="mb-1.5 block text-xs font-medium text-[#dfd0b8]">
                    Work email *
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="wood-well w-full rounded-xl px-4 py-3 text-sm text-[#f4e6ce] placeholder:text-[#8c775c] focus:border-[#e8be72] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="q-city" className="mb-1.5 block text-xs font-medium text-[#dfd0b8]">
                  Project city &amp; scale
                </label>
                <input
                  id="q-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Gurugram — 240 residential apartments / Private villa"
                  className="wood-well w-full rounded-xl px-4 py-3 text-sm text-[#f4e6ce] placeholder:text-[#8c775c] focus:border-[#e8be72] focus:outline-none"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-medium text-[#dfd0b8]">
                  Divisions of interest
                </span>
                <div className="flex flex-wrap gap-2">
                  {DIVISIONS.map((d) => {
                    const active = selectedDivs.includes(d.shortTitle);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => toggleDivision(d.shortTitle)}
                        data-active={active ? "true" : "false"}
                        className="wood-tab-3d rounded-lg px-3 py-1.5 text-xs font-medium"
                      >
                        {d.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="q-msg" className="mb-1.5 block text-xs font-medium text-[#dfd0b8]">
                  Project brief &amp; timeline
                </label>
                <textarea
                  id="q-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about estimated quantities, finishes, Cut-to-Size needs, or target delivery dates…"
                  className="wood-well w-full resize-y rounded-xl px-4 py-3 text-sm text-[#f4e6ce] placeholder:text-[#8c775c] focus:border-[#e8be72] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-[#e07a5f]/50 bg-[#3a160d]/80 px-4 py-2.5 text-xs text-[#ffd7c9]"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="wood-well flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d4a14b]/50 px-4 py-3 text-xs text-[#f4e6ce]"
                >
                  <span>
                    Email draft opened for <strong className="text-[#e8be72]">{SITE_INFO.email}</strong>. Need to paste into webmail or WhatsApp instead?
                  </span>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="wood-btn-secondary rounded-lg px-3 py-1.5 text-xs"
                  >
                    {copied ? <Check size={13} className="text-[#e8be72]" /> : <Copy size={13} />}
                    <span>{copied ? "Copied brief" : "Copy brief"}</span>
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button type="submit" className="wood-btn-primary rounded-xl px-6 py-3.5 text-sm">
                  <Send size={15} />
                  <span>Open email draft &amp; send</span>
                </button>
                <button
                  type="button"
                  onClick={copyBrief}
                  className="wood-btn-secondary rounded-xl px-4 py-3.5 text-sm"
                >
                  {copied ? <Check size={15} className="text-[#e8be72]" /> : <Copy size={15} />}
                  <span>{copied ? "Copied" : "Copy brief"}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right: Direct Contacts + Dual Interactive Google Maps */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {/* Direct phone & email carved teak card */}
            <div className="surface-teak wood-panel-extruded grid gap-4 rounded-3xl p-6 sm:grid-cols-2">
              <div className="flex items-start gap-3.5">
                <WoodenIcon icon={Phone} size="md" shape="circle" />
                <div>
                  <p className="text-xs font-semibold text-[#e8be72]">Speak with our desk</p>
                  <div className="mt-1.5 flex flex-col gap-1 text-sm font-medium text-[#f4e6ce]">
                    {SITE_INFO.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="transition-colors hover:text-[#e8be72]"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <WoodenIcon icon={Mail} size="md" shape="circle" />
                <div>
                  <p className="text-xs font-semibold text-[#e8be72]">Email &amp; hours</p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="mt-1.5 block text-sm font-medium text-[#f4e6ce] transition-colors hover:text-[#e8be72]"
                  >
                    {SITE_INFO.email}
                  </a>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#dfd0b8]">
                    <Clock size={13} className="text-[#d4a14b]" />
                    <span>{activeOffice.hours}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive 3D Wooden Office Switcher + Live Google Maps Embed */}
            <div className="surface-walnut wood-panel-extruded flex flex-1 flex-col overflow-hidden rounded-3xl p-5 sm:p-6">
              <div
                role="tablist"
                aria-label="Select Amuse Group office location"
                className="grid grid-cols-2 gap-2.5"
              >
                {SITE_INFO.offices.map((off) => {
                  const isSel = off.id === activeOffice.id;
                  return (
                    <button
                      key={off.id}
                      type="button"
                      role="tab"
                      aria-selected={isSel}
                      data-active={isSel ? "true" : "false"}
                      onClick={() => setOfficeId(off.id)}
                      className="wood-tab-3d flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold sm:text-sm"
                    >
                      <MapPin size={15} aria-hidden="true" />
                      <span>{off.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-xl font-semibold text-[#f4e6ce]">
                    {activeOffice.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#dfd0b8] sm:text-sm">
                    {activeOffice.address}
                  </p>
                </div>
                <a
                  href={activeOffice.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wood-btn-secondary shrink-0 rounded-xl px-3.5 py-2 text-xs"
                >
                  <span>Directions</span>
                  <ExternalLink size={13} />
                </a>
              </div>

              {/* Embedded Google Map framed in recessed brass well (no CSS filter on cross-origin iframe to avoid Chromium OOPIF compositor offset) */}
              <div className="wood-well relative mt-4 h-[310px] w-full overflow-hidden rounded-2xl p-1">
                <iframe
                  title={`Google Maps location for ${activeOffice.label}`}
                  src={activeOffice.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-full w-full rounded-xl border-0 bg-[#e8e0d2]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
