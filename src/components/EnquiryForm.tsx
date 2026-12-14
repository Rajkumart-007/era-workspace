"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import {
  submitEnquiry,
  type EnquiryPayload,
  type EnquiryResponse,
} from "@/lib/enquiry";

interface EnquiryFormProps {
  type: EnquiryPayload["type"];
  title?: string;
  subtitle?: string;
  submitLabel?: string;
  defaultSpace?: string;
  spaceOptions?: string[];
  showDateAndTime?: boolean;
  showDuration?: boolean;
  durationOptions?: string[];
  showTeamSize?: boolean;
}

const TIME_SLOTS = [
  "Morning (9:30 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 4:00 PM)",
  "Late Afternoon (4:00 PM – 6:30 PM)",
];

export default function EnquiryForm({
  type,
  title = "Send an Enquiry",
  subtitle = "Share your requirements and our team will confirm availability and next steps.",
  submitLabel = "Submit Enquiry",
  defaultSpace = "",
  spaceOptions = [],
  showDateAndTime = false,
  showDuration = false,
  durationOptions = ["1 Hour", "2 Hours", "Half Day", "Full Day", "Monthly"],
  showTeamSize = false,
}: EnquiryFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [workspaceOrRoom, setWorkspaceOrRoom] = useState(
    defaultSpace || spaceOptions[0] || ""
  );
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[0]);
  const [duration, setDuration] = useState(durationOptions[0] || "");
  const [teamSize, setTeamSize] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<EnquiryResponse | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setResult(null);

    const response = await submitEnquiry({
      type,
      name,
      email,
      phone,
      company: company || undefined,
      workspaceOrRoom: workspaceOrRoom || undefined,
      date: showDateAndTime ? date : undefined,
      timeSlot: showDateAndTime ? timeSlot : undefined,
      duration: showDuration ? duration : undefined,
      teamSize: showTeamSize ? teamSize : undefined,
      message: message || undefined,
    });

    setSubmitting(false);
    setResult(response);
    if (response.fieldErrors) {
      setFieldErrors(response.fieldErrors);
    }
  };

  if (result?.ok) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[#B99A5B]/45 bg-[#FAF8F3] p-7 shadow-[0_12px_36px_rgba(23,23,23,0.06)] sm:p-9"
      >
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#171717] text-[#B99A5B]">
          <CheckCircle2 className="h-5 w-5" />
        </div>
        <h3 className="mt-5 text-[1.4rem] font-semibold tracking-[-0.02em] text-[#171717]">
          Enquiry Received
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.65] text-[#171717]/78">
          {result.message}
        </p>
        {result.referenceId && (
          <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#171717]/12 bg-[#F5F1E8] px-3.5 py-1.5 text-[12px] font-semibold text-[#171717]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99A5B]" />
            Reference: {result.referenceId}
          </div>
        )}
        <div className="mt-6">
          <button
            type="button"
            onClick={() => {
              setResult(null);
              setName("");
              setEmail("");
              setPhone("");
              setCompany("");
              setMessage("");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-[#171717]/15 bg-[#F5F1E8] px-5 py-2.5 text-[13px] font-semibold text-[#171717] transition-colors hover:border-[#B99A5B]"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#171717]/10 bg-[#FAF8F3] p-6 shadow-[0_12px_36px_rgba(23,23,23,0.05)] sm:p-8"
    >
      <div className="mb-6">
        <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-[#171717]">
          {title}
        </h3>
        <p className="mt-1.5 text-[14px] leading-[1.6] text-[#171717]/70">
          {subtitle}
        </p>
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${type}-name`}
            className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
          >
            Full Name *
          </label>
          <input
            id={`${type}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
          />
          {fieldErrors.name && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${type}-email`}
            className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
          >
            Email Address *
          </label>
          <input
            id={`${type}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${type}-phone`}
            className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
          >
            Phone / WhatsApp *
          </label>
          <input
            id={`${type}-phone`}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-[12px] text-red-700">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${type}-company`}
            className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
          >
            Company / Team Name
          </label>
          <input
            id={`${type}-company`}
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
          />
        </div>

        {spaceOptions.length > 0 && (
          <div className="sm:col-span-2">
            <label
              htmlFor={`${type}-space`}
              className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
            >
              Space / Solution Interest
            </label>
            <select
              id={`${type}-space`}
              value={workspaceOrRoom}
              onChange={(e) => setWorkspaceOrRoom(e.target.value)}
              className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
            >
              {spaceOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {showDateAndTime && (
          <>
            <div>
              <label
                htmlFor={`${type}-date`}
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Preferred Date *
              </label>
              <input
                id={`${type}-date`}
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
              />
              {fieldErrors.date && (
                <p className="mt-1 text-[12px] text-red-700">
                  {fieldErrors.date}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${type}-time`}
                className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
              >
                Preferred Time Slot
              </label>
              <select
                id={`${type}-time`}
                value={timeSlot}
                onChange={(e) => setTimeSlot(e.target.value)}
                className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
              >
                {TIME_SLOTS.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {showDuration && (
          <div>
            <label
              htmlFor={`${type}-duration`}
              className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
            >
              Duration
            </label>
            <select
              id={`${type}-duration`}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
            >
              {durationOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {showTeamSize && (
          <div>
            <label
              htmlFor={`${type}-team`}
              className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
            >
              Estimated Team / Group Size
            </label>
            <input
              id={`${type}-team`}
              type="text"
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              placeholder="e.g., 1–5 people"
              className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label
            htmlFor={`${type}-message`}
            className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.12em] text-[#171717]/75"
          >
            Requirements or Notes
          </label>
          <textarea
            id={`${type}-message`}
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your team size, preferred move-in timeline, or room setup..."
            className="w-full rounded-2xl border border-[#171717]/15 bg-[#F5F1E8]/60 px-4 py-3 text-[14px] text-[#171717] placeholder:text-[#171717]/40 focus:border-[#B99A5B] focus:bg-[#FAF8F3] focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-[#171717]/60">
          Submissions record an enquiry request; availability is confirmed by our team.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#171717] bg-[#171717] px-6 py-3 text-[14px] font-semibold text-[#F5F1E8] transition-all duration-300 hover:border-[#B99A5B] hover:bg-[#171717]/92 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-[#B99A5B]" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>{submitLabel}</span>
              <ArrowUpRight className="h-4 w-4 text-[#B99A5B]" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
