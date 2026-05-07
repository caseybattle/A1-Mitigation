"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Clock3, FileCheck2, Phone, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import type { SiteContent } from "@/lib/site-content";

interface HeroSectionProps {
  content: SiteContent;
}

export function HeroSection({ content }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const videoY = useTransform(scrollYProgress, [0, 1], [0, -34]);

  useEffect(() => {
    if (reduceMotion) {
      videoRef.current?.pause();
    }
  }, [reduceMotion]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#070707] text-white"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(184,135,42,0.2),transparent_32%,rgba(23,121,166,0.12)_75%,transparent)]" />
      <div className="relative mx-auto grid min-h-[calc(100svh-69px)] max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:py-20">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-md border border-[#b8872a]/60 bg-[#b8872a]/12 px-3 py-2 text-xs font-black uppercase tracking-[0.22em] text-[#d9aa3f]">
            {content.hero.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-black leading-[0.98] text-white sm:text-6xl lg:text-7xl">
            {content.hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 sm:text-xl">
            {content.hero.subtitle}
          </p>
          <p className="mt-4 max-w-xl border-l-4 border-[#b8872a] pl-4 text-base font-bold italic text-[#f7d890]">
            {content.hero.tagline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={content.phoneHref}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-[#b41219] px-6 py-3 text-base font-black text-white shadow-xl shadow-black/30 transition hover:bg-[#941117] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
            >
              <Phone aria-hidden="true" className="size-5" />
              <span>
                <span className="block">{content.primaryCta}</span>
                <span className="block text-sm font-bold text-white/85">
                  {content.phoneDisplay}
                </span>
              </span>
            </a>
            <a
              href="#services"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-md border border-white/20 bg-white/8 px-6 py-3 text-base font-black text-white transition hover:border-[#d9aa3f] hover:text-[#f7d890] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d9aa3f]"
            >
              View Services
              <ArrowDown aria-hidden="true" className="size-5" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 text-sm font-bold text-white/82 sm:grid-cols-2">
            {content.trustBadges.slice(0, 4).map((badge) => (
              <div key={badge} className="flex items-center gap-2">
                <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-[#d9aa3f]" />
                {badge}
              </div>
            ))}
          </div>
        </div>

        <motion.div
          data-polish="hero-frame"
          className="relative min-h-[320px] overflow-hidden rounded-md border border-[#d9aa3f]/80 bg-black shadow-[0_30px_90px_rgba(0,0,0,0.48)] ring-1 ring-white/10 sm:min-h-[430px] lg:min-h-[540px]"
          style={{
            scale: videoScale,
            y: videoY,
          }}
        >
          <div className="absolute left-0 top-0 z-10 h-16 w-16 border-l-4 border-t-4 border-[#d9aa3f]" />
          <div className="absolute right-0 top-0 z-10 h-16 w-16 border-r-4 border-t-4 border-[#d9aa3f]" />
          <div className="absolute bottom-0 left-0 z-10 h-16 w-16 border-b-4 border-l-4 border-[#d9aa3f]" />
          <div className="absolute bottom-0 right-0 z-10 h-16 w-16 border-b-4 border-r-4 border-[#d9aa3f]" />
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={content.hero.posterSrc}
            aria-label="Restoration drying equipment operating in a water-damaged property"
          >
            <source src={content.hero.videoSrc} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.05),rgba(0,0,0,0.58))]" />
          <div className="absolute left-4 top-4 z-20 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-black/70 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-white backdrop-blur">
              <Clock3 aria-hidden="true" className="size-4 text-[#d9aa3f]" />
              24/7 Dispatch
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-black/70 px-3 py-2 text-xs font-black uppercase tracking-[0.14em] text-white backdrop-blur">
              <FileCheck2 aria-hidden="true" className="size-4 text-[#d9aa3f]" />
              Claim Docs
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-3 border-t border-white/10 bg-black/72 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#d9aa3f]">
                Emergency Mitigation
              </p>
              <p className="mt-1 text-sm font-semibold text-white/80">
                Water extraction, drying, cleanup, and restoration support.
              </p>
            </div>
            <p className="font-mono text-lg font-black text-white">{content.phoneDisplay}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
