"use client";

import React, { useState } from "react";
import { Briefcase, CheckCircle2, MapPin, Send, Upload } from "lucide-react";
import { CAREERS_DATA } from "@/data/careers";

export function CareersClient() {
  const [selectedRole, setSelectedRole] = useState(CAREERS_DATA.openPositions[0].title);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    experience: "",
    portfolioUrl: "",
    resumeName: "",
    coverNote: "",
    hpField: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.hpField) return;
    if (!form.fullName.trim() || !form.email.trim()) {
      setError("Please enter your full name and email address.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="space-y-16">
      {/* Open Positions */}
      <div className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
            Engineering Opportunities
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            Open Positions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CAREERS_DATA.openPositions.map((role) => (
            <div
              key={role.id}
              className="p-6 sm:p-7 rounded-2xl border border-white/12 bg-[#0a0a0a] flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-white text-black text-[11px] font-mono font-semibold">
                    {role.department}
                  </span>
                  <span className="text-xs font-mono text-neutral-400">{role.type}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{role.title}</h3>
                <div className="inline-flex items-center gap-1.5 text-xs text-neutral-300">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{role.location}</span>
                </div>
                <p className="text-sm text-neutral-300 leading-relaxed">{role.summary}</p>
                <ul className="space-y-1.5 pt-1">
                  {role.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2 text-xs text-neutral-400"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-neutral-300 shrink-0 mt-0.5" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#apply-form"
                onClick={() => setSelectedRole(role.title)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-semibold text-white transition-colors"
              >
                <Briefcase className="w-3.5 h-3.5 text-white" />
                <span>Apply for This Role</span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Application & Resume Submission Form */}
      <div
        id="apply-form"
        className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0a0a0a] to-black p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-white">
              Candidate Application
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {CAREERS_DATA.joinHeading}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Submit your application and resume directly below, or share your details
              with{" "}
              <a
                href={`mailto:${CAREERS_DATA.joinEmail}`}
                className="text-neutral-300 underline hover:text-white"
              >
                {CAREERS_DATA.joinEmail}
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-white/10 border border-white/30 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-white" />
                <h3 className="text-xl font-bold text-white">
                  Application Prepared &amp; Recorded!
                </h3>
                <p className="text-sm text-neutral-300">
                  Thank you, {form.fullName}. Your application for{" "}
                  <strong className="text-white">{selectedRole}</strong> has been logged.
                  You may also send your CV directly to{" "}
                  <a
                    href={`mailto:${CAREERS_DATA.joinEmail}?subject=${encodeURIComponent(
                      `Application: ${selectedRole} - ${form.fullName}`
                    )}`}
                    className="text-neutral-300 underline"
                  >
                    {CAREERS_DATA.joinEmail}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-white/10 text-xs font-semibold text-white"
                >
                  Submit Another Application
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

                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                    Target Position
                  </label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  >
                    {CAREERS_DATA.openPositions.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.location})
                      </option>
                    ))}
                    <option value="General Engineering / Open Application">
                      General Engineering / Open Application
                    </option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                  <input
                    type="text"
                    placeholder="Years of Experience / Current City"
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-neutral-400 mb-1.5">
                    Attach Resume / CV (PDF or DOCX)
                  </label>
                  <label className="flex items-center justify-between px-4 py-3 rounded-lg bg-black border border-dashed border-white/25 hover:border-white cursor-pointer text-sm text-neutral-300">
                    <span className="inline-flex items-center gap-2">
                      <Upload className="w-4 h-4 text-neutral-300" />
                      {form.resumeName || "Choose resume file..."}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) =>
                        setForm({
                          ...form,
                          resumeName: e.target.files?.[0]?.name ?? "",
                        })
                      }
                      className="sr-only"
                    />
                  </label>
                </div>

                <textarea
                  rows={4}
                  placeholder="Brief summary of PLC, SCADA, robotics, validation, or software projects..."
                  value={form.coverNote}
                  onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                />

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg laistung-gradient text-sm font-semibold text-white shadow-lg"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Application</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
