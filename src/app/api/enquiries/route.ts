import { NextRequest, NextResponse } from "next/server";
import { validateEnquiry, type EnquiryPayload } from "@/lib/enquiry";

/**
 * BACKEND INTEGRATION POINT:
 * Replace or extend this handler to persist enquiries in your database (e.g., PostgreSQL/Supabase),
 * send notification emails (e.g., Resend/SendGrid), or sync with your CRM/calendar system.
 * Note: This endpoint intentionally records an enquiry request rather than confirming live availability.
 */
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<EnquiryPayload>;

    const payload: EnquiryPayload = {
      type: body.type || "contact",
      name: String(body.name || ""),
      email: String(body.email || ""),
      phone: String(body.phone || ""),
      company: body.company ? String(body.company) : undefined,
      workspaceOrRoom: body.workspaceOrRoom
        ? String(body.workspaceOrRoom)
        : undefined,
      date: body.date ? String(body.date) : undefined,
      timeSlot: body.timeSlot ? String(body.timeSlot) : undefined,
      duration: body.duration ? String(body.duration) : undefined,
      teamSize: body.teamSize ? String(body.teamSize) : undefined,
      message: body.message ? String(body.message) : undefined,
    };

    const fieldErrors = validateEnquiry(payload);
    if (Object.keys(fieldErrors).length > 0) {
      return NextResponse.json(
        {
          ok: false,
          status: "validation_error",
          message: "Please correct the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const referenceId = `ERA-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    return NextResponse.json(
      {
        ok: true,
        status: "enquiry_received",
        referenceId,
        message:
          "Your enquiry has been received. Our workspace team will contact you to confirm availability and next steps.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        status: "server_error",
        message: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
