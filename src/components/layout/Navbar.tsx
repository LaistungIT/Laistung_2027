"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Menu,
  Phone,
  X,
  Mail,
} from "lucide-react";
import { NAV_ITEMS, SITE_META } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-black/95 backdrop-blur-xl border-b border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.75)]"
          : "bg-gradient-to-b from-black/95 via-black/65 to-transparent"
      )}
    >
      {/* Top utility strip on desktop */}
      <div
        className={cn(
          "hidden lg:block border-b border-white/10 transition-all duration-300 overflow-hidden",
          scrolled ? "h-0 opacity-0 border-b-0" : "h-9 opacity-100"
        )}
      >
        <div className="max-w-[1400px] mx-auto px-6 h-full flex items-center justify-between text-xs text-neutral-300">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${SITE_META.primaryPhone.replace(/[^+\d]/g, "")}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-white" />
              <span>{SITE_META.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${SITE_META.emails.info}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-white" />
              <span>{SITE_META.emails.info}</span>
            </a>
          </div>
          <div className="flex items-center gap-5 text-[11px] uppercase tracking-wider text-neutral-400">
            <span>UK • UAE • Oman • India</span>
            <Link
              href="/experience-center"
              className="text-white hover:text-neutral-300 font-medium transition-colors"
            >
              National University Experience Center →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="Laistung Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/logo/logo.svg"
            alt="Laistung"
            className="h-5 sm:h-6 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            const hasChildren = Boolean(item.children?.length);

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "px-2.5 py-2 rounded-md text-[13px] font-medium tracking-wide flex items-center gap-1 transition-colors whitespace-nowrap",
                    active
                      ? "text-white bg-white/10"
                      : "text-neutral-300 hover:text-white hover:bg-white/5"
                  )}
                >
                  <span>{item.label}</span>
                  {hasChildren && (
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        openDropdown === item.label && "rotate-180"
                      )}
                    />
                  )}
                </Link>

                {active && (
                  <motion.div
                    layoutId="nav-active-indicator"
                    className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] laistung-gradient rounded-full"
                  />
                )}

                <AnimatePresence>
                  {hasChildren && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full pt-2 w-[540px] z-50"
                    >
                      <div className="bg-[#0a0a0a]/98 backdrop-blur-2xl border border-white/20 rounded-xl p-4 shadow-2xl grid grid-cols-2 gap-2">
                        {item.children!.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="group p-3 rounded-lg hover:bg-white/10 border border-transparent hover:border-white/15 transition-all"
                          >
                            <div className="text-sm font-semibold text-white group-hover:text-neutral-200 transition-colors flex items-center justify-between">
                              <span>{child.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </div>
                            {child.description && (
                              <p className="text-xs text-neutral-400 mt-1 line-clamp-2">
                                {child.description}
                              </p>
                            )}
                          </Link>
                        ))}
                        <div className="col-span-2 pt-2 mt-1 border-t border-white/15 flex justify-between items-center px-2">
                          <span className="text-xs text-neutral-400">
                            Explore full {item.label} portfolio
                          </span>
                          <Link
                            href={item.href}
                            className="text-xs font-semibold text-white hover:text-neutral-300 flex items-center gap-1"
                          >
                            View All <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs lg:text-sm font-semibold bg-white text-black hover:bg-neutral-200 transition-all"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            className="xl:hidden p-2 rounded-lg bg-white/10 text-white hover:bg-white/15 transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="xl:hidden bg-black/98 backdrop-blur-2xl border-b border-white/15 overflow-hidden"
          >
            <div className="max-h-[calc(100vh-4.5rem)] overflow-y-auto px-4 py-5 space-y-2">
              {NAV_ITEMS.map((item) => {
                const hasChildren = Boolean(item.children?.length);
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.href} className="border-b border-white/10 pb-2">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        className={cn(
                          "py-2 text-base font-medium",
                          isActive(item.href) ? "text-white underline underline-offset-4" : "text-neutral-300"
                        )}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpanded(expanded ? null : item.label)
                          }
                          className="p-2 text-neutral-300"
                          aria-label={`Toggle ${item.label} submenu`}
                        >
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 transition-transform",
                              expanded && "rotate-180"
                            )}
                          />
                        </button>
                      )}
                    </div>
                    {hasChildren && expanded && (
                      <div className="pl-3 pb-2 space-y-1.5">
                        {item.children!.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block py-1.5 text-sm text-neutral-300 hover:text-white"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="w-full py-3 rounded-lg text-center font-semibold text-white laistung-gradient"
                >
                  Get in Touch
                </Link>
                <div className="flex flex-wrap gap-4 text-xs text-neutral-400 pt-1">
                  <a href={`tel:${SITE_META.primaryPhone.replace(/[^+\d]/g, "")}`}>
                    {SITE_META.primaryPhone}
                  </a>
                  <a href={`mailto:${SITE_META.emails.info}`}>{SITE_META.emails.info}</a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
