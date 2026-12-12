"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left laistung-gradient pointer-events-none"
      style={{ scaleX }}
    />
  );
}

export function DesktopCursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const [pos, setPos] = useState({ x: -300, y: -300, visible: false });

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((p) => ({ ...p, visible: false }));
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || !pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="hidden lg:block fixed pointer-events-none z-40 w-[340px] h-[340px] rounded-full transition-opacity duration-300"
      style={{
        left: pos.x - 170,
        top: pos.y - 170,
        background:
          "radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.03) 42%, transparent 72%)",
      }}
    />
  );
}

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const offset =
    direction === "up"
      ? { y: 28, x: 0 }
      : direction === "down"
      ? { y: -28, x: 0 }
      : direction === "left"
      ? { x: 32, y: 0 }
      : direction === "right"
      ? { x: -32, y: 0 }
      : { x: 0, y: 0 };

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MaskImageRevealProps {
  children: React.ReactNode;
  className?: string;
}

export function MaskImageReveal({ children, className = "" }: MaskImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(12% 0% 12% 0%)", scale: 1.04 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

export function ParallaxFrame({
  children,
  className = "",
  speed = 45,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full">
        {children}
      </motion.div>
    </div>
  );
}

export function AnimatedCounter({
  target,
  suffix = "",
  fallbackText,
}: {
  target?: number;
  suffix?: string;
  fallbackText: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(
    target !== undefined ? `0${suffix}` : fallbackText
  );

  useEffect(() => {
    if (!inView || target === undefined || shouldReduceMotion) {
      return;
    }

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: target,
      duration: 1.5,
      ease: "power2.out",
      onUpdate: () => {
        setDisplay(`${Math.round(obj.val)}${suffix}`);
      },
      onComplete: () => setDisplay(fallbackText),
    });

    return () => {
      tween.kill();
    };
  }, [inView, target, suffix, fallbackText, shouldReduceMotion]);

  const rendered =
    target === undefined || shouldReduceMotion ? fallbackText : display;

  return <span ref={ref}>{rendered}</span>;
}
