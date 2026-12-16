"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Cpu,
  Flame,
  Gauge,
  Info,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { MaskImageReveal, ParallaxFrame, Reveal } from "@/components/motion/MotionPrimitives";

const PIPING_HOTSPOTS = [
  {
    id: "valves",
    x: "26%",
    y: "58%",
    label: "Actuated Control Valves",
    detail:
      "Automated pneumatic & motorized control valves integrated with PLC interlocks for high-precision process isolation and flow modulation.",
  },
  {
    id: "vessels",
    x: "50%",
    y: "38%",
    label: "Pressure Vessels & Skids",
    detail:
      "ASME/API-compliant pressure vessels, bioprocessing skids, and separator units engineered with full qualification traceability.",
  },
  {
    id: "instrumentation",
    x: "70%",
    y: "54%",
    label: "Process Instrumentation",
    detail:
      "Smart pressure, temperature, level, and flow transmitters delivering live telemetry into redundant SCADA & DCS systems.",
  },
  {
    id: "piperack",
    x: "38%",
    y: "22%",
    label: "Clean Utility & Process Pipe Racks",
    detail:
      "Multi-tier stainless steel and industrial process piping fabricated, installed, and loop-tested for pharma, food, and aviation fuel farms.",
  },
];

const REFINERY_NODES = [
  {
    step: "01",
    title: "Distillation & Separator Units",
    detail: "Supervisory DCS/PLC loop control for thermal, pressure, and separator process stabilization.",
  },
  {
    step: "02",
    title: "Tank Farm & Pumping Stations",
    detail: "Automated custody transfer, tank gauging, pump sequencing, and hydrant distribution control.",
  },
  {
    step: "03",
    title: "Safety Systems (SIL 2 / SIL 3)",
    detail: "Emergency shutdown (ESD), flare monitoring, and hazardous-area instrumentation compliance.",
  },
  {
    step: "04",
    title: "Cyber-Hardened Redundant SCADA",
    detail: "Real-time plant-wide visibility, alarm rationalization, and OT network resilience.",
  },
];

const ROBOTIC_CELLS = [
  {
    code: "CELL-01",
    title: "Yaskawa Motoman Multi-Robot Production Cell",
    image: "/img/industries/yaskawa-motoman-line.jpg",
    spec: "Synchronized Yaskawa Motoman 6-axis industrial robotic arms inside safety-interlocked manufacturing cells",
  },
  {
    code: "CELL-02",
    title: "Yaskawa Motoman Automated Welding & Assembly",
    image: "/img/industries/yaskawa-motoman-cell.jpg",
    spec: "High-precision multi-arm Yaskawa Motoman robotic welding and automotive assembly lines",
  },
  {
    code: "CELL-03",
    title: "Dual-Arm Yaskawa Motoman & Cobot Collaboration",
    image: "/img/industries/yaskawa-motoman-sda10.jpg",
    spec: "ISO 10218 safety-rated dual-arm robotic tending, vision guidance & controller integration",
  },
  {
    code: "CELL-04",
    title: "Vision Inspection & Sortation Lines",
    image: "/img/industries/i14.jpg",
    spec: "Automated quality verification integrated with ASRS & AGV dispatch",
  },
];

export function IndustrialStorytellingSection() {
  const [selectedHotspot, setSelectedHotspot] = useState(PIPING_HOTSPOTS[0]);
  const [activeRefinery, setActiveRefinery] = useState(0);

  return (
    <div className="bg-black text-white">
      {/* A. PIPING INDUSTRY & PROCESS ENGINEERING */}
      <section className="relative py-20 lg:py-28 border-t border-white/10 overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-dark opacity-60 pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                <Wrench className="w-4 h-4 text-white" />
                Industrial Storytelling • 01
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Piping Industry &amp;{" "}
                <span className="text-neutral-400">Process Engineering</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                From stainless steel clean utility manifolds and pipe racks to pressure
                vessels, actuated valves, and field instrumentation—engineered to ASME,
                API, ANSI, and TEMA standards.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Interactive Hotspot Diagram Canvas */}
            <div className="lg:col-span-8 relative rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/img/illustrative/piping-process.jpg"
                  alt="Illustrative stainless steel process piping, valves and pressure vessels facility"
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/35" />

                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none opacity-55"
                  viewBox="0 0 800 500"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M 40 120 L 280 120 L 320 200 L 660 200"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6 }}
                  />
                </svg>

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/85 border border-white/25 text-[10px] font-mono uppercase tracking-wider text-neutral-200 flex items-center gap-1.5">
                  <Info className="w-3 h-3" />
                  Illustrative Process Piping Visual — Click Hotspots to Inspect
                </div>

                {PIPING_HOTSPOTS.map((spot) => {
                  const isSelected = spot.id === selectedHotspot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspot(spot)}
                      style={{ left: spot.x, top: spot.y }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none"
                      aria-label={`Inspect ${spot.label}`}
                    >
                      <span
                        className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-all ${
                          isSelected
                            ? "bg-white border-black scale-110 shadow-[0_0_24px_rgba(255,255,255,0.65)]"
                            : "bg-black/85 border-white/70 hover:scale-110"
                        }`}
                      >
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${
                            isSelected ? "bg-black" : "bg-white"
                          }`}
                        />
                      </span>
                      <span className="hidden sm:block mt-1.5 px-2 py-0.5 rounded bg-black/90 border border-white/20 text-[11px] font-medium text-white whitespace-nowrap">
                        {spot.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Hotspot Inspection Bar */}
              <div className="p-5 sm:p-6 bg-[#060606] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Component Inspection
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    {selectedHotspot.label}
                  </h3>
                  <p className="text-sm text-neutral-300 mt-1">{selectedHotspot.detail}</p>
                </div>
                <Link
                  href="/services/system-engineering"
                  className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors"
                >
                  <span>System Engineering</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Authentic Field Piping Card */}
            <div className="lg:col-span-4 flex flex-col gap-5">
              <MaskImageReveal className="rounded-2xl border border-white/15 bg-[#0a0a0a] flex-1 flex flex-col">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/img/gallery/gal8.jpg"
                    alt="Laistung engineer inspecting Jet A-1 process piping and valves"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white text-black text-[10px] font-mono font-semibold uppercase tracking-wider">
                    Authentic Site Photo • Oman Fuel Farm
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      Field-Proven Piping &amp; Instrumentation
                    </h4>
                    <p className="text-sm text-neutral-400 mt-1.5 leading-relaxed">
                      Real-world Jet A-1 fuel hydrant lines, actuated manifolds, and
                      pumping skids commissioned by Laistung engineers.
                    </p>
                  </div>
                  <Link
                    href="/projects/muscat-airport-fuel-system"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-neutral-300"
                  >
                    <span>Explore Muscat Fuel System Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </MaskImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* B. OIL REFINERY & PROCESS INDUSTRY */}
      <section className="relative py-24 lg:py-32 border-t border-white/10 overflow-hidden bg-black">
        <ParallaxFrame speed={40} className="absolute inset-0 z-0 opacity-25">
          <div className="relative w-full h-[120%] -top-[10%]">
            <Image
              src="/img/industries/i7.jpg"
              alt="Oil refinery and industrial tank storage facility"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </ParallaxFrame>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black z-0" />
        <div className="absolute inset-0 blueprint-grid-dark z-0 opacity-50" />

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                  <Flame className="w-4 h-4 text-white" />
                  Industrial Storytelling • 02
                </span>
                <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  Oil Refinery &amp;{" "}
                  <span className="text-neutral-400">Process Automation</span>
                </h2>
                <p className="mt-4 text-base text-neutral-300 leading-relaxed">
                  Delivering robust, adaptive automation across onshore and offshore
                  platforms, distillation columns, tank farms, compressor stations,
                  and safety-critical process control rooms under API, ISO, OSHA, and
                  SIL 2/3 compliance.
                </p>
              </Reveal>

              <div className="space-y-2.5 pt-2">
                {REFINERY_NODES.map((node, idx) => {
                  const active = idx === activeRefinery;
                  return (
                    <button
                      key={node.step}
                      type="button"
                      onClick={() => setActiveRefinery(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        active
                          ? "bg-white text-black border-white shadow-lg"
                          : "bg-white/[0.03] text-white border-white/15 hover:bg-white/[0.08]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold">
                          <span className="font-mono opacity-65 mr-2">{node.step}</span>
                          {node.title}
                        </span>
                        <Gauge
                          className={`w-4 h-4 ${
                            active ? "text-black" : "text-neutral-400"
                          }`}
                        />
                      </div>
                      {active && (
                        <p className="text-xs sm:text-sm text-neutral-700 mt-2">
                          {node.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2">
                <Link
                  href="/industries/oil-gas"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm bg-white text-black hover:bg-neutral-200 transition-colors"
                >
                  <span>Explore Oil &amp; Gas Solutions</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/img/gallery/fuel-farm-muscat1.jpg"
                      alt="Authentic Aviation Fuel Farm Tank Storage & Catwalk"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-white text-black text-[10px] font-mono font-semibold">
                      Authentic Site Photo
                    </span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-sm text-white">
                      Tank Farm &amp; Hydrant Control
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1">
                      Siemens PLC &amp; SCADA modernization with network &amp; OT cybersecurity overhaul.
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0a0a0a]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/img/industries/i9.jpg"
                      alt="Process plant piping and distillation columns"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <span className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/85 border border-white/25 text-[10px] font-mono text-neutral-200">
                      Refinery &amp; Process Domain
                    </span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-sm text-white">
                      Process Towers &amp; Instrumentation
                    </h4>
                    <p className="text-xs text-neutral-400 mt-1">
                      Compressor stations, flare safety systems, gas turbines &amp; control valves.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#080808] p-5">
                <div className="flex items-center justify-between text-xs font-mono text-neutral-400 mb-3">
                  <span className="flex items-center gap-1.5 text-white">
                    <Activity className="w-3.5 h-3.5" />
                    PROCESS CONTROL ARCHITECTURE
                  </span>
                  <span>IEC-61131 / SIL-2 / SIL-3</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  {[
                    "Field Sensors & Valves",
                    "Redundant PLC / DCS",
                    "Safety Shutdown (ESD)",
                    "SCADA & MII Telemetry",
                  ].map((node, i) => (
                    <div
                      key={node}
                      className="p-3 rounded-lg bg-white/[0.04] border border-white/15"
                    >
                      <div className="text-[10px] font-mono text-neutral-400">
                        LAYER 0{i + 1}
                      </div>
                      <div className="text-xs font-semibold text-white mt-1">{node}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. ROBOT-INTEGRATED PRODUCTION LINES */}
      <section className="relative py-20 lg:py-28 border-t border-white/10 bg-[#050505] overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400">
                <Cpu className="w-4 h-4 text-white" />
                Industrial Storytelling • 03
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                Robot-Integrated{" "}
                <span className="text-neutral-400">Production Lines</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm sm:text-base text-neutral-300 max-w-xl leading-relaxed">
                Turnkey 6-axis robotic arms, pick-and-place cells, conveyor integration,
                vision inspection, and PLC-controlled safety zones engineered to ISO 10218
                and ANSI/RIA R15.06 standards.
              </p>
            </Reveal>
          </div>

          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {ROBOTIC_CELLS.map((cell) => (
              <div
                key={cell.code}
                className="snap-start shrink-0 w-[82vw] sm:w-[46vw] lg:w-[31%] rounded-2xl overflow-hidden border border-white/15 bg-black group"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={cell.image}
                    alt={cell.title}
                    fill
                    sizes="(max-width: 768px) 82vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white text-black text-[10px] font-mono font-semibold uppercase tracking-wider">
                    {cell.code}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-white">{cell.title}</h3>
                  <p className="text-xs sm:text-sm text-neutral-400 mt-1.5">
                    {cell.spec}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-2xl bg-[#0a0a0a] border border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <ShieldAlert className="w-6 h-6 text-white shrink-0" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Integrated PLC-Controlled Robotic Cells &amp; Safety Architecture
                </p>
                <p className="text-xs text-neutral-400">
                  Illustrative robotics domain showcase — collaborate with leading global robot suppliers &amp; PLC platforms (Siemens, Allen-Bradley).
                </p>
              </div>
            </div>
            <Link
              href="/industries/robotics"
              className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-black hover:bg-neutral-200 text-xs font-semibold transition-colors"
            >
              <span>Explore Robotics Capabilities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
