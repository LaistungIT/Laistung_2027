"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { OFFICE_LOCATIONS, SITE_META, SOCIAL_LINKS } from "@/data/site";

const ENQUIRY_TYPES = [
  "General Company Enquiry",
  "Service Enquiry (Automation / Design / Validation)",
  "Project Enquiry",
  "Laistung Experience Center (National University)",
] as const;

export function ContactClient({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [enquiryType, setEnquiryType] = useState<(typeof ENQUIRY_TYPES)[number]>(
    ENQUIRY_TYPES[0]
  );
  const [selectedOffice, setSelectedOffice] = useState(OFFICE_LOCATIONS[3]); // India HQ default
  const [form, setForm] = useState({
    name: "",
    organization: "",
    contactNo: "",
    email: "",
    subject: defaultSubject,
    message: "",
    hpField: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.hpField) return;
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please provide your name, valid email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="space-y-16">
      {/* Main Form + Quick Stats/Contacts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <div className="lg:col-span-7 p-6 sm:p-9 rounded-2xl border border-white/15 bg-[#0a0a0a] space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Get in Touch
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              Send a Message
            </h2>
            <p className="mt-2 text-sm text-neutral-300">
              Drop us a message to discuss your needs, request information, or explore
              partnership opportunities. We&apos;re eager to assist you and will reply swiftly.
            </p>
          </div>

          {/* Enquiry Type Tabs */}
          <div className="flex flex-wrap gap-2">
            {ENQUIRY_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setEnquiryType(type)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  enquiryType === type
                    ? "laistung-gradient text-white"
                    : "bg-white/5 text-neutral-300 border border-white/10 hover:bg-white/10"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-white/10 border border-white/30 space-y-3">
              <CheckCircle2 className="w-8 h-8 text-white" />
              <h3 className="text-xl font-bold text-white">
                Enquiry Successfully Submitted!
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed">
                Thank you for your enquiry! Our team will review your information and get
                back to you shortly. We appreciate your interest and look forward to
                assisting you.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-lg bg-white/10 text-xs font-semibold text-white hover:bg-white/20"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <input
                type="text"
                value={form.hpField}
                onChange={(e) => setForm({ ...form, hpField: e.target.value })}
                className="hidden"
                tabIndex={-1}
                aria-hidden="true"
              />
              {error && (
                <div className="p-3 rounded-lg bg-white/10 border border-white text-xs text-white">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Organization</label>
                  <input
                    type="text"
                    placeholder="Company or Institution"
                    value={form.organization}
                    onChange={(e) =>
                      setForm({ ...form, organization: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Contact No</label>
                  <input
                    type="tel"
                    placeholder="+91 ..."
                    value={form.contactNo}
                    onChange={(e) => setForm({ ...form, contactNo: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-neutral-400 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Subject</label>
                <input
                  type="text"
                  placeholder={enquiryType}
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-xs text-neutral-400 mb-1">Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share your engineering requirements, location, or project scope..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg laistung-gradient text-sm font-semibold text-white shadow-lg hover:brightness-110 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit</span>
              </button>
            </form>
          )}
        </div>

        {/* Direct Contact + Highlights */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl border border-white/15 bg-[#0a0a0a] space-y-5">
            <h3 className="text-xl font-bold text-white">Direct Contact Channels</h3>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${SITE_META.primaryPhone.replace(/[^+\d]/g, "")}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-black border border-white/10 hover:border-white transition-colors"
              >
                <Phone className="w-4 h-4 text-neutral-300" />
                <div>
                  <div className="text-xs text-neutral-400">Primary Phone</div>
                  <div className="font-semibold text-white">{SITE_META.primaryPhone}</div>
                </div>
              </a>
              <a
                href={`mailto:${SITE_META.emails.info}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-black border border-white/15 hover:border-white transition-colors"
              >
                <Mail className="w-4 h-4 text-white" />
                <div>
                  <div className="text-xs text-neutral-400">General Enquiries</div>
                  <div className="font-semibold text-white">{SITE_META.emails.info}</div>
                </div>
              </a>
              <a
                href={`mailto:${SITE_META.emails.sales}`}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-black border border-white/15 hover:border-white transition-colors"
              >
                <Mail className="w-4 h-4 text-neutral-300" />
                <div>
                  <div className="text-xs text-neutral-400">Sales &amp; Proposals</div>
                  <div className="font-semibold text-white">{SITE_META.emails.sales}</div>
                </div>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <div className="text-lg font-bold text-white">4 Offices</div>
                <div className="text-[11px] text-neutral-400">Global Hubs</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <div className="text-lg font-bold text-white">100+</div>
                <div className="text-[11px] text-neutral-400">Projects</div>
              </div>
              <div className="p-3 rounded-xl bg-white/5 text-center">
                <div className="text-lg font-bold text-white">15+ Yrs</div>
                <div className="text-[11px] text-neutral-400">Experience</div>
              </div>
            </div>

            <div className="pt-2">
              <div className="text-xs font-mono uppercase text-neutral-400 mb-2">
                Social Channels
              </div>
              <div className="flex flex-wrap gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    title={s.status}
                    className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs text-neutral-300 hover:text-white"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Global Locations + Interactive Google Maps Switcher */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
            Location
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            Our Global Offices
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {OFFICE_LOCATIONS.map((office) => {
            const active = selectedOffice.id === office.id;
            return (
              <div
                key={office.id}
                onClick={() => setSelectedOffice(office)}
                className={`cursor-pointer p-6 rounded-2xl border transition-all flex flex-col justify-between gap-4 ${
                  active
                    ? "bg-[#141414] border-white shadow-xl"
                    : "bg-[#0a0a0a] border-white/10 hover:border-white/25"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-neutral-300">
                      {office.country}
                    </span>
                    <MapPin className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-base font-bold text-white">{office.entity}</h3>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {office.address}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <a
                    href={`tel:${office.phone.replace(/[^+\d]/g, "")}`}
                    onClick={(e) => e.stopPropagation()}
                    className="font-semibold text-white hover:text-neutral-300"
                  >
                    {office.phone}
                  </a>
                  <a
                    href={office.mapQuery}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-neutral-300 hover:text-white"
                  >
                    <span>Map</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Embedded Interactive Google Map for Selected Office */}
        <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a]">
          <div className="px-5 py-3 bg-black border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-white">
              Map Focus: {selectedOffice.entity} — {selectedOffice.city}
            </span>
            <a
              href={selectedOffice.mapQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-300 hover:text-white inline-flex items-center gap-1"
            >
              Open in Google Maps <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="w-full h-[340px] bg-black">
            <iframe
              title={`Map of ${selectedOffice.entity}`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                selectedOffice.address
              )}&t=&z=13&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-full border-0 opacity-95"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
