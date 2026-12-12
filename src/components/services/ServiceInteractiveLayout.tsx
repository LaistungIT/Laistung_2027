"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  FileCheck2,
  GraduationCap,
  Layers,
  ShieldCheck,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

export function ServiceInteractiveLayout({ service }: { service: ServiceItem }) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (service.layoutVariant === "lifecycle-blueprint") {
    const active = service.capabilities[selectedIndex] ?? service.capabilities[0];
    return (
      <div className="space-y-10">
        <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
                Interactive 7-Phase Design Workflow
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">
                From Problem Identification to Lifecycle Improvement
              </h2>
            </div>
            <span className="text-xs font-mono text-neutral-400">
              Phase 0{selectedIndex + 1} / 0{service.capabilities.length}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5 mb-6">
            {service.capabilities.map((cap, i) => (
              <button
                key={cap.title}
                type="button"
                onClick={() => setSelectedIndex(i)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  i === selectedIndex
                    ? "bg-[#0a0a0a] text-white border-white shadow-md"
                    : "bg-black text-neutral-300 border-white/15 hover:border-white/40"
                }`}
              >
                <div className="text-[10px] font-mono opacity-70">0{i + 1}</div>
                <div className="text-xs font-bold mt-1 leading-snug">{cap.title}</div>
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-black border border-white/15 flex items-start gap-4">
            {active.icon && (
              <div className="w-11 h-11 rounded-lg bg-[#0a0a0a] flex items-center justify-center shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={active.icon}
                  alt=""
                  className="w-5 h-5 object-contain brightness-0 invert"
                />
              </div>
            )}
            <div>
              <h3 className="text-lg font-bold text-white">{active.title}</h3>
              <p className="text-sm text-neutral-400 mt-1">
                {active.detail || "Executed in alignment with ASME, API, ANSI, TEMA, AISC, and IEC standards."}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (service.layoutVariant === "control-stack") {
    const layers = [
      {
        level: "LEVEL 4 — ENTERPRISE & ERP",
        title: "ERP Data Integration & MII Intelligence",
        items: [
          "MES (Manufacturing Execution Systems) Implementation",
          "MII (Manufacturing Intelligence and Integration) Systems Development",
          "ERP data integration",
        ],
      },
      {
        level: "LEVEL 3 — SUPERVISORY CONTROL",
        title: "SCADA, HMI & Batch Control",
        items: [
          "SCADA (Supervisory Control and Data Acquisition) System Design and Development",
          "HMI (Human-Machine Interface) Design and Development",
          "Batch Processing Systems Design",
        ],
      },
      {
        level: "LEVEL 2 — DETERMINISTIC CONTROL",
        title: "PLC, DCS & Functional Safety",
        items: [
          "PLC (Programmable Logic Controller) Design and Programming",
          "DCS (Distributed Control System) Design and Programming",
          "Safety Systems Design and Development",
        ],
      },
      {
        level: "LEVEL 1 — FIELD ACTUATION & ROBOTICS",
        title: "Robotics & Drive Systems",
        items: [
          "Robotics Integration for Automated Manufacturing",
          "Drive Systems Design and Development",
        ],
      },
    ];
    const currentLayer = layers[selectedIndex % layers.length];

    return (
      <div className="rounded-2xl border border-white/15 bg-[#050505] text-white p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Interactive ISA-95 Automation Pyramid
            </span>
            <h2 className="text-2xl font-bold mt-1">
              Click Any Control Layer to Inspect Capabilities
            </h2>
          </div>
          <Cpu className="w-6 h-6 text-white" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            {layers.map((layer, idx) => (
              <button
                key={layer.level}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  idx === selectedIndex % layers.length
                    ? "bg-white text-black border-white shadow-lg"
                    : "bg-white/[0.03] border-white/10 hover:bg-white/[0.07]"
                }`}
              >
                <div className="text-[10px] font-mono opacity-70">{layer.level}</div>
                <div className="text-sm sm:text-base font-bold mt-0.5">{layer.title}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-6 p-6 rounded-xl bg-black border border-white/10 space-y-4">
            <div className="text-xs font-mono text-white">{currentLayer.level}</div>
            <h3 className="text-xl font-bold">{currentLayer.title}</h3>
            <ul className="space-y-3">
              {currentLayer.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-neutral-300">
                  <CheckCircle2 className="w-4 h-4 text-neutral-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (service.layoutVariant === "validation-matrix") {
    const active = service.capabilities[selectedIndex] ?? service.capabilities[0];
    return (
      <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              GAMP / ISPE / ASTM E2500 Qualification Matrix
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">
              Risk-Based Validation Lifecycle
            </h2>
          </div>
          <FileCheck2 className="w-6 h-6 text-white" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {service.capabilities.map((cap, idx) => (
            <button
              key={cap.title}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`p-5 rounded-xl border text-left transition-all flex items-center gap-3.5 ${
                idx === selectedIndex
                  ? "bg-[#0a0a0a] text-white border-white shadow-md"
                  : "bg-black text-white border-white/15 hover:border-white/40"
              }`}
            >
              {cap.icon && (
                <span className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cap.icon}
                    alt=""
                    className={`w-5 h-5 object-contain ${
                      idx === selectedIndex ? "brightness-0 invert" : ""
                    }`}
                  />
                </span>
              )}
              <div>
                <div className="text-[10px] font-mono opacity-70">STAGE 0{idx + 1}</div>
                <div className="font-bold text-sm">{cap.title}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="p-5 rounded-xl bg-[#0a0a0a] border border-white/15 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-white">{active.title}</h3>
            <p className="text-sm text-neutral-400 mt-1">
              Executed under GAMP, ISPE, and ASTM E2500 methodologies with full audit
              traceability for pharmaceutical and biopharmaceutical manufacturing integrity.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (service.layoutVariant === "digital-thread") {
    return (
      <div className="rounded-2xl border border-white/15 bg-[#050505] text-white p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
              Industry 4.0 Digital Thread
            </span>
            <h2 className="text-2xl font-bold mt-1">
              Connected Process Data &amp; Traceability Pipeline
            </h2>
          </div>
          <Database className="w-6 h-6 text-neutral-300" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {service.capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              className="p-5 rounded-xl bg-black border border-white/10 hover:border-white transition-colors space-y-2"
            >
              <div className="text-xs font-mono text-white">NODE 0{idx + 1}</div>
              <p className="text-sm sm:text-base font-semibold text-white leading-snug">
                {cap.title}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (service.layoutVariant === "facility-architecture") {
    return (
      <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 sm:p-8 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-white font-semibold">
              System Engineering Deliverables
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">
              8 Core Facility &amp; Utility Engineering Modules
            </h2>
          </div>
          <Layers className="w-6 h-6 text-white" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {service.capabilities.map((cap, idx) => (
            <div
              key={cap.title}
              className="p-5 rounded-xl bg-[#0a0a0a] border border-white/15 hover:border-white transition-all flex flex-col justify-between gap-4"
            >
              {cap.icon && (
                <div className="w-10 h-10 rounded-lg bg-[#0a0a0a] flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cap.icon}
                    alt=""
                    className="w-5 h-5 object-contain brightness-0 invert"
                  />
                </div>
              )}
              <div>
                <div className="text-[10px] font-mono text-white">
                  DELIVERABLE 0{idx + 1}
                </div>
                <h3 className="text-base font-bold text-white mt-1">{cap.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // academy-tracks (Training)
  return (
    <div className="rounded-2xl border border-white/15 bg-[#050505] text-white p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">
            Certification &amp; Practical Labs
          </span>
          <h2 className="text-2xl font-bold mt-1">
            7 Core Training Pillars &amp; Academy Pathways
          </h2>
        </div>
        <GraduationCap className="w-7 h-7 text-white" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {service.capabilities.map((cap, idx) => (
          <div
            key={cap.title}
            className="p-4 rounded-xl bg-black border border-white/10 space-y-1.5"
          >
            <div className="text-[10px] font-mono text-neutral-300">PILLAR 0{idx + 1}</div>
            <div className="text-sm font-bold text-white">{cap.title}</div>
          </div>
        ))}
      </div>

      <div className="p-5 rounded-xl bg-gradient-to-r from-white/10 to-white/5 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-white">
            Explore Laistung Academy &amp; National University Experience Center
          </h3>
          <p className="text-xs sm:text-sm text-neutral-300 mt-1">
            Hands-on PLC, HMI, equipment design, and qualification programs with Cognidel Academy.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/laistung-academy"
            className="px-4 py-2 rounded-lg bg-white text-black text-xs font-semibold hover:bg-neutral-200 transition-colors inline-flex items-center gap-1.5"
          >
            <span>Know more: Laistung Academy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/experience-center"
            className="px-4 py-2 rounded-lg laistung-gradient text-white text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <span>Experience Center</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
