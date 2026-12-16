/**
 * Render Static Site Build Script
 * Reads Render Environment Variables (or local .env if present) and generates env-config.js.
 * Only allows safe public frontend keys to be written into browser output.
 */
const fs = require("fs");
const path = require("path");

const ALLOWED_KEYS = [
  "SUPABASE_URL",
  "SUPABASE_PUBLISHABLE_KEY",
  "GOOGLE_CLIENT_ID",
  "WEB3FORMS_ACCESS_KEY"
];

function loadDotEnv(filePath) {
  const parsed = {};
  if (!fs.existsSync(filePath)) return parsed;
  const raw = fs.readFileSync(filePath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex <= 0) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    parsed[key] = val;
  }
  return parsed;
}

const localEnv = loadDotEnv(path.join(__dirname, ".env"));
const output = {};

for (const key of ALLOWED_KEYS) {
  const val = process.env[key] || localEnv[key] || "";
  if (val) {
    output[key] = val;
  }
}

const content =
  "// Generated at build time by build-env.js\n" +
  "window.__KPT_ENV__ = " +
  JSON.stringify(output, null, 2) +
  ";\n";

fs.writeFileSync(path.join(__dirname, "env-config.js"), content, "utf8");
console.log("Generated env-config.js with keys:", Object.keys(output).join(", ") || "(defaults)");
