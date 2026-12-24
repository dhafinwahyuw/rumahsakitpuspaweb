(function () {
  const SUPABASE_URL = "https://woedttoslrglqpyukgxn.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_KIKAkAUqpxwqhoCgLBo_Sw_y87I4ofu";
  const DASHBOARD_PAGE = "/stitch_rs_puspa_husada_redesign/rs_puspa_husada_dasbor_pendaftaran_pasien/code.html";

  function getClient() {
    try {
      if (!window.supabase || typeof window.supabase.createClient !== "function") return null;
      window.__puspaClient = window.__puspaClient || window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
      return window.__puspaClient;
    } catch (_) {
      return null;
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const client = getClient();
    const form = document.querySelector("form");
    if (!client || !form) return;

    form.addEventListener("submit", async (e) => {
      const emailEl = form.querySelector('input[type="email"], input[name*="email" i], #email, #staff-email');
      const passEl = form.querySelector('input[type="password"], input[name*="password" i], #password, #staff-password');
      if (!emailEl || !passEl) return;

      e.preventDefault();
      try {
        const { error } = await client.auth.signInWithPassword({
          email: emailEl.value.trim(),
          password: passEl.value,
        });
        if (error) return alert(error.message || "Login gagal");
        window.location.assign(DASHBOARD_PAGE);
      } catch (_) {
        alert("Gagal terhubung ke Supabase");
      }
    });
  });
})();
