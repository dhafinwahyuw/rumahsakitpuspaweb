(function () {
  const SUPABASE_URL = "https://woedttoslrglqpyukgxn.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "$sbUrl=https://woedttoslrglqpyukgxn.supabase.co$sbKey=((Get-Clipboard-Raw)-replace[\r\n\t\s],).Trim()$targets=@(stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\code.html,stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\index.html,assets\supabase-auth.js)foreach($relin$targets){$p=Join-Path$PWD$relif(-not(Test-Path$p)){continue}$t=[System.IO.File]::ReadAllText($p,[System.Text.Encoding]::UTF8)$t=[regex]::Replace($t,SUPABASE_URL\s*=\s*[^]*,SUPABASE_URL=$sbUrl)$t=[regex]::Replace($t,SUPABASE_ANON_KEY\s*=\s*[^]*,SUPABASE_ANON_KEY=$sbKey)$t=[regex]::Replace($t,SUPABASE_PUBLISHABLE_KEY\s*=\s*[^]*,SUPABASE_PUBLISHABLE_KEY=`$sbKey`)[System.IO.File]::WriteAllText($p,$t,(New-ObjectSystem.Text.UTF8Encoding($false)))}"eyJ")) { throw "Clipboard bukan JWT anon key (eyJ...). Klik Copy di tab API Keys (Legacy) dulu." }  $sbUrl   = "https://woedttoslrglqpyukgxn.supabase.co" $folder  = "stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf" $files   = @("$folder\code.html", "$folder\index.html", ".\assets\supabase-auth.js") | Where-Object { Test-Path (function () {
  const SUPABASE_URL = "https://woedttoslrglqpyukgxn.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "$sbUrl=https://woedttoslrglqpyukgxn.supabase.co$sbKey=((Get-Clipboard-Raw)-replace[\r\n\t\s],).Trim()$targets=@(stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\code.html,stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\index.html,assets\supabase-auth.js)foreach($relin$targets){$p=Join-Path$PWD$relif(-not(Test-Path$p)){continue}$t=[System.IO.File]::ReadAllText($p,[System.Text.Encoding]::UTF8)$t=[regex]::Replace($t,SUPABASE_URL\s*=\s*[^]*,SUPABASE_URL=$sbUrl)$t=[regex]::Replace($t,SUPABASE_ANON_KEY\s*=\s*[^]*,SUPABASE_ANON_KEY=$sbKey)$t=[regex]::Replace($t,SUPABASE_PUBLISHABLE_KEY\s*=\s*[^]*,SUPABASE_PUBLISHABLE_KEY=`$sbKey`)[System.IO.File]::WriteAllText($p,$t,(New-ObjectSystem.Text.UTF8Encoding($false)))}";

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
 }  foreach ($f in $files) { $raw = [System.IO.File]::ReadAllText($f, [System.Text.Encoding]::UTF8) $raw = [regex]::Replace($raw, "const SUPABASE_ANON_KEY = '$sbUrl=https://woedttoslrglqpyukgxn.supabase.co$sbKey=((Get-Clipboard-Raw)-replace[\r\n\t\s],).Trim()$targets=@(stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\code.html,stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\index.html,assets\supabase-auth.js)foreach($relin$targets){$p=Join-Path$PWD$relif(-not(Test-Path$p)){continue}$t=[System.IO.File]::ReadAllText($p,[System.Text.Encoding]::UTF8)$t=[regex]::Replace($t,SUPABASE_URL\s*=\s*[^]*,SUPABASE_URL=$sbUrl)$t=[regex]::Replace($t,SUPABASE_ANON_KEY\s*=\s*[^]*,SUPABASE_ANON_KEY=$sbKey)$t=[regex]::Replace($t,SUPABASE_PUBLISHABLE_KEY\s*=\s*[^]*,SUPABASE_PUBLISHABLE_KEY=`$sbKey`)[System.IO.File]::WriteAllText($p,$t,(New-ObjectSystem.Text.UTF8Encoding($false)))}']*';", "const SUPABASE_ANON_KEY = '$sbUrl=https://woedttoslrglqpyukgxn.supabase.co$sbKey=((Get-Clipboard-Raw)-replace[\r\n\t\s],).Trim()$targets=@(stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\code.html,stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\index.html,assets\supabase-auth.js)foreach($relin$targets){$p=Join-Path$PWD$relif(-not(Test-Path$p)){continue}$t=[System.IO.File]::ReadAllText($p,[System.Text.Encoding]::UTF8)$t=[regex]::Replace($t,SUPABASE_URL\s*=\s*[^]*,SUPABASE_URL=$sbUrl)$t=[regex]::Replace($t,SUPABASE_ANON_KEY\s*=\s*[^]*,SUPABASE_ANON_KEY=$sbKey)$t=[regex]::Replace($t,SUPABASE_PUBLISHABLE_KEY\s*=\s*[^]*,SUPABASE_PUBLISHABLE_KEY=`$sbKey`)[System.IO.File]::WriteAllText($p,$t,(New-ObjectSystem.Text.UTF8Encoding($false)))}';") $raw = [regex]::Replace($raw, 'const SUPABASE_PUBLISHABLE_KEY = "$sbUrl=https://woedttoslrglqpyukgxn.supabase.co$sbKey=((Get-Clipboard-Raw)-replace[\r\n\t\s],).Trim()$targets=@(stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\code.html,stitch_rs_puspa_husada_redesign\rs_puspa_husada_portal_login_staf\index.html,assets\supabase-auth.js)foreach($relin$targets){$p=Join-Path$PWD$relif(-not(Test-Path$p)){continue}$t=[System.IO.File]::ReadAllText($p,[System.Text.Encoding]::UTF8)$t=[regex]::Replace($t,SUPABASE_URL\s*=\s*[^]*,SUPABASE_URL=$sbUrl)$t=[regex]::Replace($t,SUPABASE_ANON_KEY\s*=\s*[^]*,SUPABASE_ANON_KEY=$sbKey)$t=[regex]::Replace($t,SUPABASE_PUBLISHABLE_KEY\s*=\s*[^]*,SUPABASE_PUBLISHABLE_KEY=`$sbKey`)[System.IO.File]::WriteAllText($p,$t,(New-ObjectSystem.Text.UTF8Encoding($false)))}"]*";', "const SUPABASE_PUBLISHABLE_KEY = `"$k`";") $raw = $raw -replace 'https://YOUR_woedttoslrglqpyukgxn\.supabase\.co', $sbUrl [System.IO.File]::WriteAllText($f, $raw, [System.Text.Encoding]::UTF8) }  git add "$folder\code.html" "$folder\index.html" .\assets\supabase-auth.js git commit -m "fix: inject Supabase anon JWT key into login portal" git push";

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
