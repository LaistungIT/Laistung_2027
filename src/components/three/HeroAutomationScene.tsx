"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";

export type PlantFocusView = "overview" | "gas-line" | "scada-display" | "robot-cell";

const CAMERA_PRESETS: Record<
  PlantFocusView,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { pos: [4.8, 3.1, 5.2], target: [0, 0.25, 0] },
  "gas-line": { pos: [-2.8, 2.2, 3.4], target: [-1.45, 0.45, -0.35] },
  "scada-display": { pos: [-0.9, 1.45, 3.35], target: [-0.85, 0.4, 1.05] },
  "robot-cell": { pos: [3.2, 2.1, 3.2], target: [1.35, 0.35, 0.15] },
};

function createScadaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#060b14";
    ctx.fillRect(0, 0, 512, 320);

    // Technical grid
    ctx.strokeStyle = "rgba(56, 189, 248, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    for (let y = 0; y <= 320; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Header bar
    const grad = ctx.createLinearGradient(16, 16, 496, 16);
    grad.addColorStop(0, "#0ea5e9");
    grad.addColorStop(1, "#6366f1");
    ctx.fillStyle = grad;
    ctx.fillRect(16, 16, 480, 28);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 13px monospace";
    ctx.fillText("LAISTUNG SCADA // GAS & ROBOTIC CELL TELEMETRY", 26, 35);

    // P&ID Pipe schematic box
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 60, 290, 150);

    // Vessel & valves schematic
    ctx.strokeStyle = "#94a3b8";
    ctx.strokeRect(38, 86, 44, 96);
    ctx.fillStyle = "rgba(56, 189, 248, 0.25)";
    ctx.fillRect(40, 120, 40, 60);

    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(82, 110);
    ctx.lineTo(285, 110);
    ctx.moveTo(82, 160);
    ctx.lineTo(220, 160);
    ctx.lineTo(220, 110);
    ctx.stroke();

    // Active Green Valve bowtie symbols
    ctx.fillStyle = "#22c55e";
    for (const vx of [135, 245]) {
      ctx.beginPath();
      ctx.moveTo(vx - 10, 102);
      ctx.lineTo(vx + 10, 118);
      ctx.lineTo(vx + 10, 102);
      ctx.lineTo(vx - 10, 118);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = "#38bdf8";
    ctx.font = "11px monospace";
    ctx.fillText("V-101  P: 18.4 BAR   FLOW: NORMAL", 34, 200);

    // Right KPI Bar Gauges
    ctx.strokeStyle = "#334155";
    ctx.strokeRect(326, 60, 168, 150);
    const bars = [
      { label: "PRESSURE", w: 120, color: "#38bdf8" },
      { label: "FLOW RATE", w: 96, color: "#f59e0b" },
      { label: "ROBOT OEE", w: 136, color: "#22c55e" },
      { label: "SAFETY OK", w: 144, color: "#10b981" },
    ];
    bars.forEach((b, i) => {
      const y = 84 + i * 32;
      ctx.fillStyle = "#cbd5e1";
      ctx.font = "10px monospace";
      ctx.fillText(b.label, 336, y);
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(336, y + 6, 146, 8);
      ctx.fillStyle = b.color;
      ctx.fillRect(336, y + 6, b.w, 8);
    });

    // Bottom Trend Line
    ctx.strokeStyle = "#334155";
    ctx.strokeRect(20, 224, 474, 76);
    ctx.strokeStyle = "#22d3ee";
    ctx.lineWidth = 2;
    ctx.beginPath();
    const pts = [282, 274, 260, 266, 248, 255, 242, 250, 238, 246, 240, 244];
    pts.forEach((py, idx) => {
      const px = 32 + idx * 40;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function ActuatedValve({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Steel Flanges */}
      <mesh position={[-0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 0.04, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.2} />
      </mesh>
      <mesh position={[0.14, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 0.04, 16]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.2} />
      </mesh>
      {/* Brass/Bronze Industrial Valve Body */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.1, 0.1, 0.26, 16]} />
        <meshStandardMaterial color="#0284c7" metalness={0.65} roughness={0.3} />
      </mesh>
      {/* Actuator Stem & Pneumatic Diaphragm */}
      <mesh position={[0, 0.18, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.24, 12]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.31, 0]}>
        <cylinderGeometry args={[0.12, 0.1, 0.09, 20]} />
        <meshStandardMaterial color="#16a34a" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Red Isolation Handwheel */}
      <mesh position={[0, 0.39, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.09, 0.015, 10, 24]} />
        <meshStandardMaterial color="#dc2626" metalness={0.45} roughness={0.3} />
      </mesh>
    </group>
  );
}

function CameraRig({ view }: { view: PlantFocusView }) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);
  const isTransitioning = useRef(false);

  useEffect(() => {
    isTransitioning.current = true;
  }, [view]);

  useFrame((_, delta) => {
    if (!isTransitioning.current) return;
    const preset = CAMERA_PRESETS[view];
    desiredPos.set(...preset.pos);
    desiredTarget.set(...preset.target);

    const alpha = Math.min(1, delta * 4.5);
    camera.position.lerp(desiredPos, alpha);
    if (controlsRef.current) {
      controlsRef.current.target.lerp(desiredTarget, alpha);
      controlsRef.current.update();
    }
    if (camera.position.distanceTo(desiredPos) < 0.03) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableZoom={false}
      enablePan={false}
      onStart={() => {
        isTransitioning.current = false;
      }}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2.08}
    />
  );
}

function IndustrialAutomationPlant() {
  const scadaTexture = useMemo(() => createScadaTexture(), []);
  const flowDot1 = useRef<THREE.Mesh>(null);
  const flowDot2 = useRef<THREE.Mesh>(null);
  const flowDot3 = useRef<THREE.Mesh>(null);
  const robotWaist = useRef<THREE.Group>(null);
  const robotShoulder = useRef<THREE.Group>(null);
  const robotElbow = useRef<THREE.Group>(null);
  const conveyorPart = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    const flowPhase = (t * 0.55) % 1;
    if (flowDot1.current) flowDot1.current.position.x = -1.6 + flowPhase * 2.55;
    if (flowDot2.current)
      flowDot2.current.position.x = -1.6 + ((flowPhase + 0.33) % 1) * 2.55;
    if (flowDot3.current)
      flowDot3.current.position.x = -1.6 + ((flowPhase + 0.66) % 1) * 2.55;

    if (robotWaist.current) {
      robotWaist.current.rotation.y = Math.sin(t * 0.75) * 0.45 + 0.15;
    }
    if (robotShoulder.current) {
      robotShoulder.current.rotation.z = -0.25 + Math.sin(t * 1.5) * 0.18;
    }
    if (robotElbow.current) {
      robotElbow.current.rotation.z = 0.7 + Math.cos(t * 1.5) * 0.16;
    }
    if (conveyorPart.current) {
      const p = (t * 0.25) % 1;
      conveyorPart.current.position.z = -0.85 + p * 1.7;
    }
  });

  return (
    <group position={[0, -0.75, 0]}>
      {/* Plant Floor & Technical Grid */}
      <gridHelper args={[10, 24, "#334155", "#171717"]} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#050608" roughness={0.9} metalness={0.2} />
      </mesh>

      {/* =======================================================
          ZONE 1: 3D GAS & PROCESS AUTOMATION LINE (LEFT / REAR)
          ======================================================= */}
      <group position={[-1.45, 0, -0.55]}>
        {/* Structural Skid Platform */}
        <mesh position={[0.45, 0.06, 0.1]}>
          <boxGeometry args={[3.1, 0.12, 1.5]} />
          <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.38} />
        </mesh>

        {/* Primary Vertical Gas Separator / Storage Tank */}
        <group position={[-0.65, 0.12, -0.1]}>
          <mesh position={[0, 0.72, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 1.25, 28]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.78} roughness={0.24} />
          </mesh>
          <mesh position={[0, 1.34, 0]}>
            <sphereGeometry args={[0.38, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.82} roughness={0.22} />
          </mesh>
          {/* Steel skirt & Safety-Yellow Gas Hazard Band */}
          <mesh position={[0, 0.14, 0]}>
            <cylinderGeometry args={[0.4, 0.42, 0.28, 28]} />
            <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.39, 0.39, 0.1, 28]} />
            <meshStandardMaterial color="#eab308" metalness={0.45} roughness={0.35} />
          </mesh>
        </group>

        {/* Secondary Horizontal Gas Buffer Vessel */}
        <group position={[0.38, 0.56, -0.28]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.26, 0.26, 1.15, 24]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.62} roughness={0.28} />
          </mesh>
          <mesh position={[-0.57, 0, 0]}>
            <sphereGeometry args={[0.26, 18, 18]} />
            <meshStandardMaterial color="#0284c7" metalness={0.65} roughness={0.28} />
          </mesh>
          <mesh position={[0.57, 0, 0]}>
            <sphereGeometry args={[0.26, 18, 18]} />
            <meshStandardMaterial color="#0284c7" metalness={0.65} roughness={0.28} />
          </mesh>
          {/* Saddle legs */}
          <mesh position={[-0.35, -0.3, 0]}>
            <boxGeometry args={[0.1, 0.32, 0.38]} />
            <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.35} />
          </mesh>
          <mesh position={[0.35, -0.3, 0]}>
            <boxGeometry args={[0.1, 0.32, 0.38]} />
            <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.35} />
          </mesh>
        </group>

        {/* Main Overhead Gas Pipeline Header (Industrial Gas Yellow) */}
        <mesh position={[0.55, 1.25, 0.32]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.07, 0.07, 2.7, 16]} />
          <meshStandardMaterial color="#f59e0b" metalness={0.55} roughness={0.25} />
        </mesh>
        {/* Lower Stainless Return Manifold Pipe */}
        <mesh position={[0.55, 0.42, 0.42]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.055, 0.055, 2.5, 16]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.22} />
        </mesh>
        {/* Vertical Riser from Tank to Header */}
        <mesh position={[-0.65, 1.38, 0.1]}>
          <cylinderGeometry args={[0.06, 0.06, 0.52, 16]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.88} roughness={0.2} />
        </mesh>
        {/* Pipe Rack Columns */}
        {[-0.1, 0.9, 1.75].map((px) => (
          <group key={px} position={[px, 0.72, 0.32]}>
            <mesh>
              <boxGeometry args={[0.07, 1.32, 0.07]} />
              <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.53, 0.05]}>
              <boxGeometry args={[0.14, 0.06, 0.24]} />
              <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        ))}

        {/* Two Actuated Control Valves on Gas Line */}
        <ActuatedValve position={[0.15, 1.25, 0.32]} />
        <ActuatedValve position={[1.25, 1.25, 0.32]} />

        {/* Glowing Cyan Gas Flow Pulse Indicators along Header */}
        <mesh ref={flowDot1} position={[-0.6, 1.25, 0.32]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
        <mesh ref={flowDot2} position={[0.2, 1.25, 0.32]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
        <mesh ref={flowDot3} position={[1.0, 1.25, 0.32]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color="#22d3ee" />
        </mesh>
      </group>

      {/* =======================================================
          ZONE 2: PLC CABINET & SCADA TELEMETRY DISPLAY (FRONT-LEFT)
          ======================================================= */}
      <group position={[-0.95, 0, 1.05]}>
        {/* Industrial PLC / MCC Control Panel Enclosure */}
        <group position={[-0.78, 0.78, -0.15]}>
          <mesh>
            <boxGeometry args={[0.76, 1.56, 0.48]} />
            <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.35} />
          </mesh>
          <mesh position={[0, 0, 0.25]}>
            <boxGeometry args={[0.66, 1.42, 0.02]} />
            <meshStandardMaterial color="#475569" metalness={0.65} roughness={0.35} />
          </mesh>
          <mesh position={[0.22, 0.08, 0.27]}>
            <boxGeometry args={[0.04, 0.18, 0.04]} />
            <meshStandardMaterial color="#ef4444" metalness={0.5} roughness={0.25} />
          </mesh>
          {/* Colour-coded Status Pilot Indicators */}
          {[
            { x: -0.18, color: "#22c55e" },
            { x: -0.06, color: "#22c55e" },
            { x: 0.06, color: "#f59e0b" },
            { x: 0.18, color: "#38bdf8" },
          ].map((led) => (
            <mesh key={led.x} position={[led.x, 0.56, 0.27]}>
              <sphereGeometry args={[0.025, 10, 10]} />
              <meshBasicMaterial color={led.color} />
            </mesh>
          ))}
        </group>

        {/* Operator SCADA / HMI Display Pedestal */}
        <group position={[0.15, 0, 0.08]}>
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[0.75, 0.08, 0.55]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.52, -0.05]}>
            <boxGeometry args={[0.14, 0.92, 0.12]} />
            <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.85, 0.08]} rotation={[0.2, 0, 0]}>
            <boxGeometry args={[0.85, 0.05, 0.34]} />
            <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.35} />
          </mesh>
          {/* Angled Wide Colour SCADA Display Screen */}
          <group position={[0, 1.18, -0.06]} rotation={[-0.18, 0, 0]}>
            <mesh>
              <boxGeometry args={[1.18, 0.72, 0.06]} />
              <meshStandardMaterial color="#0f172a" metalness={0.82} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0, 0.035]}>
              <planeGeometry args={[1.08, 0.62]} />
              <meshBasicMaterial map={scadaTexture} />
            </mesh>
          </group>
        </group>
      </group>

      {/* =======================================================
          ZONE 3: ROBOT CELL & AUTOMATED CONVEYOR LINE (RIGHT)
          ======================================================= */}
      <group position={[1.4, 0, 0.1]}>
        {/* Automated Roller Conveyor Track */}
        <group position={[0.55, 0.32, 0]}>
          <mesh>
            <boxGeometry args={[0.68, 0.14, 2.3]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.32} />
          </mesh>
          {[-0.9, 0, 0.9].map((cz) => (
            <mesh key={cz} position={[0, -0.18, cz]}>
              <boxGeometry args={[0.56, 0.28, 0.08]} />
              <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.35} />
            </mesh>
          ))}
          {[-0.95, -0.68, -0.41, -0.14, 0.14, 0.41, 0.68, 0.95].map((rz) => (
            <mesh key={rz} position={[0, 0.09, rz]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.03, 0.03, 0.58, 12]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
            </mesh>
          ))}
          {/* Vision Inspection Gantry Arch */}
          <group position={[0, 0.38, -0.15]}>
            <mesh position={[-0.36, 0, 0]}>
              <boxGeometry args={[0.05, 0.64, 0.06]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0.36, 0, 0]}>
              <boxGeometry args={[0.05, 0.64, 0.06]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.3, 0]}>
              <boxGeometry args={[0.78, 0.06, 0.1]} />
              <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <boxGeometry args={[0.14, 0.1, 0.12]} />
              <meshStandardMaterial color="#0ea5e9" metalness={0.75} roughness={0.2} />
            </mesh>
          </group>
          {/* Moving Workpiece on Conveyor */}
          <mesh ref={conveyorPart} position={[0, 0.2, 0]}>
            <boxGeometry args={[0.26, 0.16, 0.26]} />
            <meshStandardMaterial color="#38bdf8" metalness={0.65} roughness={0.25} />
          </mesh>
        </group>

        {/* 6-Axis Industrial Robot Arm (Industrial Orange & Graphite) */}
        <group position={[-0.35, 0, 0]}>
          <mesh position={[0, 0.12, 0]}>
            <cylinderGeometry args={[0.42, 0.48, 0.24, 24]} />
            <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
          </mesh>
          <group ref={robotWaist} position={[0, 0.24, 0]}>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.28, 0.32, 0.36, 20]} />
              <meshStandardMaterial color="#ea580c" metalness={0.55} roughness={0.28} />
            </mesh>
            <group ref={robotShoulder} position={[0, 0.4, 0]}>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.16, 0.16, 0.44, 18]} />
                <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
              </mesh>
              <mesh position={[0, 0.48, 0]}>
                <boxGeometry args={[0.18, 0.9, 0.22]} />
                <meshStandardMaterial color="#f97316" metalness={0.55} roughness={0.25} />
              </mesh>
              <group ref={robotElbow} position={[0, 0.92, 0]}>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <cylinderGeometry args={[0.13, 0.13, 0.34, 18]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.28} />
                </mesh>
                <mesh position={[0.4, 0.04, 0]} rotation={[0, 0, Math.PI / 2 - 0.1]}>
                  <cylinderGeometry args={[0.085, 0.11, 0.82, 16]} />
                  <meshStandardMaterial color="#f97316" metalness={0.55} roughness={0.25} />
                </mesh>
                {/* Wrist + Steel Parallel Gripper */}
                <group position={[0.8, 0.08, 0]} rotation={[0, 0, -Math.PI / 2]}>
                  <mesh>
                    <boxGeometry args={[0.2, 0.08, 0.12]} />
                    <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.25} />
                  </mesh>
                  <mesh position={[-0.07, 0.11, 0]}>
                    <boxGeometry args={[0.03, 0.14, 0.08]} />
                    <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
                  </mesh>
                  <mesh position={[0.07, 0.11, 0]}>
                    <boxGeometry args={[0.03, 0.14, 0.08]} />
                    <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.18} />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        </group>

        {/* Industrial Safety-Yellow Perimeter Guard Posts & Rails */}
        {[
          [-0.95, 1.25],
          [1.05, 1.25],
          [-0.95, -1.25],
          [1.05, -1.25],
        ].map(([gx, gz], i) => (
          <mesh key={i} position={[gx, 0.45, gz]}>
            <boxGeometry args={[0.05, 0.9, 0.05]} />
            <meshStandardMaterial color="#eab308" metalness={0.5} roughness={0.3} />
          </mesh>
        ))}
        <mesh position={[0.05, 0.86, 1.25]}>
          <boxGeometry args={[2.0, 0.03, 0.03]} />
          <meshStandardMaterial color="#eab308" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0.05, 0.86, -1.25]}>
          <boxGeometry args={[2.0, 0.03, 0.03]} />
          <meshStandardMaterial color="#eab308" metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

export default function HeroAutomationScene({
  view = "overview",
}: {
  view?: PlantFocusView;
}) {
  return (
    <div className="w-full h-full relative cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: CAMERA_PRESETS.overview.pos, fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[6, 9, 6]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-6, 4, -5]} intensity={1.1} color="#e2e8f0" />
        <pointLight position={[0, 4.5, 2]} intensity={1.3} color="#ffffff" />
        <IndustrialAutomationPlant />
        <CameraRig view={view} />
      </Canvas>
    </div>
  );
}
