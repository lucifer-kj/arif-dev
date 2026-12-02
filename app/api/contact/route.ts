import { NextResponse } from "next/server";
import { personalData } from "@/lib/personal-data";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Simple in-memory rate limiting: map of IP -> timestamps array
const rateLimitMap = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = rateLimitMap.get(ip) || [];
  const validTimestamps = timestamps.filter((t) => now - t < WINDOW_MS);

  if (validTimestamps.length >= MAX_REQUESTS) {
    return true;
  }

  validTimestamps.push(now);
  rateLimitMap.set(ip, validTimestamps);
  return false;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "127.0.0.1";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          success: false,
          error: "Too many enquiries sent from this IP. Please wait a few minutes before trying again or contact directly via WhatsApp.",
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const {
      mode = "study",
      name = "",
      businessName = "",
      email,
      whatsapp = "",
      goal = "Brand & Systems Study",
      bottlenecks = [],
      service = "Brand & Systems Study",
      budget = "Need guidance",
      timeline = "Flexible",
      description = "",
      hp = "", // Honeypot field
    } = body;

    const isSignup = mode === "signup";

    // Honeypot check: Bots filling this hidden field get a silent 200 OK
    if (hp && typeof hp === "string" && hp.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Enquiry received successfully.",
      });
    }

    // Validation checks
    const errors: Record<string, string> = {};

    if (!isSignup) {
      if (!name || typeof name !== "string" || name.trim().length < 2) {
        errors.name = "Please provide your name (at least 2 characters).";
      } else if (name.trim().length > 100) {
        errors.name = "Name must be under 100 characters.";
      }
    } else if (name && typeof name === "string" && name.trim().length > 100) {
      errors.name = "Name must be under 100 characters.";
    }

    if (!email || typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
      errors.email = "Please provide a valid email address.";
    } else if (email.trim().length > 150) {
      errors.email = "Email must be under 150 characters.";
    }

    if (
      description &&
      typeof description === "string" &&
      description.trim().length > 3000
    ) {
      errors.description = "Note must be under 3000 characters.";
    }

    if (whatsapp && typeof whatsapp === "string" && whatsapp.trim().length > 30) {
      errors.whatsapp = "Phone number is too long.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Please correct the highlighted fields.",
          fieldErrors: errors,
        },
        { status: 400 }
      );
    }

    const bottleneckList = Array.isArray(bottlenecks)
      ? bottlenecks.filter((b): b is string => typeof b === "string" && b.trim().length > 0)
      : [];

    // Process valid submission (log to server console, optional webhook notification)
    const sanitizedData = {
      mode: isSignup ? "signup" : "study",
      name: typeof name === "string" && name.trim() ? name.trim() : "Subscriber",
      businessName: typeof businessName === "string" ? businessName.trim() : "",
      email: email.trim().toLowerCase(),
      whatsapp: typeof whatsapp === "string" ? whatsapp.trim() : "",
      goal: typeof goal === "string" ? goal.trim() : "",
      bottlenecks: bottleneckList,
      service: typeof service === "string" ? service.trim() : "",
      budget: typeof budget === "string" ? budget.trim() : "",
      timeline: typeof timeline === "string" ? timeline.trim() : "",
      description:
        typeof description === "string" && description.trim()
          ? description.trim()
          : isSignup
          ? "Quick Sign-Up: Workflow breakdowns & updates"
          : bottleneckList.join(", ") || "Brand & Systems Study request",
      submittedAt: new Date().toISOString(),
      ip,
    };

    console.log(
      `[${isSignup ? "QUICK SIGNUP" : "BRAND STUDY"}] from ${sanitizedData.name} <${sanitizedData.email}>: "${sanitizedData.description.slice(0, 100)}"`
    );

    // Send transactional email via Resend REST API when RESEND_API_KEY is configured
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const subject = isSignup
        ? `[Workflow Sign-Up] ${sanitizedData.email}`
        : `[Brand Study] ${sanitizedData.name} — ${sanitizedData.goal || "Consultation"}`;

      const html = `
        <h2>${isSignup ? "New Workflow Drops Sign-Up" : "New Brand &amp; Systems Study Request"}</h2>
        <p><strong>Name:</strong> ${escapeHtml(sanitizedData.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(sanitizedData.email)}</p>
        ${sanitizedData.whatsapp ? `<p><strong>WhatsApp / Phone:</strong> ${escapeHtml(sanitizedData.whatsapp)}</p>` : ""}
        ${!isSignup ? `<p><strong>Goal:</strong> ${escapeHtml(sanitizedData.goal)}</p>` : ""}
        ${sanitizedData.bottlenecks.length ? `<p><strong>Slowing Them Down:</strong> ${escapeHtml(sanitizedData.bottlenecks.join(", "))}</p>` : ""}
        <p><strong>Note:</strong> ${escapeHtml(sanitizedData.description)}</p>
        <p style="color:#666;font-size:12px;">Submitted at ${escapeHtml(sanitizedData.submittedAt)}</p>
      `;

      try {
        const emailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "Arif Portfolio <onboarding@resend.dev>",
            to: [personalData.email],
            reply_to: sanitizedData.email,
            subject,
            html,
          }),
          signal: AbortSignal.timeout(5000),
        });

        if (!emailRes.ok) {
          console.error("Resend email delivery error:", await emailRes.text());
        }
      } catch (err) {
        console.error("Resend request failed:", err);
      }
    }

    // Optional webhook forwarder if configured (e.g. n8n or Discord/Slack alert)
    const notificationWebhook = process.env.CONTACT_WEBHOOK_URL;
    if (notificationWebhook) {
      try {
        await fetch(notificationWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sanitizedData),
          signal: AbortSignal.timeout(4000),
        }).catch((err) => console.error("Webhook notification error:", err));
      } catch {
        // Non-blocking for the user
      }
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you! Your project enquiry has been safely received. I will review it and reply within 24 hours.",
    });
  } catch (error) {
    console.error("Unhandled contact API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please message directly on WhatsApp.",
      },
      { status: 500 }
    );
  }
}
