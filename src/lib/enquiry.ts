export interface EnquiryPayload {
  type: "tour" | "booking" | "contact" | "workspace" | "meeting-room" | "event";
  name: string;
  email: string;
  phone: string;
  company?: string;
  workspaceOrRoom?: string;
  date?: string;
  timeSlot?: string;
  duration?: string;
  teamSize?: string;
  message?: string;
}

export interface EnquiryResponse {
  ok: boolean;
  status: "enquiry_received" | "validation_error" | "server_error";
  referenceId?: string;
  message: string;
  fieldErrors?: Record<string, string>;
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

export function validateEnquiry(
  payload: EnquiryPayload
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!payload.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!validateEmail(payload.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!payload.phone.trim()) {
    errors.phone = "Please enter your phone or WhatsApp number.";
  } else if (!validatePhone(payload.phone)) {
    errors.phone = "Please enter a valid phone number (8–15 digits).";
  }

  if (
    (payload.type === "tour" || payload.type === "booking") &&
    !payload.date?.trim()
  ) {
    errors.date = "Please select a preferred date.";
  }

  return errors;
}

export async function submitEnquiry(
  payload: EnquiryPayload
): Promise<EnquiryResponse> {
  const clientErrors = validateEnquiry(payload);
  if (Object.keys(clientErrors).length > 0) {
    return {
      ok: false,
      status: "validation_error",
      message: "Please review the highlighted fields before submitting.",
      fieldErrors: clientErrors,
    };
  }

  try {
    const res = await fetch("/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json()) as EnquiryResponse;
    if (!res.ok) {
      return {
        ok: false,
        status: data.status || "server_error",
        message:
          data.message ||
          "Unable to record your enquiry right now. Please try again or contact us directly.",
        fieldErrors: data.fieldErrors,
      };
    }

    return data;
  } catch {
    return {
      ok: false,
      status: "server_error",
      message:
        "Network error while sending your enquiry. Please check your connection and try again.",
    };
  }
}
