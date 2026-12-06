
"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { BUSINESS_INFO, buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const RATE_LIMIT_STORAGE_KEY = "murlidhar_enquiry_timestamps";
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const MAX_SUBMISSIONS_PER_WINDOW = 3;
const COOLDOWN_MS = 20 * 1000; // 20 seconds between submissions

function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F-\u009F\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function checkEnquiryRateLimit():
  | { allowed: true; cooldownSeconds: number }
  | { allowed: false; waitSeconds?: number; message: string } {
  const now = Date.now();
  let recentTimestamps: number[] = [];
  try {
    const raw = sessionStorage.getItem(RATE_LIMIT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        recentTimestamps = parsed.filter(
          (ts): ts is number =>
            typeof ts === "number" && now - ts < RATE_LIMIT_WINDOW_MS
        );
      }
    }
  } catch {
    recentTimestamps = [];
  }

  const lastSubmission = recentTimestamps[recentTimestamps.length - 1];
  if (lastSubmission && now - lastSubmission < COOLDOWN_MS) {
    const waitSec = Math.ceil((COOLDOWN_MS - (now - lastSubmission)) / 1000);
    return {
      allowed: false,
      waitSeconds: waitSec,
      message: `Please wait ${waitSec} seconds before sending another enquiry.`,
    };
  }

  if (recentTimestamps.length >= MAX_SUBMISSIONS_PER_WINDOW) {
    return {
      allowed: false,
      message:
        `You have reached the maximum of 3 enquiries in 5 minutes. Please call ${BUSINESS_INFO.phoneDisplay} directly or try again shortly.`,
    };
  }

  try {
    sessionStorage.setItem(
      RATE_LIMIT_STORAGE_KEY,
      JSON.stringify([...recentTimestamps, now])
    );
  } catch {
    // Ignore storage quota errors
  }

  return {
    allowed: true,
    cooldownSeconds: Math.ceil(COOLDOWN_MS / 1000),
  };
}

const contactSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(80, "Name is too long."),
  phoneNumber: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{10,15}$/, "Please enter a valid 10-digit phone number."),
  productInterest: z
    .string()
    .trim()
    .min(1, "Please select a product category or interest."),
  message: z
    .string()
    .trim()
    .min(5, "Please share brief details about your requirement.")
    .max(600, "Message must be 600 characters or fewer."),
  website: z.string().max(0).optional(), // Honeypot field
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactForm() {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [rateLimitMessage, setRateLimitMessage] = useState<string | null>(null);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);

  useEffect(() => {
    if (cooldownSeconds <= 0) return;
    const timer = setInterval(() => {
      setCooldownSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      customerName: "",
      phoneNumber: "",
      productInterest: "Plywood",
      message: "",
      website: "",
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    setRateLimitMessage(null);

    // Silently ignore automated bot submissions caught by honeypot
    if (data.website && data.website.length > 0) {
      return;
    }

    const rateCheck = checkEnquiryRateLimit();
    if (!rateCheck.allowed) {
      if (rateCheck.waitSeconds) {
        setCooldownSeconds(rateCheck.waitSeconds);
      }
      setRateLimitMessage(rateCheck.message);
      return;
    }

    const cleanName = sanitizeText(data.customerName);
    const cleanPhone = sanitizeText(data.phoneNumber);
    const cleanInterest = sanitizeText(data.productInterest);
    const cleanMessage = sanitizeText(data.message);

    setCooldownSeconds(rateCheck.cooldownSeconds);

    const formattedMessage = [
      `Hello Murlidhar Ply & Hardware,`,
      `Name: ${cleanName}`,
      `Phone: ${cleanPhone}`,
      `Product Interest: ${cleanInterest}`,
      `Enquiry: ${cleanMessage}`,
    ].join("\n");

    const url = buildWhatsAppUrl(formattedMessage);
    trackEvent("generate_lead", { category: cleanInterest });
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-[#ffffff] border border-[#e5e7eb] rounded-lg p-6 sm:p-8 space-y-6">
      <div>
        <span className="inline-block bg-[#f7f7f7] rounded-full px-3 py-1 text-xs font-medium text-[#121317]">
          WhatsApp Enquiry Form
        </span>
        <h2 className="mt-3 text-2xl sm:text-3xl font-[450] text-[#121317]">
          Send Your Requirement
        </h2>
        <p className="mt-2 text-sm text-[#121317]/70">
          Your enquiry will be formatted and opened directly in WhatsApp so our
          Kapadvanj team can respond promptly.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>
        <div>
          <label
            htmlFor="customerName"
            className="block text-sm font-medium text-[#121317] mb-2"
          >
            Customer Name
          </label>
          <input
            id="customerName"
            type="text"
            placeholder="e.g. Rajesh Patel"
            {...register("customerName")}
            className="w-full bg-[#ffffff] border border-[#e5e7eb] focus:border-[#121317] focus:outline-none rounded-full px-4 py-2.5 text-base text-[#121317] transition-colors"
          />
          {errors.customerName && (
            <p className="mt-1.5 text-xs text-[#d92d20]">
              {errors.customerName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-sm font-medium text-[#121317] mb-2"
          >
            Phone Number
          </label>
          <input
            id="phoneNumber"
            type="tel"
            placeholder="e.g. +91 98765 43210"
            {...register("phoneNumber")}
            className="w-full bg-[#ffffff] border border-[#e5e7eb] focus:border-[#121317] focus:outline-none rounded-full px-4 py-2.5 text-base text-[#121317] transition-colors"
          />
          {errors.phoneNumber && (
            <p className="mt-1.5 text-xs text-[#d92d20]">
              {errors.phoneNumber.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="productInterest"
            className="block text-sm font-medium text-[#121317] mb-2"
          >
            Product Interest
          </label>
          <select
            id="productInterest"
            {...register("productInterest")}
            className="w-full bg-[#ffffff] border border-[#e5e7eb] focus:border-[#121317] focus:outline-none rounded-full px-4 py-2.5 text-base text-[#121317] transition-colors"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.name}>
                {cat.name}
              </option>
            ))}
            <option value="Full Home / Bulk Project">
              Full Home / Bulk Project
            </option>
          </select>
          {errors.productInterest && (
            <p className="mt-1.5 text-xs text-[#d92d20]">
              {errors.productInterest.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-[#121317] mb-2"
          >
            Message / Material Details
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Share sheet thickness, approximate quantity, or hardware requirements..."
            {...register("message")}
            className="w-full bg-[#ffffff] border border-[#e5e7eb] focus:border-[#121317] focus:outline-none rounded-lg px-4 py-3 text-base text-[#121317] transition-colors resize-y"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-[#d92d20]">
              {errors.message.message}
            </p>
          )}
        </div>

        {rateLimitMessage && (
          <div
            role="alert"
            className="rounded-lg border border-[#d92d20]/25 bg-[#d92d20]/5 px-4 py-3 flex items-start gap-2.5 text-xs text-[#d92d20]"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{rateLimitMessage}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting || cooldownSeconds > 0}
          className="w-full inline-flex items-center justify-center gap-2.5 bg-[#121317] text-[#ffffff] hover:bg-[#121317]/90 rounded-full px-6 h-[47px] text-[17.5px] font-[450] transition-colors disabled:opacity-60"
        >
          <MessageCircle className="w-4 h-4" />
          <span>
            {cooldownSeconds > 0
              ? `Please wait (${cooldownSeconds}s)`
              : "Continue to WhatsApp"}
          </span>
        </button>
      </form>

      {submittedUrl && (
        <div className="bg-[#f7f7f7] border border-[#e5e7eb] rounded-lg p-4 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#121317] shrink-0 mt-0.5" />
          <div className="text-xs text-[#121317]/80 space-y-1.5">
            <p className="font-medium text-[#121317]">
              WhatsApp enquiry prepared.
            </p>
            <p>
              If WhatsApp did not open automatically,{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[#121317] font-medium"
              >
                click here to open WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
