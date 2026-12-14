"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Compass,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sun,
} from "lucide-react";
import MeetingHall360Scene, {
  type CameraPreset,
  type LightingPreset,
} from "@/components/MeetingHall360Scene";

const HOURLY_RATE = 10000;

const DURATION_OPTIONS = [
  { label: "1 Hour", hours: 1 },
  { label: "2 Hours", hours: 2 },
  { label: "3 Hours", hours: 3 },
  { label: "4 Hours (Half Day)", hours: 4 },
  { label: "8 Hours (Full Day)", hours: 8 },
] as const;

const VIEW_PRESETS: { id: CameraPreset; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "screen", label: "PPT Screen" },
  { id: "table", label: "Table & Mics" },
  { id: "ceiling", label: "Ceiling & AC" },
];

const LIGHTING_OPTIONS: { id: LightingPreset; label: string }[] = [
  { id: "daylight", label: "Daylight" },
  { id: "presentation", label: "Presentation" },
  { id: "evening", label: "Warm Evening" },
];

export default function MeetingHall360Viewer() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [lightingPreset, setLightingPreset] =
    useState<LightingPreset>("daylight");
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>("overview");
  const [resetSignal, setResetSignal] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedHours, setSelectedHours] = useState<number>(2);

  const handleReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleReset = () => {
    setCameraPreset("overview");
    setResetSignal((n) => n + 1);
  };

  const toggleFullscreen = async () => {
    if (!wrapperRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await wrapperRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fullscreen may be restricted in some embedded contexts
    }
  };

  const estimatedTotal = HOURLY_RATE * selectedHours;
  const formattedTotal = `₹${estimatedTotal.toLocaleString("en-IN")}`;

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-50 overflow-hidden bg-[#141312] text-[#FAF8F3]"
    >
      {/* Loading Overlay while Three.js initializes */}
      {!sceneReady && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-[#141312] px-6 text-center"
        >
          <div className="h-11 w-11 animate-spin rounded-full border-2 border-[#FAF8F3]/15 border-t-[#B99A5B]" />
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#FAF8F3]/80">
            Initializing 360° Meeting Hall
          </p>
          <p className="mt-1.5 text-[13px] text-[#FAF8F3]/50">
            Loading 20-seat architectural room, AV screen & lighting
          </p>
        </div>
      )}

      {/* Full-Screen 3D Three.js Canvas */}
      <MeetingHall360Scene
        lightingPreset={lightingPreset}
        cameraPreset={cameraPreset}
        resetSignal={resetSignal}
        onReady={handleReady}
      />

      {/* Top Floating Bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-6">
        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/meeting-rooms"
            className="inline-flex items-center gap-2 rounded-full border border-[#FAF8F3]/15 bg-[#171717]/80 px-4 py-2.5 text-[13px] font-semibold text-[#FAF8F3] backdrop-blur-xl transition-colors hover:border-[#B99A5B]"
          >
            <ArrowLeft className="h-4 w-4 text-[#B99A5B]" />
            <span>Back to Meeting Hall</span>
          </Link>

          <div className="hidden items-center gap-2.5 rounded-full border border-[#FAF8F3]/12 bg-[#171717]/75 px-4 py-2 backdrop-blur-xl md:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
            <span className="text-[12px] font-semibold tracking-[0.06em] text-[#FAF8F3]/90">
              ERA Executive Boardroom · 20 Seats · 360° 3D Tour
            </span>
          </div>
        </div>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F3]/15 bg-[#171717]/80 px-3.5 py-2.5 text-[12px] font-semibold text-[#FAF8F3] backdrop-blur-xl transition-colors hover:border-[#B99A5B]"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#B99A5B]" />
            <span>Reset View</span>
          </button>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#FAF8F3]/15 bg-[#171717]/80 px-3.5 py-2.5 text-[12px] font-semibold text-[#FAF8F3] backdrop-blur-xl transition-colors hover:border-[#B99A5B]"
          >
            {isFullscreen ? (
              <Minimize2 className="h-3.5 w-3.5 text-[#B99A5B]" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5 text-[#B99A5B]" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? "Exit" : "Fullscreen"}
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Floating Controls & Booking Panel */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col justify-between gap-4 p-4 sm:p-6 lg:flex-row lg:items-end">
        {/* Left: Viewpoint & Lighting Controls */}
        <div className="pointer-events-auto flex flex-col gap-2.5 rounded-3xl border border-[#FAF8F3]/12 bg-[#171717]/82 p-4 backdrop-blur-xl sm:max-w-lg">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
              <Compass className="h-3 w-3" />
              View
            </span>
            {VIEW_PRESETS.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => {
                  setCameraPreset(v.id);
                  setResetSignal((n) => n + 1);
                }}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  cameraPreset === v.id
                    ? "border-[#B99A5B] bg-[#B99A5B] text-[#171717]"
                    : "border-[#FAF8F3]/15 bg-[#FAF8F3]/5 text-[#FAF8F3]/80 hover:border-[#B99A5B]/60"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B99A5B]">
              <Sun className="h-3 w-3" />
              Light
            </span>
            {LIGHTING_OPTIONS.map((l) => (
              <button
                key={l.id}
                type="button"
                onClick={() => setLightingPreset(l.id)}
                className={`rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors ${
                  lightingPreset === l.id
                    ? "border-[#FAF8F3] bg-[#FAF8F3] text-[#171717]"
                    : "border-[#FAF8F3]/15 bg-[#FAF8F3]/5 text-[#FAF8F3]/80 hover:border-[#B99A5B]/60"
                }`}
              >
                {l.label}
              </button>
            ))}
          </div>

          <p className="text-[11px] text-[#FAF8F3]/55">
            Drag or swipe to rotate 360° · Scroll or pinch to zoom
          </p>
        </div>

        {/* Right: Fixed ₹10,000 / Hour Booking Panel */}
        <div className="pointer-events-auto w-full rounded-3xl border border-[#B99A5B]/35 bg-[#171717]/88 p-5 shadow-[0_18px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:w-auto sm:min-w-[340px]">
          <div className="flex items-baseline justify-between gap-4">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B99A5B]">
                Executive Meeting Hall
              </span>
              <p className="mt-0.5 text-[1.35rem] font-semibold text-[#FAF8F3]">
                ₹10,000{" "}
                <span className="text-[13px] font-normal text-[#FAF8F3]/65">
                  / Hour
                </span>
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3]/55">
                Est. Total
              </span>
              <p className="text-[1.15rem] font-semibold text-[#B99A5B]">
                {formattedTotal}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex items-center gap-2.5">
            <label
              htmlFor="hall-duration"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3]/70"
            >
              Duration
            </label>
            <select
              id="hall-duration"
              value={selectedHours}
              onChange={(e) => setSelectedHours(Number(e.target.value))}
              className="flex-1 rounded-full border border-[#FAF8F3]/18 bg-[#242220] px-3.5 py-2 text-[12px] font-medium text-[#FAF8F3] focus:border-[#B99A5B] focus:outline-none"
            >
              {DURATION_OPTIONS.map((opt) => (
                <option key={opt.hours} value={opt.hours}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <Link
            href={`/booking?space=${encodeURIComponent("The Glass Boardroom")}`}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#B99A5B] px-5 py-3 text-[13px] font-semibold text-[#171717] transition-colors hover:bg-[#c8aa6d]"
          >
            <span>Book This Hall</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
