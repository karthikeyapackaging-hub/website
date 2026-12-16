/**
 * Karthikeya Packaging Technologies (KPT) - Shared Supabase Client
 * Connects static frontend pages to Supabase Auth, Postgres, and Storage.
 */
(function () {
  "use strict";

  const SUPABASE_URL = "https://ywdfcwaqjvmmdgmrcldc.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_0kNoWwMLgW9Y-A-6ARtoPA_8t_pwdRb";
  const ADMIN_EMAIL = "karthikeyapackaging@gmail.com";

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

  async function resolveRole(user) {
    if (!user) return null;
    if (user.app_metadata && user.app_metadata.role === "admin") {
      return "admin";
    }
    if ((user.email || "").toLowerCase() === ADMIN_EMAIL) {
      return "admin";
    }
    try {
      const { data } = await client
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .maybeSingle();
      if (data && data.role === "admin") {
        return "admin";
      }
    } catch (_err) {
      // profiles table optional until SQL schema is applied
    }
    return "public";
  }

  async function syncSessionToLocal(session) {
    if (!session || !session.user) {
      localStorage.removeItem("kpt_current_user");
      window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: null }));
      return null;
    }

    const user = session.user;
    const role = await resolveRole(user);
    const meta = user.user_metadata || {};
    const displayName =
      meta.full_name ||
      meta.name ||
      (role === "admin" ? "Mr. A. Srinivasu (Proprietor)" : (user.email || "Client").split("@")[0]);

    const userSession = {
      id: user.id,
      role: role,
      name: displayName,
      email: user.email || "",
      phone: meta.phone || "",
      authProvider: (user.app_metadata && user.app_metadata.provider) || "email",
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

  window.KPTAuth = {
    adminEmail: ADMIN_EMAIL,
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
    signOut: async () => {
      await client.auth.signOut();
      localStorage.removeItem("kpt_current_user");
      window.dispatchEvent(new CustomEvent("kpt-auth-changed", { detail: null }));
    }
  };
})();
