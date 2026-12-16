/**
 * Karthikeya Packaging Technologies (KPT) - Hardened Supabase & GIS Client
 * - Zero hardcoded admin credentials or admin emails in frontend JS.
 * - Auth session stored in tab-scoped sessionStorage (auto-clears on browser close).
 * - Client PII kept in private closure RAM (never written in plaintext to localStorage).
 */
(function () {
  "use strict";

  const KPT_ENV = window.__KPT_ENV__ || {};
  const SUPABASE_URL = KPT_ENV.SUPABASE_URL || "https://ywdfcwaqjvmmdgmrcldc.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = KPT_ENV.SUPABASE_PUBLISHABLE_KEY || "sb_publishable_0kNoWwMLgW9Y-A-6ARtoPA_8t_pwdRb";
  const GOOGLE_CLIENT_ID = KPT_ENV.GOOGLE_CLIENT_ID || "439217028795-n1pk1otknfdhqvsie5760374mad3i7dr.apps.googleusercontent.com";

  // Scrub any legacy plaintext PII keys from localStorage
  try {
    ["kpt_current_user", "kpt_site_visits_log", "kpt_customer_inquiries"].forEach((k) => {
      localStorage.removeItem(k);
    });
    // Also remove old Supabase localStorage tokens if migrating to sessionStorage
    Object.keys(localStorage).forEach((k) => {
      if (k.startsWith("sb-") && k.endsWith("-auth-token")) {
        localStorage.removeItem(k);
      }
    });
  } catch (_e) {}

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.warn("Supabase JS SDK not loaded.");
    return;
  }

  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: window.sessionStorage,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });

  window.supabaseClient = client;

  // Private in-memory session state (not exposed as raw localStorage)
  let memoryUser = null;

  async function generateNoncePair() {
    const bytes = new Uint8Array(24);
    window.crypto.getRandomValues(bytes);
    const rawNonce = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    const encoded = new TextEncoder().encode(rawNonce);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", encoded);
    const hashedNonce = Array.from(new Uint8Array(hashBuffer), (b) => b.toString(16).padStart(2, "0")).join("");
    return { rawNonce, hashedNonce };
  }

  async function fetchProfile(user) {
    if (!user) return null;
    try {
      const { data, error } = await client
        .from("profiles")
        .select("id, email, full_name, phone, company, role, provider")
        .eq("id", user.id)
        .maybeSingle();
      if (!error && data) return data;
    } catch (_err) {}
    return null;
  }

  async function syncSessionToMemory(session) {
    if (!session || !session.user) {
      memoryUser = null;
      window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: null }));
      return null;
    }

    const user = session.user;
    const meta = user.user_metadata || {};
    const profile = await fetchProfile(user);

    let role = profile && profile.role ? profile.role : "customer";
    if (user.app_metadata && user.app_metadata.role === "admin") {
      role = "admin";
    }

    const displayName =
      (profile && profile.full_name) ||
      meta.full_name ||
      meta.name ||
      (user.email || "Client").split("@")[0];

    memoryUser = {
      id: user.id,
      role: role,
      name: displayName,
      email: (profile && profile.email) || user.email || "",
      phone: (profile && profile.phone) || meta.phone || "",
      company: (profile && profile.company) || meta.company || "",
      avatarUrl: meta.avatar_url || meta.picture || "",
      authProvider: (profile && profile.provider) || (user.app_metadata && user.app_metadata.provider) || "email",
      loginTime: new Date().toISOString()
    };

    window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: { role: memoryUser.role, name: memoryUser.name } }));
    return memoryUser;
  }

  const readyPromise = client.auth
    .getSession()
    .then(({ data }) => syncSessionToMemory(data ? data.session : null))
    .catch(() => null);

  client.auth.onAuthStateChange((_event, session) => {
    syncSessionToMemory(session);
  });

  function getOrCreateVisitorSessionId() {
    let sid = sessionStorage.getItem("kpt_visitor_sid");
    if (!sid) {
      const bytes = new Uint8Array(12);
      window.crypto.getRandomValues(bytes);
      sid = "vis_" + Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      sessionStorage.setItem("kpt_visitor_sid", sid);
    }
    return sid;
  }

  function summarizeDevice() {
    const ua = navigator.userAgent || "";
    const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
    const browser = /Edg\//i.test(ua) ? "Edge"
      : /Chrome\//i.test(ua) ? "Chrome"
      : /Firefox\//i.test(ua) ? "Firefox"
      : /Safari\//i.test(ua) ? "Safari"
      : "Browser";
    const os = /Windows/i.test(ua) ? "Windows"
      : /Android/i.test(ua) ? "Android"
      : /iPhone|iPad/i.test(ua) ? "iOS"
      : /Mac/i.test(ua) ? "macOS"
      : "Linux";
    return (isMobile ? "Mobile" : "Desktop") + " · " + browser + " (" + os + ")";
  }

  async function logVisit(eventType, explicitUser) {
    const path = window.location.pathname || "/";
    if (path.endsWith("/admin.html") || path === "admin.html") return;

    const sessionId = getOrCreateVisitorSessionId();
    const active = explicitUser || memoryUser;
    try {
      await client.from("site_visits").insert({
        session_id: sessionId,
        event_type: eventType === "login" ? "login" : "pageview",
        page_path: path + (window.location.search || ""),
        referrer: document.referrer || "Direct",
        device_info: summarizeDevice(),
        user_id: active && active.id ? active.id : null,
        user_email: active && active.email ? active.email : "",
        user_name: active && active.name ? active.name : "Guest Visitor"
      });
    } catch (_err) {}
  }

  window.KPTAuth = {
    googleClientId: GOOGLE_CLIENT_ID,
    generateNoncePair: generateNoncePair,
    logVisit: logVisit,
    ready: () => readyPromise,
    getCachedUser: () => (memoryUser ? { ...memoryUser } : null),
    getSession: async () => {
      const { data } = await client.auth.getSession();
      return data ? data.session : null;
    },
    getCurrentUser: async () => {
      await readyPromise;
      const { data } = await client.auth.getSession();
      return syncSessionToMemory(data ? data.session : null);
    },
    signInWithGoogleIdToken: async (idToken, rawNonce) => {
      const payload = { provider: "google", token: idToken };
      if (rawNonce) payload.nonce = rawNonce;
      const { data, error } = await client.auth.signInWithIdToken(payload);
      if (error) throw error;
      return syncSessionToMemory(data ? data.session : null);
    },
    signOut: async () => {
      if (window.KPTCrypto && typeof window.KPTCrypto.lockVault === "function") {
        window.KPTCrypto.lockVault();
      }
      if (window.google && window.google.accounts && window.google.accounts.id) {
        try {
          window.google.accounts.id.disableAutoSelect();
        } catch (_err) {}
      }
      await client.auth.signOut();
      memoryUser = null;
      window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: null }));
    }
  };
})();
