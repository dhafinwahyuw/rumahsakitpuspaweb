(function () {
  const SUPABASE_URL = 'https://woedttoslrglqpyukgxn.supabase.co';
  const SUPABASE_URL = 'https://woedttoslrglqpyukgxn.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = "";

  function loadSupabaseSdk() {
    return new Promise((resolve, reject) => {
      if (window.supabase && typeof window.supabase.createClient === "function") {
        resolve(window.supabase);
        return;
      }

      const existing = document.querySelector('script[data-supabase-sdk="true"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(window.supabase));
        existing.addEventListener("error", () => reject(new Error("Gagal memuat Supabase SDK.")));
        return;
      }

      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      script.async = true;
      script.dataset.supabaseSdk = "true";
      script.onload = () => resolve(window.supabase);
      script.onerror = () => reject(new Error("Gagal memuat Supabase SDK."));
      document.head.appendChild(script);
    });
  }

  async function getClient() {
    const sdk = await loadSupabaseSdk();
    if (!window.__puspaSupabaseClient) {
      window.__puspaSupabaseClient = sdk.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });
    }
    return window.__puspaSupabaseClient;
  }

  async function signInWithEmail(email, password) {
    const client = await getClient();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signUpWithEmail({ fullName, email, password }) {
    const client = await getClient();
    const redirectTo = `${window.location.origin}/`;
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: {
          full_name: fullName,
        },
      },
    });
    if (error) throw error;
    return data;
  }

  async function getCurrentProfile() {
    const client = await getClient();
    const { data: userRes, error: userErr } = await client.auth.getUser();
    if (userErr || !userRes?.user) return null;

    const { data: profile } = await client
      .from("profiles")
      .select("id, email, full_name, role, created_at")
      .eq("id", userRes.user.id)
      .maybeSingle();

    return { user: userRes.user, profile };
  }

  window.PuspaAuth = {
    getClient,
    signInWithEmail,
    signUpWithEmail,
    getCurrentProfile,
  };
})();

  function loadSupabaseSdk() {
    return new Promise((resolve, reject) => {
      if (window.supabase && typeof window.supabase.createClient === "function") {
        resolve(window.supabase);
        return;
      }

      const existing = document.querySelector('script[data-supabase-sdk="true"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(window.supabase));
        existing.addEventListener("error", () => reject(new Error("Gagal memuat Supabase SDK.")));
        return;
      }

      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
      script.async = true;
      script.dataset.supabaseSdk = "true";
      script.onload = () => resolve(window.supabase);
      script.onerror = () => reject(new Error("Gagal memuat Supabase SDK."));
      document.head.appendChild(script);
    });
  }

  async function getClient() {
    const sdk = await loadSupabaseSdk();
    if (!window.__puspaSupabaseClient) {
      window.__puspaSupabaseClient = sdk.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      });
    }
    return window.__puspaSupabaseClient;
  }

  async function signInWithEmail(email, password) {
    const client = await getClient();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  }

  async function signUpWithEmail({ fullName, email, password }) {
    const client = await getClient();
    const redirectTo = `${window.location.origin}/`;
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectTo,
        data: {
          full_name: fullName,
        },
      },
    });
    if (error) throw error;
    return data;
  }

  async function getCurrentProfile() {
    const client = await getClient();
    const { data: userRes, error: userErr } = await client.auth.getUser();
    if (userErr || !userRes?.user) return null;

    const { data: profile } = await client
      .from("profiles")
      .select("id, email, full_name, role, created_at")
      .eq("id", userRes.user.id)
      .maybeSingle();

    return { user: userRes.user, profile };
  }

  window.PuspaAuth = {
    getClient,
    signInWithEmail,
    signUpWithEmail,
    getCurrentProfile,
  };
})();
