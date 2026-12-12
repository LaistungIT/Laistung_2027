"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, Cpu, GraduationCap, Info, Send } from "lucide-react";
import { EXPERIENCE_CENTER } from "@/data/experienceCenter";
import { LightboxGallery } from "@/components/ui/LightboxGallery";

export function ExperienceCenterClient() {
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [formState, setFormState] = useState({
    name: "",
    organization: "",
    role: "Student / Faculty",
    email: "",
    phone: "",
    interest: "Facility Visit & Robotics Demo",
    message: "",
    companyWebsiteHp: "", // honeypot
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const activeZone = EXPERIENCE_CENTER.labZones[activeZoneIdx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.companyWebsiteHp) return; // spam trap
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setError("Please fill in your name, email address, and enquiry message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <div className="space-y-20">
      {/* Interactive Facility & Technology Demonstrations (Sections 4, 5, 6, 7, 8) */}
      <section className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 sm:p-10 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Infrastructure &amp; Demonstration Zones
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
              Interactive Facility Navigator
            </h2>
          </div>
          <span className="text-xs font-mono text-neutral-400">
            Select any zone to inspect equipment &amp; learning outcomes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {EXPERIENCE_CENTER.labZones.map((zone, idx) => {
            const active = idx === activeZoneIdx;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => setActiveZoneIdx(idx)}
                className={`p-4 rounded-xl border text-left transition-all ${
                  active
                    ? "laistung-gradient border-transparent text-white shadow-lg"
                    : "bg-black border-white/10 text-neutral-300 hover:border-white/30"
                }`}
              >
                <div className="text-[10px] font-mono uppercase opacity-80">
                  {zone.code}
                </div>
                <div className="text-sm font-bold mt-1">{zone.title}</div>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 rounded-2xl bg-black border border-white/10">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-white">
              <Cpu className="w-4 h-4" />
              <span>{activeZone.subtitle}</span>
            </div>
            <h3 className="text-2xl font-bold text-white">{activeZone.title}</h3>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              {activeZone.description}
            </p>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-neutral-300">
              Equipment &amp; Platforms
            </div>
            <ul className="space-y-2">
              {activeZone.equipmentHighlights.map((eq) => (
                <li key={eq} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{eq}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-white">
              Practical Exposure Outcomes
            </div>
            <ul className="space-y-2">
              {activeZone.learningOutcomes.map((lo) => (
                <li key={lo} className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300">
                  <GraduationCap className="w-4 h-4 text-white shrink-0 mt-0.5" />
                  <span>{lo}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Photo & Visual Gallery (Section 13) */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Visual Documentation
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
              Experience Center Visuals &amp; Gallery
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/25 text-xs text-neutral-200">
            <Info className="w-4 h-4 shrink-0" />
            <span>Conceptual renders clearly distinguished from official facility photos</span>
          </div>
        </div>

        <LightboxGallery images={EXPERIENCE_CENTER.gallery} columns={2} />
      </section>

      {/* Upcoming Events (Section 14) */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-white">
            Workshops, Seminars &amp; Industry Summits
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            Upcoming Events &amp; Programs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EXPERIENCE_CENTER.upcomingEvents.map((evt) => (
            <div
              key={evt.id}
              className="p-6 rounded-2xl border border-white/12 bg-[#0a0a0a] flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded bg-white text-black text-[11px] font-mono font-semibold">
                    {evt.category}
                  </span>
                  <span className="text-[11px] font-mono text-neutral-400">
                    {evt.status}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white">{evt.title}</h3>
                <p className="text-sm text-neutral-300 leading-relaxed">{evt.summary}</p>
              </div>
              <div className="pt-3 border-t border-white/10 space-y-1 text-xs text-neutral-400">
                <div className="flex items-center gap-2 text-neutral-300">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{evt.schedule}</span>
                </div>
                <div>Audience: {evt.audience}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact & Enquiry Form (Section 15) */}
      <section
        id="enquiry"
        className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0a0a0a] to-black p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Experience Center Enquiry
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Schedule a Lab Tour, Workshop, or Academic Collaboration
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Connect with the Laistung × National University Experience Center coordination
              team for student cohorts, industry technical demonstrations, or joint applied
              engineering initiatives.
            </p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 space-y-1">
              <div>Direct Contact: info@laistung.com</div>
              <div>Training &amp; Academic Desk: +91-8884977127</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-white/10 border border-white/30 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-white" />
                <h3 className="text-xl font-bold text-white">
                  Experience Center Enquiry Submitted!
                </h3>
                <p className="text-sm text-neutral-300">
                  Thank you, {formState.name}. Our Laistung × National University coordination
                  team will review your request and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 px-4 py-2 rounded-lg bg-white/10 text-xs font-semibold text-white hover:bg-white/20"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <input
                  type="text"
                  name="companyWebsiteHp"
                  value={formState.companyWebsiteHp}
                  onChange={(e) =>
                    setFormState({ ...formState, companyWebsiteHp: e.target.value })
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />
                {error && (
                  <div className="p-3 rounded-lg bg-white/10 border border-white text-xs text-white">
                    {error}
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                  <input
                    type="text"
                    placeholder="University / Organization"
                    value={formState.organization}
                    onChange={(e) =>
                      setFormState({ ...formState, organization: e.target.value })
                    }
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address *"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <select
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value })}
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  >
                    <option value="Student / Faculty">Student / Faculty</option>
                    <option value="Industry Partner">Industry Partner</option>
                    <option value="Academic Leadership">Academic Leadership</option>
                    <option value="Training Participant">Training Participant</option>
                  </select>
                  <select
                    value={formState.interest}
                    onChange={(e) =>
                      setFormState({ ...formState, interest: e.target.value })
                    }
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  >
                    <option value="Facility Visit & Robotics Demo">
                      Facility Visit &amp; Robotics Demo
                    </option>
                    <option value="PLC & SCADA Workshop">PLC &amp; SCADA Workshop</option>
                    <option value="Industry-Academia Collaboration">
                      Industry-Academia Collaboration
                    </option>
                    <option value="Student Capstone / Training">
                      Student Capstone / Training
                    </option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about your cohort size, preferred dates, or technical focus *"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg laistung-gradient text-sm font-semibold text-white shadow-lg hover:brightness-110 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Experience Center Enquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
