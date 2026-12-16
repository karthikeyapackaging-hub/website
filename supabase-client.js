/**
 * Karthikeya Packaging Technologies (KPT) - Shared Supabase & Google Identity Services Client
 * Connected to live schema: public.profiles, public.custom_products,
 * public.customer_inquiries, and Storage bucket product-images.
 */
(function () {
  "use strict";

  const SUPABASE_URL = "https://ywdfcwaqjvmmdgmrcldc.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_0kNoWwMLgW9Y-A-6ARtoPA_8t_pwdRb";
  const ADMIN_EMAIL = "karthikeyapackaging@gmail.com";

  // Google Cloud OAuth 2.0 Web Client ID
  const GOOGLE_CLIENT_ID = "439217028795-n1pk1otknfdhqvsie5760374mad3i7dr.apps.googleusercontent.com";

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    console.warn("Supabase JS SDK not loaded; falling back to local mode.");
    return;
  }

  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  });

  window.supabaseClient = client;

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

  async function syncSessionToLocal(session) {
    if (!session || !session.user) {
      localStorage.removeItem("kpt_current_user");
      window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: null }));
      return null;
    }

    const user = session.user;
    const meta = user.user_metadata || {};
    const profile = await fetchProfile(user);

    let role = profile && profile.role ? profile.role : "customer";
    if (
      (user.app_metadata && user.app_metadata.role === "admin") ||
      (user.email || "").toLowerCase() === ADMIN_EMAIL
    ) {
      role = "admin";
    }

    const displayName =
      (profile && profile.full_name) ||
      meta.full_name ||
      meta.name ||
      (role === "admin" ? "Mr. A. Srinivasu (Proprietor)" : (user.email || "Client").split("@")[0]);

    const userSession = {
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

    localStorage.setItem("kpt_current_user", JSON.stringify(userSession));
    window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: userSession }));
    return userSession;
  }

  const readyPromise = client.auth
    .getSession()
    .then(({ data }) => syncSessionToLocal(data ? data.session : null))
    .catch(() => null);

  client.auth.onAuthStateChange((_event, session) => {
    syncSessionToLocal(session);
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
    const cachedUser = explicitUser || JSON.parse(localStorage.getItem("kpt_current_user") || "null");
    const entry = {
      session_id: sessionId,
      event_type: eventType === "login" ? "login" : "pageview",
      page_path: path + (window.location.search || ""),
      referrer: document.referrer || "Direct",
      device_info: summarizeDevice(),
      user_id: cachedUser && cachedUser.id ? cachedUser.id : null,
      user_email: cachedUser && cachedUser.email ? cachedUser.email : "",
      user_name: cachedUser && cachedUser.name ? cachedUser.name : "Guest Visitor",
      timestamp: new Date().toISOString()
    };

    try {
      const localVisits = JSON.parse(localStorage.getItem("kpt_site_visits_log") || "[]");
      localVisits.unshift(entry);
      localStorage.setItem("kpt_site_visits_log", JSON.stringify(localVisits.slice(0, 120)));
    } catch (_e) {}

    try {
      await client.from("site_visits").insert({
        session_id: entry.session_id,
        event_type: entry.event_type,
        page_path: entry.page_path,
        referrer: entry.referrer,
        device_info: entry.device_info,
        user_id: entry.user_id,
        user_email: entry.user_email,
        user_name: entry.user_name
      });
    } catch (_err) {
      // Table optional until SQL schema update is applied
    }
  }

  window.KPTAuth = {
    adminEmail: ADMIN_EMAIL,
    googleClientId: GOOGLE_CLIENT_ID,
    generateNoncePair: generateNoncePair,
    logVisit: logVisit,
    ready: () => readyPromise,
    getSession: async () => {
      const { data } = await client.auth.getSession();
      return data ? data.session : null;
    },
    getCurrentUser: async () => {
      await readyPromise;
      const { data } = await client.auth.getSession();
      return syncSessionToLocal(data ? data.session : null);
    },
    signInWithGoogleIdToken: async (idToken, rawNonce) => {
      const payload = { provider: "google", token: idToken };
      if (rawNonce) payload.nonce = rawNonce;
      const { data, error } = await client.auth.signInWithIdToken(payload);
      if (error) throw error;
      return syncSessionToLocal(data ? data.session : null);
    },
    signOut: async () => {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        try {
          window.google.accounts.id.disableAutoSelect();
        } catch (_err) {}
      }
      await client.auth.signOut();
      localStorage.removeItem("kpt_current_user");
      window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: null }));
    }
  };
})();
