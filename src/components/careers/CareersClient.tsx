"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  X,
} from "lucide-react";
import { CAREERS_DATA, type CareerOpening } from "@/data/careers";

const GENERAL_OPENING: CareerOpening = {
  id: "general-application",
  title: "General Engineering / Open Application",
  company: "Laistung",
  department: "Open Application",
  location: "Bengaluru / Dubai / Muscat / UK",
  type: "Full-Time",
  summary:
    "Send us your resume for upcoming roles across industrial automation, robotics, validation, procurement, HR, and digitalization.",
  requirements: [],
  contactEmail: CAREERS_DATA.joinEmail,
};

function sanitizePhoneForWhatsApp(phone: string) {
  return phone.replace(/[^\d]/g, "");
}

function buildMailPayload(role: CareerOpening) {
  const email = role.contactEmail || CAREERS_DATA.joinEmail;
  const subject = `Application: ${role.title}`;
  const body = [
    `Hello ${role.company || "Laistung"} Hiring Team,`,
    "",
    `I would like to apply for the ${role.title} position (${role.location}).`,
    "",
    "Please find my resume attached.",
    "",
    "Best regards,",
    "[Your Name]",
  ].join("\n");

  return {
    email,
    subject,
    body,
    mailtoHref: `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    outlookHref: `https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(email)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
  };
}

export function CareersClient() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activeRole, setActiveRole] = useState<CareerOpening | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const departments = useMemo(() => {
    const unique = Array.from(new Set(CAREERS_DATA.openPositions.map((p) => p.department)));
    return ["All", ...unique];
  }, []);

  const filteredPositions = useMemo(() => {
    if (selectedDepartment === "All") return CAREERS_DATA.openPositions;
    return CAREERS_DATA.openPositions.filter((p) => p.department === selectedDepartment);
  }, [selectedDepartment]);

  const openModal = (role: CareerOpening) => {
    setActiveRole(role);
    setCopiedEmail(false);
  };

  const closeModal = () => {
    setActiveRole(null);
  };

  useEffect(() => {
    if (!activeRole) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeRole]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyEmail = async (email: string) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard unavailable
    }
  };

  const modalMail = activeRole ? buildMailPayload(activeRole) : null;

  return (
    <div className="space-y-16">
      {/* Open Positions */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Engineering &amp; Business Opportunities
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
              Open Positions
            </h2>
          </div>
          <p className="text-sm text-neutral-400">
            Showing <span className="text-white font-semibold">{filteredPositions.length}</span>{" "}
            {filteredPositions.length === 1 ? "opening" : "openings"}
          </p>
        </div>

        {/* Department Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {departments.map((dept) => {
            const isActive = selectedDepartment === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDepartment(dept)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  isActive
                    ? "bg-white text-black border-white"
                    : "bg-[#0a0a0a] text-neutral-300 border-white/15 hover:border-white/40 hover:text-white"
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPositions.map((role) => {
            const hasMore =
              (role.responsibilities && role.responsibilities.length > 0) ||
              role.requirements.length > 3;
            const isExpanded = Boolean(expandedIds[role.id]);
            const visibleRequirements = isExpanded
              ? role.requirements
              : role.requirements.slice(0, 3);

            return (
              <div
                key={role.id}
                className="p-6 sm:p-7 rounded-2xl border border-white/12 bg-[#0a0a0a] hover:border-white/30 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded bg-white text-black text-[11px] font-mono font-semibold">
                        {role.department}
                      </span>
                      {role.badge && (
                        <span className="px-2.5 py-0.5 rounded border border-white/25 bg-white/10 text-white text-[11px] font-mono">
                          {role.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono text-neutral-400">{role.type}</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">{role.title}</h3>
                    {role.company && role.company !== "Laistung" && (
                      <div className="inline-flex items-center gap-1.5 text-xs text-neutral-300 mt-1">
                        <Building2 className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{role.company}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-neutral-300">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                      <span>{role.location}</span>
                    </span>
                    {role.experience && (
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{role.experience}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-neutral-300 leading-relaxed">{role.summary}</p>

                  {isExpanded && role.responsibilities && role.responsibilities.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                        Key Responsibilities
                      </p>
                      <ul className="space-y-1.5">
                        {role.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs text-neutral-300"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {visibleRequirements.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      {isExpanded && (
                        <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                          Requirements
                        </p>
                      )}
                      <ul className="space-y-1.5">
                        {visibleRequirements.map((req) => (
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
                  )}

                  {hasMore && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(role.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-300 hover:text-white transition-colors pt-1"
                    >
                      <span>{isExpanded ? "Show less" : "View full details"}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  )}
                </div>

                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-400 font-mono">
                    <span>{role.contactEmail || CAREERS_DATA.joinEmail}</span>
                    {role.contactPhone && <span>{role.contactPhone}</span>}
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal(role)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Apply for This Role</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* General Application CTA */}
      <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0a0a0a] to-black p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <span className="text-xs font-mono uppercase tracking-widest text-white">
            Candidate Application
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            {CAREERS_DATA.joinHeading}
          </h2>
          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
            Don&apos;t see a role that fits? Send your resume directly to{" "}
            <a
              href={`mailto:${CAREERS_DATA.joinEmail}`}
              className="text-white underline hover:text-neutral-300"
            >
              {CAREERS_DATA.joinEmail}
            </a>
            .
          </p>
        </div>
        <button
          type="button"
          onClick={() => openModal(GENERAL_OPENING)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors shrink-0 cursor-pointer"
        >
          <Mail className="w-4 h-4" />
          <span>Connect Mail</span>
        </button>
      </div>

      {/* Apply Mail Popup Modal */}
      <AnimatePresence>
        {activeRole && modalMail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="apply-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl border border-white/20 bg-[#0a0a0a] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 p-6 pb-4 border-b border-white/10">
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      Apply via Mail
                    </span>
                    {activeRole.company && (
                      <span className="px-2 py-0.5 rounded bg-white/10 border border-white/15 text-[10px] font-mono text-white">
                        {activeRole.company}
                      </span>
                    )}
                  </div>
                  <h3
                    id="apply-modal-title"
                    className="text-xl sm:text-2xl font-bold text-white leading-tight"
                  >
                    {activeRole.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-400">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {activeRole.location}
                    </span>
                    {activeRole.experience && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {activeRole.experience}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close application popup"
                  className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                <div className="p-4 rounded-xl bg-black border border-white/15 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400">
                      Hiring Email
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white truncate">
                      {modalMail.email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(modalMail.email)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-medium text-white shrink-0 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-neutral-400 leading-relaxed">
                  Choose your preferred mail app to send your CV with a pre-filled subject
                  line for <span className="text-white">{activeRole.title}</span>.
                </p>

                <div className="grid grid-cols-1 gap-2.5">
                  <a
                    href={modalMail.mailtoHref}
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="w-4 h-4" />
                      Open Default Mail App
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={modalMail.gmailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-neutral-300" />
                      Connect with Gmail
                    </span>
                    <ExternalLink className="w-4 h-4 text-neutral-400" />
                  </a>
                  <a
                    href={modalMail.outlookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-neutral-300" />
                      Connect with Outlook
                    </span>
                    <ExternalLink className="w-4 h-4 text-neutral-400" />
                  </a>

                  {activeRole.contactPhone && (
                    <a
                      href={`https://wa.me/${sanitizePhoneForWhatsApp(activeRole.contactPhone)}?text=${encodeURIComponent(
                        `Hello, I am interested in the ${activeRole.title} position (${activeRole.location}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-4 py-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/15 text-sm font-semibold text-white transition-colors"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <MessageCircle className="w-4 h-4 text-neutral-300" />
                        WhatsApp ({activeRole.contactPhone})
                      </span>
                      <ExternalLink className="w-4 h-4 text-neutral-400" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
