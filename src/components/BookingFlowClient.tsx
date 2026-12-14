"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { MEETING_ROOMS, WORKSPACES } from "@/data/workspaceData";
import { submitEnquiry, type EnquiryResponse } from "@/lib/enquiry";

const ALL_OPTIONS = [
  ...WORKSPACES.map((w) => ({ label: w.title, group: w.category })),
  ...MEETING_ROOMS.map((r) => ({ label: r.title, group: r.type })),
];

const TIME_SLOTS = [
  "Morning (9:30 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 4:00 PM)",
  "Late Afternoon (4:00 PM – 6:30 PM)",
];

const DURATIONS = ["1 Hour", "2 Hours", "Half Day", "Full Day", "Monthly Plan"];

export default function BookingFlowClient({
  initialSpace = "",
}: {
  initialSpace?: string;
}) {
  const defaultSelection =
    ALL_OPTIONS.find((o) => o.label === initialSpace)?.label ||
    ALL_OPTIONS[0].label;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedSpace, setSelectedSpace] = useState(defaultSelection);
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [duration, setDuration] = useState(DURATIONS[0]);
  const [teamSize, setTeamSize] = useState("1–4 people");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquiryResponse | null>(null);

  const goNextFromStep2 = () => {
    if (!date.trim()) {
      setErrors({ date: "Please choose a preferred date." });
      return;
    }
    setErrors({});
    setStep(3);
  };

  const handleConfirmSubmit = async () => {
    setSubmitting(true);
    setErrors({});
    const res = await submitEnquiry({
      type: "booking",
      name,
      email,
      phone,
      company: company || undefined,
      workspaceOrRoom: selectedSpace,
      date,
      timeSlot,
      duration,
      teamSize,
      message: notes || undefined,
    });
    setSubmitting(false);
    setResult(res);
    if (res.fieldErrors) {
      setErrors(res.fieldErrors);
      if (res.fieldErrors.name || res.fieldErrors.email || res.fieldErrors.phone) {
        setStep(3);
      }
      return;
    }
    if (res.ok) {
      setStep(4);
    }
  };

  if (step === 4 && result?.ok) {
    return (
      <div className="mx-auto max-w-2xl rounded-3xl border border-[#B99A5B]/50 bg-[#FAF8F3] p-8 text-center shadow-[0_14px_40px_rgba(23,23,23,0.06)] sm:p-12">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#171717] text-[#B99A5B]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h2 className="mt-6 text-[1.75rem] font-semibold tracking-[-0.02em] text-[#171717]">
          Booking Enquiry Recorded
        </h2>
        <p className="mt-3 text-[15px] leading-[1.7] text-[#171717]/78">
          {result.message}
        </p>
        {result.referenceId && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#171717]/12 bg-[#F5F1E8] px-4 py-1.5 text-[12px] font-semibold text-[#171717]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
            Reference: {result.referenceId}
          </div>
        )}

        <div className="mt-8 rounded-2xl border border-[#171717]/10 bg-[#F5F1E8]/70 p-5 text-left text-[13px] text-[#171717]/80">
          <p>
            <strong className="text-[#171717]">Space:</strong> {selectedSpace}
          </p>
          <p className="mt-1">
            <strong className="text-[#171717]">Preferred Date:</strong> {date} ·{" "}
            {timeSlot}
          </p>
          <p className="mt-1">
            <strong className="text-[#171717]">Duration & Group:</strong>{" "}
            {duration} · {teamSize}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[#171717] px-6 py-3 text-[13px] font-semibold text-[#F5F1E8]"
          >
            Return Home
          </Link>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setResult(null);
            }}
            className="rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-6 py-3 text-[13px] font-semibold text-[#171717]"
          >
            New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-6 shadow-[0_14px_40px_rgba(23,23,23,0.05)] sm:p-10">
      {/* Stepper */}
      <div className="mb-8 flex items-center justify-between gap-2 border-b border-[#171717]/10 pb-5">
        {[
          { num: 1, label: "Space" },
          { num: 2, label: "Schedule" },
          { num: 3, label: "Details & Review" },
        ].map((item) => (
          <div key={item.num} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
                step >= item.num
                  ? "bg-[#171717] text-[#F5F1E8]"
                  : "border border-[#171717]/15 bg-[#F5F1E8] text-[#171717]/55"
              }`}
            >
              {item.num}
            </span>
            <span
              className={`text-[13px] font-semibold ${
                step >= item.num ? "text-[#171717]" : "text-[#171717]/50"
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {result && !result.ok && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-2xl border border-red-900/20 bg-red-50/70 px-4 py-3 text-[13px] text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{result.message}</span>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-[1.35rem] font-semibold text-[#171717]">
              1. Select a Workspace or Meeting Room
            </h2>
            <p className="mt-1 text-[14px] text-[#171717]/70">
              Choose the space you would like to enquire about.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ALL_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSelectedSpace(opt.label)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  selectedSpace === opt.label
                    ? "border-[#171717] bg-[#171717] text-[#F5F1E8]"
                    : "border-[#171717]/12 bg-[#F5F1E8]/70 text-[#171717] hover:border-[#B99A5B]"
                }`}
              >
                <span
                  className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                    selectedSpace === opt.label
                      ? "text-[#B99A5B]"
                      : "text-[#171717]/55"
                  }`}
                >
                  {opt.group}
                </span>
                <span className="mt-1 block text-[15px] font-semibold">
                  {opt.label}
                </span>
              </button>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[13px] font-semibold text-[#F5F1E8]"
            >
              <span>Continue to Schedule</span>
              <ArrowRight className="h-4 w-4 text-[#B99A5B]" />
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-[1.35rem] font-semibold text-[#171717]">
              2. Preferred Date, Time & Group Size
            </h2>
            <p className="mt-1 text-[14px] text-[#171717]/70">
              Selected: <strong className="text-[#171717]">{selectedSpace}</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-date"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Preferred Date *
              </label>
              <input
                id="booking-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              />
              {errors.date && (
                <p className="mt-1 text-[12px] text-red-700">{errors.date}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-time"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Time Slot
              </label>
              <select
                id="booking-time"
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              >
                {TIME_SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-duration"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Duration
              </label>
              <select
                id="booking-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              >
                {DURATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="booking-team"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Estimated Team Size
              </label>
              <input
                id="booking-team"
                type="text"
                value={teamSize}
                onChange={(e) => setTeamSize(e.target.value)}
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-5 py-2.5 text-[13px] font-semibold text-[#171717]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              onClick={goNextFromStep2}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[13px] font-semibold text-[#F5F1E8]"
            >
              <span>Continue to Details</span>
              <ArrowRight className="h-4 w-4 text-[#B99A5B]" />
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <h2 className="text-[1.35rem] font-semibold text-[#171717]">
              3. Your Details & Enquiry Review
            </h2>
            <p className="mt-1 text-[14px] text-[#171717]/70">
              {selectedSpace} · {date} · {timeSlot} · {duration}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="booking-name"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Full Name *
              </label>
              <input
                id="booking-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              />
              {errors.name && (
                <p className="mt-1 text-[12px] text-red-700">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-email"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Email Address *
              </label>
              <input
                id="booking-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-[12px] text-red-700">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-phone"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              />
              {errors.phone && (
                <p className="mt-1 text-[12px] text-red-700">{errors.phone}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-company"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Company / Organization
              </label>
              <input
                id="booking-company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="booking-notes"
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Additional Notes
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Any specific setup or AV requests..."
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#171717]/10 pt-5">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-5 py-2.5 text-[13px] font-semibold text-[#171717]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirmSubmit}
              className="inline-flex items-center gap-2 rounded-full bg-[#171717] px-6 py-3 text-[13px] font-semibold text-[#F5F1E8] disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-[#B99A5B]" />
                  <span>Recording Enquiry...</span>
                </>
              ) : (
                <span>Confirm & Submit Enquiry</span>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
