"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  hasIntroRunInDocument,
  markIntroHandledInDocument,
} from "@/lib/introState";

type IntroStatus = "checking" | "playing" | "exiting" | "done";

export default function IntroOverlay() {
  const [status, setStatus] = useState<IntroStatus>("checking");

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const goldLineRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const markSeen = useCallback(() => {
    markIntroHandledInDocument();
  }, []);

  const finishImmediately = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    markSeen();
    setStatus("done");
  }, [markSeen]);

  const handleSkip = useCallback(() => {
    if (status === "exiting" || status === "done") return;

    if (timelineRef.current) {
      timelineRef.current.kill();
      timelineRef.current = null;
    }
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    markSeen();
    setStatus("exiting");

    const overlayEl = overlayRef.current;
    if (!overlayEl) {
      setStatus("done");
      return;
    }

    gsap.to(overlayEl, {
      opacity: 0,
      duration: 0.3,
      ease: "power2.out",
      onComplete: () => setStatus("done"),
    });
  }, [markSeen, status]);

  // Determine on mount whether intro should play for this document load
  useEffect(() => {
    const alreadyHandled = hasIntroRunInDocument();
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (alreadyHandled || prefersReducedMotion) {
      markSeen();
      setStatus("done");
      return;
    }

    setStatus("playing");
  }, [markSeen]);

  // Prevent background scrolling while intro is active
  useEffect(() => {
    if (status === "done") return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const blockScroll = (e: Event) => {
      if (e.cancelable) e.preventDefault();
    };

    window.addEventListener("wheel", blockScroll, { passive: false });
    window.addEventListener("touchmove", blockScroll, { passive: false });

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("wheel", blockScroll);
      window.removeEventListener("touchmove", blockScroll);
    };
  }, [status]);

  // Run GSAP "Enter Your Era" architectural door entrance sequence
  useEffect(() => {
    if (status !== "playing") return;

    const overlayEl = overlayRef.current;
    const backdropEl = backdropRef.current;
    const leftDoorEl = leftDoorRef.current;
    const rightDoorEl = rightDoorRef.current;
    const logoWrapEl = logoWrapRef.current;
    const eyebrowEl = eyebrowRef.current;
    const goldLineEl = goldLineRef.current;

    if (
      !overlayEl ||
      !backdropEl ||
      !leftDoorEl ||
      !rightDoorEl ||
      !logoWrapEl ||
      !eyebrowEl ||
      !goldLineEl
    ) {
      finishImmediately();
      return;
    }

    // Fail-safe timeout so homepage is never blocked if animation stalls
    safetyTimerRef.current = window.setTimeout(() => {
      finishImmediately();
    }, 4600);

    let ctx: gsap.Context | null = null;
    const rafId = window.requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        gsap.set(logoWrapEl, { opacity: 0, scale: 0.93 });
        gsap.set(eyebrowEl, { opacity: 0, y: 8 });
        gsap.set(goldLineEl, { scaleX: 0, opacity: 0 });
        gsap.set([leftDoorEl, rightDoorEl], { xPercent: 0 });
        gsap.set(backdropEl, { opacity: 1 });

        const tl = gsap.timeline({
          onComplete: () => {
            finishImmediately();
          },
        });
        timelineRef.current = tl;

        // 1. Center logo & architectural cue reveal
        tl.to(logoWrapEl, {
          opacity: 1,
          scale: 1,
          duration: 0.85,
          ease: "power3.out",
        })
          .to(
            goldLineEl,
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.6,
              ease: "power2.out",
            },
            "-=0.45"
          )
          .to(
            eyebrowEl,
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: "power2.out",
            },
            "-=0.4"
          )
          // 2. Composed pause before stepping through the workspace entrance
          .to({}, { duration: 0.45 })
          // 3. Glass workspace doors slide open smoothly + logo steps forward
          .to(
            leftDoorEl,
            {
              xPercent: -102,
              duration: 1.15,
              ease: "power3.inOut",
            },
            "open"
          )
          .to(
            rightDoorEl,
            {
              xPercent: 102,
              duration: 1.15,
              ease: "power3.inOut",
            },
            "open"
          )
          .to(
            [logoWrapEl, eyebrowEl, goldLineEl],
            {
              opacity: 0,
              scale: 1.04,
              duration: 0.65,
              ease: "power2.in",
            },
            "open+=0.15"
          )
          // 4. Smooth fade of warm backdrop into the live HeroSection
          .to(
            backdropEl,
            {
              opacity: 0,
              duration: 0.5,
              ease: "power2.out",
            },
            "-=0.35"
          );
      }, overlayEl);
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx?.revert();
      if (timelineRef.current) {
        timelineRef.current.kill();
        timelineRef.current = null;
      }
      if (safetyTimerRef.current !== null) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
    };
  }, [finishImmediately, status]);

  // Allow Escape key to skip intro cleanly
  useEffect(() => {
    if (status !== "playing") return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleSkip();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSkip, status]);

  if (status === "done") return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="ERA Workspace Entrance"
      className="fixed inset-0 z-[100] overflow-hidden select-none"
    >
      {/* Warm architectural backdrop that fades out as doors open */}
      <div
        ref={backdropRef}
        className="pointer-events-none absolute inset-0 bg-[#F5F1E8]"
      >
        {/* Subtle warm overhead architectural light */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_18%,rgba(250,248,243,0.95)_0%,rgba(245,241,232,0.75)_55%,rgba(237,231,218,0.65)_100%)]"
        />
        {/* Minimal architectural perimeter frame lines */}
        <div
          aria-hidden="true"
          className="absolute inset-4 rounded-3xl border border-[#171717]/[0.06] sm:inset-8"
        />
      </div>

      {/* Twin Architectural Glass Workspace Doors */}
      <div className="pointer-events-none absolute inset-0 flex">
        {/* Left Glass Door Panel */}
        <div
          ref={leftDoorRef}
          className="relative h-full w-1/2 overflow-hidden border-r border-[#171717]/15 bg-gradient-to-br from-[#FAF8F3]/85 via-[#F5F1E8]/72 to-[#EDE7DA]/78 shadow-[inset_-18px_0_40px_rgba(23,23,23,0.03)] backdrop-blur-sm"
        >
          {/* Subtle architectural mullion & muted gold trim */}
          <div className="absolute inset-y-8 left-6 w-px bg-[#171717]/[0.07] sm:left-12" />
          <div className="absolute inset-y-0 right-0 w-[2px] bg-gradient-to-b from-transparent via-[#B99A5B]/45 to-transparent" />
          {/* Brushed architectural door pull */}
          <div className="absolute right-4 top-1/2 h-24 w-1 -translate-y-1/2 rounded-full bg-[#171717]/25 sm:right-6 sm:h-32" />
        </div>

        {/* Right Glass Door Panel */}
        <div
          ref={rightDoorRef}
          className="relative h-full w-1/2 overflow-hidden border-l border-[#171717]/15 bg-gradient-to-bl from-[#FAF8F3]/85 via-[#F5F1E8]/72 to-[#EDE7DA]/78 shadow-[inset_18px_0_40px_rgba(23,23,23,0.03)] backdrop-blur-sm"
        >
          {/* Subtle architectural mullion & muted gold trim */}
          <div className="absolute inset-y-8 right-6 w-px bg-[#171717]/[0.07] sm:right-12" />
          <div className="absolute inset-y-0 left-0 w-[2px] bg-gradient-to-b from-transparent via-[#B99A5B]/45 to-transparent" />
          {/* Brushed architectural door pull */}
          <div className="absolute left-4 top-1/2 h-24 w-1 -translate-y-1/2 rounded-full bg-[#171717]/25 sm:left-6 sm:h-32" />
        </div>
      </div>

      {/* Center ERA Workspace Logo & Architectural Reveal */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center">
        <div
          ref={logoWrapRef}
          className={`flex flex-col items-center ${
            status === "checking" ? "opacity-0" : ""
          }`}
        >
          <div className="relative h-28 w-44 sm:h-36 sm:w-56 md:h-40 md:w-64">
            <Image
              src="/images/era-logo.png"
              alt="ERA Workspace"
              fill
              priority
              sizes="(max-width: 640px) 176px, (max-width: 768px) 224px, 256px"
              className="object-contain mix-blend-multiply"
            />
          </div>
        </div>

        <div
          ref={goldLineRef}
          aria-hidden="true"
          className={`mt-4 h-[1.5px] w-16 origin-center bg-[#B99A5B] ${
            status === "checking" ? "opacity-0" : ""
          }`}
        />

        <p
          ref={eyebrowRef}
          className={`mt-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#171717]/70 sm:text-[12px] ${
            status === "checking" ? "opacity-0" : ""
          }`}
        >
          Enter Your Era
        </p>
      </div>

      {/* Top-Right Glassmorphism Skip Intro Button */}
      <div className="fixed right-4 top-4 z-20 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={handleSkip}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#171717]/15 bg-[#FAF8F3]/82 px-4 py-2 text-[12.5px] font-semibold tracking-[0.04em] text-[#171717] shadow-[0_8px_24px_rgba(23,23,23,0.06)] backdrop-blur-md transition-all duration-200 hover:border-[#B99A5B] hover:bg-[#FAF8F3]"
        >
          <span>Skip Intro</span>
        </button>
      </div>
    </div>
  );
}
