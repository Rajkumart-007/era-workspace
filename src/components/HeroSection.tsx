"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ArrowRight, ArrowUpRight, Rotate3d } from "lucide-react";

const TOTAL_FRAMES = 150;

type FrameSource = ImageBitmap | HTMLImageElement;

function getWebpFramePath(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/frames-webp/frame_${frameNumber}.webp`;
}

function getPngFramePath(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/frames/frame_${frameNumber}.png`;
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollHintRef = useRef<HTMLDivElement | null>(null);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const heroEl = heroRef.current;
    const canvas = canvasRef.current;
    if (!heroEl || !canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: false,
      desynchronized: true,
    });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const frames: (FrameSource | null)[] = new Array(TOTAL_FRAMES).fill(null);
    const loadedFlags: boolean[] = new Array(TOTAL_FRAMES).fill(false);
    const requestedFlags: boolean[] = new Array(TOTAL_FRAMES).fill(false);

    let currentFrame = 0;
    let lastDrawnFrame = -1;
    let rafId: number | null = null;
    let rafPending = false;
    let isDisposed = false;

    // Cached cover geometry to avoid per-frame math
    let viewWidth = 0;
    let viewHeight = 0;
    let coverW = 0;
    let coverH = 0;
    let coverX = 0;
    let coverY = 0;
    let sourceAspect = 16 / 9;

    const computeCoverGeometry = () => {
      if (viewWidth === 0 || viewHeight === 0) return;
      const canvasRatio = viewWidth / viewHeight;
      if (canvasRatio > sourceAspect) {
        coverW = viewWidth;
        coverH = viewWidth / sourceAspect;
        coverX = 0;
        coverY = (viewHeight - coverH) / 2;
      } else {
        coverH = viewHeight;
        coverW = viewHeight * sourceAspect;
        // Slightly favor right-side architectural framing on narrower screens
        coverX = (viewWidth - coverW) * 0.58;
        coverY = 0;
      }
    };

    const sizeCanvas = () => {
      const width = heroEl.clientWidth;
      const height = heroEl.clientHeight;
      if (width === 0 || height === 0) return;

      const isMobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

      viewWidth = width;
      viewHeight = height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      computeCoverGeometry();
      lastDrawnFrame = -1;
      scheduleDraw();
    };

    const findBestLoadedFrame = (targetIndex: number): number => {
      if (loadedFlags[targetIndex]) return targetIndex;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const prev = targetIndex - offset;
        if (prev >= 0 && loadedFlags[prev]) return prev;
        const next = targetIndex + offset;
        if (next < TOTAL_FRAMES && loadedFlags[next]) return next;
      }
      return -1;
    };

    const drawFrameImmediate = (index: number) => {
      const bestIndex = findBestLoadedFrame(index);
      if (bestIndex === -1 || bestIndex === lastDrawnFrame) return;

      const source = frames[bestIndex];
      if (!source || viewWidth === 0 || viewHeight === 0) return;

      ctx.drawImage(source, coverX, coverY, coverW, coverH);
      lastDrawnFrame = bestIndex;
    };

    const scheduleDraw = () => {
      if (rafPending || isDisposed) return;
      rafPending = true;
      rafId = requestAnimationFrame(() => {
        rafPending = false;
        if (!isDisposed) {
          drawFrameImmediate(currentFrame);
        }
      });
    };

    const storeDecodedFrame = (index: number, source: FrameSource) => {
      if (isDisposed) {
        if ("close" in source) source.close();
        return;
      }
      frames[index] = source;
      loadedFlags[index] = true;

      if (index === 0) {
        const w =
          source instanceof HTMLImageElement ? source.naturalWidth : source.width;
        const h =
          source instanceof HTMLImageElement ? source.naturalHeight : source.height;
        if (w > 0 && h > 0) {
          sourceAspect = w / h;
          computeCoverGeometry();
        }
        setFirstFrameReady(true);
      }

      if (index === currentFrame || lastDrawnFrame === -1) {
        scheduleDraw();
      }
    };

    const loadHtmlImageFallback = (index: number, src: string): Promise<void> =>
      new Promise((resolve) => {
        const img = new window.Image();
        img.decoding = "async";
        img.src = src;
        img.onload = async () => {
          if (isDisposed) {
            resolve();
            return;
          }
          try {
            if (typeof img.decode === "function") {
              await img.decode();
            }
          } catch {
            // Fallback to loaded image element directly
          }
          storeDecodedFrame(index, img);
          resolve();
        };
        img.onerror = () => resolve();
      });

    const loadAndDecodeFrame = async (index: number): Promise<void> => {
      if (isDisposed || loadedFlags[index]) return;
      const webpUrl = getWebpFramePath(index);

      if (typeof createImageBitmap === "function") {
        try {
          const res = await fetch(webpUrl);
          if (!res.ok) throw new Error("WebP fetch failed");
          const blob = await res.blob();
          if (isDisposed) return;
          const bitmap = await createImageBitmap(blob);
          storeDecodedFrame(index, bitmap);
          return;
        } catch {
          // Fall back to PNG HTMLImageElement if WebP fetch/decode fails
        }
      }

      await loadHtmlImageFallback(index, getPngFramePath(index));
    };

    // Controlled concurrency preloader that always picks the nearest unloaded frame to currentFrame
    const pickNextFrameIndex = (): number => {
      if (!requestedFlags[currentFrame]) return currentFrame;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const forward = currentFrame + offset;
        if (forward < TOTAL_FRAMES && !requestedFlags[forward]) return forward;
        const backward = currentFrame - offset;
        if (backward >= 0 && !requestedFlags[backward]) return backward;
      }
      return -1;
    };

    const maxConcurrent = window.innerWidth < 768 ? 3 : 4;
    let activeWorkers = 0;

    const pumpQueue = () => {
      if (isDisposed) return;
      while (activeWorkers < maxConcurrent) {
        const nextIdx = pickNextFrameIndex();
        if (nextIdx === -1) break;
        requestedFlags[nextIdx] = true;
        activeWorkers++;
        loadAndDecodeFrame(nextIdx).finally(() => {
          activeWorkers--;
          if (!isDisposed) pumpQueue();
        });
      }
    };

    // Priority-load frame 0 immediately, then start controlled background preloading
    requestedFlags[0] = true;
    loadAndDecodeFrame(0).finally(() => {
      if (!isDisposed && !prefersReducedMotion) {
        pumpQueue();
      }
    });

    sizeCanvas();
    const resizeObserver = new ResizeObserver(() => {
      sizeCanvas();
    });
    resizeObserver.observe(heroEl);

    if (prefersReducedMotion) {
      return () => {
        isDisposed = true;
        if (rafId !== null) cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        frames.forEach((f) => {
          if (f && "close" in f) f.close();
        });
      };
    }

    // Smooth scrolling with Lenis directly synchronized to ScrollTrigger (no stacked scrub delay)
    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.25,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const gsapCtx = gsap.context(() => {
      let isHoldingEnd = false;
      let holdCompleted = false;
      let holdTimerId: number | null = null;
      let touchStartY = 0;

      const clearHoldTimer = () => {
        if (holdTimerId !== null) {
          window.clearTimeout(holdTimerId);
          holdTimerId = null;
        }
      };

      const releaseHold = (markCompleted: boolean) => {
        clearHoldTimer();
        isHoldingEnd = false;
        if (markCompleted) holdCompleted = true;
        if (!isDisposed) {
          lenis.start();
        }
      };

      const onTouchStart = (e: TouchEvent) => {
        if (e.touches.length > 0) {
          touchStartY = e.touches[0].clientY;
        }
      };

      const onTouchMove = (e: TouchEvent) => {
        if (!isHoldingEnd || e.touches.length === 0) return;
        const deltaY = touchStartY - e.touches[0].clientY;
        // Ignore downward swipe (deltaY > 0); allow upward swipe to reverse immediately
        if (deltaY > 2) {
          if (e.cancelable) e.preventDefault();
        } else if (deltaY < -6) {
          releaseHold(false);
        }
      };

      const onWheel = (e: WheelEvent) => {
        if (!isHoldingEnd) return;
        // Ignore downward wheel/trackpad input; allow upward scroll to reverse immediately
        if (e.deltaY >= 0) {
          if (e.cancelable) e.preventDefault();
        } else {
          releaseHold(false);
        }
      };

      const onKeyDown = (e: KeyboardEvent) => {
        if (!isHoldingEnd) return;
        if (
          e.key === "ArrowDown" ||
          e.key === "PageDown" ||
          e.key === " " ||
          e.key === "End"
        ) {
          e.preventDefault();
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          releaseHold(false);
        }
      };

      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("keydown", onKeyDown);

      const triggerEndHold = (endScrollY: number) => {
        if (isHoldingEnd || holdCompleted || isDisposed) return;
        isHoldingEnd = true;

        // Ensure frame 0150 is rendered and hero stays pinned at the final frame
        currentFrame = TOTAL_FRAMES - 1;
        drawFrameImmediate(TOTAL_FRAMES - 1);
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(1)";
        }

        const holdScrollY = Math.max(0, endScrollY - 1);
        lenis.scrollTo(holdScrollY, { immediate: true, force: true });
        window.scrollTo(0, holdScrollY);
        lenis.stop();

        clearHoldTimer();
        holdTimerId = window.setTimeout(() => {
          releaseHold(true);
        }, 1000);
      };

      const st = ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: () => (window.innerWidth < 768 ? "+=1800" : "+=2800"),
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const targetFrame = Math.min(
            TOTAL_FRAMES - 1,
            Math.max(0, Math.round(self.progress * (TOTAL_FRAMES - 1)))
          );

          if (targetFrame !== currentFrame) {
            currentFrame = targetFrame;
            scheduleDraw();
          }

          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
          if (scrollHintRef.current) {
            scrollHintRef.current.style.opacity = String(
              Math.max(0, 1 - self.progress * 5)
            );
          }

          // Re-arm hold only after user scrolls meaningfully back into the sequence
          if (holdCompleted && self.progress < 0.95) {
            holdCompleted = false;
          }

          // Trigger 1-second hold once frame 0150 is reached while scrolling forward
          if (
            self.direction === 1 &&
            !holdCompleted &&
            !isHoldingEnd &&
            self.progress >= 0.996
          ) {
            triggerEndHold(self.end);
          }
        },
        onLeave: (self) => {
          // Catch rapid trackpad/wheel flings that jump past self.end in a single tick
          if (!holdCompleted && !isHoldingEnd) {
            triggerEndHold(self.end);
          }
        },
      });

      return () => {
        clearHoldTimer();
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("keydown", onKeyDown);
        st.kill();
      };
    }, heroEl);

    return () => {
      isDisposed = true;
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      gsapCtx.revert();
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      frames.forEach((f) => {
        if (f && "close" in f) f.close();
      });
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#F5F1E8]"
      aria-label="ERA Workspace Hero"
    >
      {/* Immediate first-frame fallback to eliminate any initial blank flash */}
      <Image
        src="/frames-webp/frame_0001.webp"
        alt="ERA Workspace architectural entrance"
        fill
        priority
        sizes="100vw"
        className={`pointer-events-none object-cover object-[58%_center] transition-opacity duration-300 ${
          firstFrameReady ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* High-DPI scroll-driven canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Subtle localized warm-cream scrim behind left-side text for crisp readability */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(245,241,232,0.68)_0%,rgba(245,241,232,0.44)_50%,rgba(245,241,232,0)_80%)] md:w-[56%] md:bg-[linear-gradient(90deg,rgba(245,241,232,0.74)_0%,rgba(245,241,232,0.38)_58%,rgba(245,241,232,0)_100%)] lg:w-[52%]"
      />

      {/* Minimal top edge feather under floating navbar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#F5F1E8]/22 to-transparent"
      />

      {/* Safe-area Hero Content Container */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1380px] flex-col justify-between px-5 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32 lg:px-12 lg:pt-36">
        <div className="my-auto max-w-[560px] lg:max-w-[600px]">
          {/* Subtle Architectural Eyebrow */}
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#171717]/10 bg-[#FAF8F3]/75 px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#171717]/80">
              ERA Workspace
            </span>
          </div>

          {/* Primary Display Heading */}
          <h1 className="text-[2.35rem] font-semibold leading-[1.06] tracking-[-0.03em] text-[#171717] sm:text-[3.35rem] lg:text-[4rem] xl:text-[4.35rem]">
            Your Space.
            <br />
            Your Ideas.
            <br />
            <span className="relative inline-block">
              Your Era.
              <span
                aria-hidden="true"
                className="mt-1 block h-[2px] w-14 bg-[#B99A5B]"
              />
            </span>
          </h1>

          {/* Supporting Copy */}
          <p className="mt-6 max-w-[490px] text-[15px] font-normal leading-[1.65] text-[#171717]/88 sm:text-[17px]">
            A modern workspace designed to help professionals, entrepreneurs and
            businesses work smarter, connect better and grow faster.
          </p>

          {/* Hero CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-9">
            <Link
              href="/workspace"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#171717] bg-[#171717] px-6 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-[#F5F1E8] shadow-[0_10px_28px_rgba(23,23,23,0.14)] transition-all duration-300 hover:border-[#B99A5B] hover:bg-[#171717]/95"
            >
              <span>Explore Workspace</span>
              <ArrowRight className="h-4 w-4 text-[#B99A5B] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/book-a-tour"
              className="group inline-flex items-center gap-2 rounded-full border border-[#171717]/20 bg-[#FAF8F3]/80 px-6 py-3.5 text-[14px] font-semibold tracking-[0.01em] text-[#171717] backdrop-blur-md transition-all duration-300 hover:border-[#B99A5B] hover:bg-[#FAF8F3]"
            >
              <span>Book a Tour</span>
              <ArrowUpRight className="h-4 w-4 text-[#171717]/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B99A5B]" />
            </Link>

            <Link
              href="/meeting-hall/360"
              className="group relative inline-flex items-center gap-3 rounded-full border border-[#B99A5B]/75 bg-[#FAF8F3]/88 py-2 pl-2.5 pr-5 text-[14px] font-semibold tracking-[0.01em] text-[#171717] shadow-[0_12px_34px_rgba(185,154,91,0.22)] backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] hover:border-[#B99A5B] hover:bg-[#FAF8F3] hover:shadow-[0_16px_42px_rgba(185,154,91,0.34)]"
            >
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#171717] text-[#B99A5B]">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border border-dashed border-[#B99A5B]/75 animate-[spin_9s_linear_infinite] motion-reduce:animate-none"
                />
                <Rotate3d className="relative h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
              </span>
              <span>Explore Our Meeting Hall in 360°</span>
              <ArrowUpRight className="h-4 w-4 text-[#B99A5B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Architectural Scroll Cue & Progress */}
        <div className="flex items-center justify-between gap-4 pt-4">
          <div
            ref={scrollHintRef}
            className="inline-flex items-center gap-3 rounded-full border border-[#171717]/10 bg-[#FAF8F3]/75 px-3.5 py-1.5 backdrop-blur-md transition-opacity duration-300"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717]/75">
              Scroll to step inside
            </span>
          </div>

          <div
            aria-hidden="true"
            className="flex items-center gap-3 rounded-full border border-[#171717]/10 bg-[#FAF8F3]/70 px-3.5 py-2 backdrop-blur-md"
          >
            <div className="h-[2px] w-20 overflow-hidden rounded-full bg-[#171717]/15 sm:w-28">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left scale-x-0 bg-[#B99A5B]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
