"use client";

import React, { useEffect } from "react";
import { BUSINESS_INFO, buildGeneralEnquiryUrl } from "@/lib/whatsapp";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Global error boundary caught:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          backgroundColor: "#ffffff",
          color: "#121317",
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
        }}
      >
        <main
          style={{
            maxWidth: "560px",
            width: "100%",
            textAlign: "center",
          }}
        >
          <span
            style={{
              display: "inline-block",
              backgroundColor: "#f7f7f7",
              border: "1px solid #e5e7eb",
              borderRadius: "9999px",
              padding: "6px 14px",
              fontSize: "12px",
              color: "#121317",
              marginBottom: "20px",
            }}
          >
            Murlidhar Ply &amp; Hardware · Kapadvanj
          </span>

          <h1
            style={{
              fontSize: "32px",
              lineHeight: "1.2",
              fontWeight: 500,
              margin: "0 0 14px",
              letterSpacing: "-0.02em",
            }}
          >
            We had a brief pause loading the site.
          </h1>

          <p
            style={{
              fontSize: "16px",
              lineHeight: "1.6",
              color: "rgba(18, 19, 23, 0.72)",
              margin: "0 0 28px",
            }}
          >
            Please try refreshing the page. If you need quick assistance with
            plywood, laminates, or hardware, our showroom team is available on
            WhatsApp or phone.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              justifyContent: "center",
            }}
          >
            <button
              type="button"
              onClick={() => retry()}
              style={{
                backgroundColor: "#121317",
                color: "#ffffff",
                border: "none",
                borderRadius: "9999px",
                padding: "12px 24px",
                fontSize: "15px",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Try Again
            </button>

            <a
              href={buildGeneralEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                backgroundColor: "#ffffff",
                color: "#121317",
                border: "1px solid #e5e7eb",
                borderRadius: "9999px",
                padding: "12px 24px",
                fontSize: "15px",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              WhatsApp Showroom
            </a>

            <a
              href={BUSINESS_INFO.phoneHref}
              style={{
                backgroundColor: "#ffffff",
                color: "#121317",
                border: "1px solid #e5e7eb",
                borderRadius: "9999px",
                padding: "12px 24px",
                fontSize: "15px",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
