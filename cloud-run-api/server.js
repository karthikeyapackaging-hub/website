/**
 * Karthikeya Packaging Technologies (KPT) - Google Cloud Run Dynamic API
 *
 * Security boundaries:
 * - Holds private server credentials (WEB3FORMS_ACCESS_KEY, ADMIN_NOTIFY_EMAIL)
 *   strictly in Cloud Run environment variables / Secret Manager — never in browser JS.
 * - Served behind Firebase Hosting /api/** rewrite on the same origin.
 */
"use strict";

const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();
const PORT = Number(process.env.PORT) || 8080;

// Cloud Run + Firebase Hosting sit behind Google proxies
app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "same-site" }
  })
);
app.use(express.json({ limit: "32kb" }));

// Allow same-origin Firebase Hosting calls and optional local/custom origins
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    const isLocalOrigin =
      origin.startsWith("http://localhost:") ||
      origin.startsWith("http://127.0.0.1:");
    const isFirebaseOrigin =
      /^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.(web\.app|firebaseapp\.com)$/i.test(origin);
    if (isLocalOrigin || isFirebaseOrigin || allowedOrigins.includes(origin)) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
      res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    }
  }
  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  return next();
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Too many requests. Please try again shortly." }
});

const quoteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: "Quotation limit reached. Please call +91 96522 21993 directly." }
});

app.use("/api", apiLimiter);

function cleanStr(val, maxLen) {
  return String(val == null ? "" : val).replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function cleanMessage(val, maxLen) {
  return String(val == null ? "" : val).trim().slice(0, maxLen);
}

app.get("/api/health", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({
    ok: true,
    service: "kpt-cloud-run-api",
    timestamp: new Date().toISOString()
  });
});

// Public client configuration (never exposes private secrets)
app.get("/api/config", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json({
    SUPABASE_URL: process.env.SUPABASE_URL || "",
    SUPABASE_PUBLISHABLE_KEY: process.env.SUPABASE_PUBLISHABLE_KEY || "",
    GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || ""
  });
});

// Server-side quotation alert dispatch (keeps WEB3FORMS_ACCESS_KEY private on Cloud Run)
app.post("/api/quote-notify", quoteLimiter, async (req, res) => {
  try {
    const body = req.body || {};
    const isE2ee = Boolean(body.isE2ee);
    const refId = cleanStr(body.refId, 40) || "KPT-WEB";
    const product = cleanStr(body.product, 180) || "Water Treatment Plant";
    const capacity = cleanStr(body.capacity, 120) || "Standard";
    const timestamp = cleanStr(body.timestamp, 64) || new Date().toISOString();

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY || "";
    const toEmail = process.env.ADMIN_NOTIFY_EMAIL || "karthikeyapackaging@gmail.com";

    if (!accessKey) {
      return res.status(503).json({
        ok: false,
        error: "Email relay not configured on Cloud Run (WEB3FORMS_ACCESS_KEY missing)."
      });
    }

    let subject;
    let textBody;

    if (isE2ee) {
      subject = `New E2EE Encrypted Quotation [Ref: ${refId}]`;
      textBody = [
        "NEW END-TO-END ENCRYPTED QUOTATION RECEIVED:",
        "------------------------------------------------",
        `• Reference ID: ${refId}`,
        `• Selected System: ${product}`,
        `• Capacity Range: ${capacity}`,
        `• Submission Timestamp: ${timestamp}`,
        "• Client Details: [RSA-OAEP + AES-256-GCM Encrypted]",
        "Open your Admin Portal and unlock the E2EE Vault to decrypt client contact details.",
        "------------------------------------------------"
      ].join("\n");
    } else {
      const name = cleanStr(body.name, 120);
      const phone = cleanStr(body.phone, 40);
      const email = cleanStr(body.email, 160) || "Not specified";
      const location = cleanStr(body.location, 160) || "India";
      const message = cleanMessage(body.message, 1500) || "No additional remarks";

      if (!name || !phone) {
        return res.status(400).json({
          ok: false,
          error: "Customer name and phone are required when E2EE is inactive."
        });
      }

      subject = `New Requirement Inquiry [Ref: ${refId}] from ${name}`;
      textBody = [
        "NEW CUSTOMER REQUIREMENT SUBMITTED VIA WEBSITE:",
        "------------------------------------------------",
        `• Reference ID: ${refId}`,
        `• Customer Name: ${name}`,
        `• Phone / WhatsApp: ${phone}`,
        `• Email: ${email}`,
        `• Selected Plant / System: ${product}`,
        `• Capacity Range: ${capacity}`,
        `• Plant Location: ${location}`,
        `• Requirement Note: ${message}`,
        `• Submission Timestamp: ${timestamp}`,
        "------------------------------------------------",
        "Karthikeya Packaging Technologies, Kakinada (A.P.)"
      ].join("\n");
    }

    const wfResp = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        access_key: accessKey,
        to_email: toEmail,
        from_name: "KPT Website Lead Engine",
        subject,
        message: textBody
      })
    });

    const wfData = await wfResp.json().catch(() => ({}));
    if (!wfResp.ok || wfData.success === false) {
      return res.status(502).json({
        ok: false,
        error: wfData.message || "Upstream email provider returned an error."
      });
    }

    return res.status(200).json({ ok: true, refId, e2ee: isE2ee });
  } catch (err) {
    console.error("quote-notify error:", err);
    return res.status(500).json({ ok: false, error: "Internal server error." });
  }
});

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "API route not found." });
});

app.listen(PORT, () => {
  console.log(`KPT Cloud Run API listening on port ${PORT}`);
});
