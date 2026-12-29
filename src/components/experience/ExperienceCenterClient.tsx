"use client";

import React, { useState } from "react";
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  Download,
  GraduationCap,
  Info,
  Layers,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { EXPERIENCE_CENTER } from "@/data/experienceCenter";
import { LightboxGallery } from "@/components/ui/LightboxGallery";

type FeeTier = "standard" | "nuStudentAlumni" | "corporate";

export function ExperienceCenterClient() {
  const [activeProgramIdx, setActiveProgramIdx] = useState(2); // Default showcase Advanced or switch smoothly
  const [feeTier, setFeeTier] = useState<FeeTier>("standard");
  const [activeZoneIdx, setActiveZoneIdx] = useState(0);
  const [formState, setFormState] = useState({
    name: "",
    organization: "",
    role: "Student / Alumni (National University)",
    email: "",
    phone: "",
    interest: "Basic Industry 4.0 Training (2 Weeks)",
    message: "",
    companyWebsiteHp: "", // honeypot
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const activeProgram = EXPERIENCE_CENTER.nuTrainingPrograms[activeProgramIdx];
  const activeZone = EXPERIENCE_CENTER.labZones[activeZoneIdx];

  const handleSelectProgramForEnquiry = (programTitle: string) => {
    setFormState((prev) => ({ ...prev, interest: programTitle }));
    const el = document.getElementById("enquiry");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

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
      {/* Official NU-LAISTUNG Oman Industry 4.0 Training Programs & Fee Explorer */}
      <section
        id="oman-programs"
        className="rounded-2xl border border-white/15 bg-[#080808] p-6 sm:p-10 space-y-8"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-300">
              <Award className="w-4 h-4 text-white" />
              <span>Official NU–LAISTUNG Certification Programs • Oman</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              Industry 4.0 Automation Training Tracks
            </h2>
            <p className="text-sm text-neutral-400 max-w-2xl">
              {EXPERIENCE_CENTER.omanContacts.targetAudience}
            </p>
          </div>

          <a
            href={EXPERIENCE_CENTER.brochurePdf}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Official Brochure (PDF)</span>
          </a>
        </div>

        {/* Program Track Switcher */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXPERIENCE_CENTER.nuTrainingPrograms.map((prog, idx) => {
            const active = idx === activeProgramIdx;
            return (
              <button
                key={prog.id}
                type="button"
                onClick={() => setActiveProgramIdx(idx)}
                className={`p-5 rounded-xl border text-left transition-all flex flex-col justify-between gap-3 ${
                  active
                    ? "bg-white text-black border-white shadow-[0_0_30px_rgba(255,255,255,0.18)]"
                    : "bg-black text-white border-white/15 hover:border-white/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-mono uppercase tracking-wider ${
                      active ? "text-neutral-700" : "text-neutral-400"
                    }`}
                  >
                    {prog.code}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                      active ? "bg-black text-white" : "bg-white/10 text-white"
                    }`}
                  >
                    {prog.fees[feeTier].split(" ")[0]} {prog.fees[feeTier].split(" ")[1]}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-bold leading-snug">{prog.title}</h3>
                  <div
                    className={`mt-1.5 inline-flex items-center gap-1.5 text-xs font-mono ${
                      active ? "text-neutral-700" : "text-neutral-400"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>
                      {prog.duration} ({prog.schedulePerDay})
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Participant Rate Tier Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-black border border-white/10">
          <div className="text-xs font-mono uppercase tracking-wider text-neutral-300">
            Pricing Tier &amp; Academic Special Offers:
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "standard", label: "Standard Fee" },
                { id: "nuStudentAlumni", label: "NU Students & Alumni" },
                { id: "corporate", label: "Corporate (10% Off • 5+ Seats)" },
              ] as { id: FeeTier; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setFeeTier(t.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  feeTier === t.id
                    ? "bg-white text-black"
                    : "bg-white/5 text-neutral-300 border border-white/10 hover:bg-white/10"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Program Full Syllabus & Hardware Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 rounded-2xl bg-black border border-white/15">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                {activeProgram.code} • {activeProgram.schedulePerDay}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                {activeProgram.title}
              </h3>
              <p className="text-sm text-neutral-300 leading-relaxed mt-3">
                {activeProgram.objective}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#0a0a0a] border border-white/15 space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-400">
                Program Fee ({feeTier === "standard" ? "Standard" : feeTier === "nuStudentAlumni" ? "NU Student / Alumni" : "Corporate 10% Off"})
              </div>
              <div className="text-3xl font-extrabold font-display text-white">
                {activeProgram.fees[feeTier]}
              </div>
              <div className="text-[11px] text-neutral-400">
                Standard: {activeProgram.fees.standard} • NU Alumni/Students: {activeProgram.fees.nuStudentAlumni}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-300">
                Siemens Hardware &amp; Software Kit
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[...activeProgram.hardware, ...activeProgram.software].map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/15 text-xs text-neutral-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleSelectProgramForEnquiry(activeProgram.title)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs sm:text-sm font-semibold transition-colors"
            >
              <BookOpen className="w-4 h-4" />
              <span>Enroll / Enquire for {activeProgram.duration} Track</span>
            </button>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-neutral-300 mb-3">
                Hands-On Engineering Modules
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeProgram.modules.map((mod) => (
                  <li
                    key={mod}
                    className="p-3.5 rounded-xl bg-[#0a0a0a] border border-white/10 flex items-start gap-2.5 text-xs sm:text-sm text-neutral-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span>{mod}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                  Deliverables &amp; Certification
                </div>
                <ul className="space-y-1.5">
                  {activeProgram.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2 text-xs text-neutral-300">
                      <Award className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-400 mb-2">
                  Career &amp; Sector Outcome
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  {activeProgram.outcome}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Facility & Technology Demonstrations (Zones 01-04) */}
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
                    ? "bg-white border-white text-black shadow-lg"
                    : "bg-black border-white/10 text-neutral-300 hover:border-white/40"
                }`}
              >
                <div
                  className={`text-[10px] font-mono uppercase ${
                    active ? "text-neutral-700" : "text-neutral-400"
                  }`}
                >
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

      {/* Photo & Visual Gallery */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Visual Documentation
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
              Experience Centre Hardware &amp; Training Labs
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 border border-white/25 text-xs text-neutral-200">
            <Info className="w-4 h-4 shrink-0" />
            <span>Lab hardware photography alongside clearly labeled conceptual renders</span>
          </div>
        </div>

        <LightboxGallery images={EXPERIENCE_CENTER.gallery} columns={3} />
      </section>

      {/* Upcoming Events & Cohorts */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-white">
            Workshops, Seminars &amp; Training Cohorts
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
            Programs &amp; Cohort Schedule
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

      {/* Oman Enrollment & Academic Coordination Enquiry Form */}
      <section
        id="enquiry"
        className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0a0a0a] to-black p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-neutral-300">
              <Layers className="w-3.5 h-3.5" />
              NU–LAISTUNG Oman Registration &amp; Enquiry
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Register for Industry 4.0 Cohorts or Schedule a Lab Visit
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Coordinate directly with the National University of Science &amp; Technology
              (Al Hail Campus, Muscat) and Laistung Solutions LLC training desk for student
              batches, corporate workshops, or Cognidel Academy diploma tracks.
            </p>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-neutral-300 space-y-2.5">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>{EXPERIENCE_CENTER.campusLocation}</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <span>Oman Coordination: {EXPERIENCE_CENTER.omanContacts.phones.join(" / ")}</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-white shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div>{EXPERIENCE_CENTER.omanContacts.emails.slice(0, 2).join(" • ")}</div>
                  <div>{EXPERIENCE_CENTER.omanContacts.emails.slice(2).join(" • ")}</div>
                </div>
              </div>
              <div className="pt-1 border-t border-white/10 text-neutral-400">
                India / Cognidel Desk: +91-8884977127 • info@laistung.com
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 rounded-2xl bg-white/10 border border-white/30 space-y-3">
                <CheckCircle2 className="w-8 h-8 text-white" />
                <h3 className="text-xl font-bold text-white">
                  Experience Centre Enquiry Submitted!
                </h3>
                <p className="text-sm text-neutral-300">
                  Thank you, {formState.name}. Our NU–LAISTUNG Oman &amp; Cognidel coordination
                  team will review your registration request and respond with batch schedules.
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
                    placeholder="University / Company"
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
                    placeholder="Phone / WhatsApp (+968 / +91)"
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
                    <option value="Student / Alumni (National University)">
                      Student / Alumni (National University)
                    </option>
                    <option value="Corporate Engineering Team">Corporate Engineering Team</option>
                    <option value="Fresh Graduate / Engineer">Fresh Graduate / Engineer</option>
                    <option value="Faculty / Academic Partner">Faculty / Academic Partner</option>
                  </select>
                  <select
                    value={formState.interest}
                    onChange={(e) =>
                      setFormState({ ...formState, interest: e.target.value })
                    }
                    className="px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white focus:outline-none focus:border-white"
                  >
                    <option value="Industry 4.0 Awareness & Industrial Visit Program">
                      3-Day Industry 4.0 Awareness &amp; Visit (OMR 150)
                    </option>
                    <option value="Basic Industry 4.0 Training">
                      Basic Industry 4.0 Training — 2 Weeks (OMR 350)
                    </option>
                    <option value="Advanced Industry 4.0 Training">
                      Advanced Industry 4.0 Training — 4 Weeks (OMR 550)
                    </option>
                    <option value="Cognidel Academy Smart Factory Diploma">
                      Cognidel Academy Diploma (PGDSFA / ADSFA)
                    </option>
                    <option value="Facility Visit & Robotics Demo">
                      Facility Visit &amp; Academic Collaboration
                    </option>
                  </select>
                </div>
                <textarea
                  rows={4}
                  required
                  placeholder="Preferred batch month, number of participants, or specific automation modules *"
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-black border border-white/15 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold shadow-lg transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Experience Centre Registration</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
