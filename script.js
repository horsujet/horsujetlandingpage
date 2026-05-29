(() => {
  // ---- Supabase wiring (enable once you've set up the project) ------------
  // 1. Create a project at https://supabase.com
  // 2. Run the SQL in setup-supabase.sql in the SQL editor (creates the table + RLS policy).
  // 3. From Project Settings → API, copy "Project URL" and "anon public" key.
  // 4. Paste them below, then set USE_SUPABASE to true.
  const USE_SUPABASE = true;
  const SUPABASE_URL      = "https://aicwjxeurbzgvvjztilg.supabase.co";
  const SUPABASE_ANON_KEY = "sb_publishable_8jwd8-Yw2QNgx7Q7eAClWQ_RQPAi5AZ";
  // -------------------------------------------------------------------------

  const COUNTRIES = [
    // Europe francophone
    { iso: "FR", name: "France",              dial: "33",  flag: "🇫🇷" },
    { iso: "BE", name: "Belgium",             dial: "32",  flag: "🇧🇪" },
    { iso: "CH", name: "Switzerland",         dial: "41",  flag: "🇨🇭" },
    { iso: "LU", name: "Luxembourg",          dial: "352", flag: "🇱🇺" },
    { iso: "MC", name: "Monaco",              dial: "377", flag: "🇲🇨" },
    // Europe
    { iso: "ES", name: "Spain",               dial: "34",  flag: "🇪🇸" },
    { iso: "IT", name: "Italy",               dial: "39",  flag: "🇮🇹" },
    { iso: "DE", name: "Germany",             dial: "49",  flag: "🇩🇪" },
    { iso: "NL", name: "Netherlands",         dial: "31",  flag: "🇳🇱" },
    { iso: "PT", name: "Portugal",            dial: "351", flag: "🇵🇹" },
    { iso: "GB", name: "United Kingdom",      dial: "44",  flag: "🇬🇧" },
    { iso: "IE", name: "Ireland",             dial: "353", flag: "🇮🇪" },
    { iso: "AT", name: "Austria",             dial: "43",  flag: "🇦🇹" },
    { iso: "PL", name: "Poland",              dial: "48",  flag: "🇵🇱" },
    { iso: "SE", name: "Sweden",              dial: "46",  flag: "🇸🇪" },
    { iso: "NO", name: "Norway",              dial: "47",  flag: "🇳🇴" },
    { iso: "DK", name: "Denmark",             dial: "45",  flag: "🇩🇰" },
    { iso: "FI", name: "Finland",             dial: "358", flag: "🇫🇮" },
    { iso: "GR", name: "Greece",              dial: "30",  flag: "🇬🇷" },
    { iso: "CZ", name: "Czech Republic",      dial: "420", flag: "🇨🇿" },
    { iso: "HU", name: "Hungary",             dial: "36",  flag: "🇭🇺" },
    { iso: "RO", name: "Romania",             dial: "40",  flag: "🇷🇴" },
    { iso: "TR", name: "Turkey",              dial: "90",  flag: "🇹🇷" },
    { iso: "RU", name: "Russia",              dial: "7",   flag: "🇷🇺" },
    // Amérique
    { iso: "US", name: "United States",       dial: "1",   flag: "🇺🇸" },
    { iso: "CA", name: "Canada",              dial: "1",   flag: "🇨🇦" },
    { iso: "MX", name: "Mexico",              dial: "52",  flag: "🇲🇽" },
    { iso: "BR", name: "Brazil",              dial: "55",  flag: "🇧🇷" },
    { iso: "AR", name: "Argentina",           dial: "54",  flag: "🇦🇷" },
    { iso: "CO", name: "Colombia",            dial: "57",  flag: "🇨🇴" },
    { iso: "CL", name: "Chile",               dial: "56",  flag: "🇨🇱" },
    { iso: "PE", name: "Peru",                dial: "51",  flag: "🇵🇪" },
    // Afrique
    { iso: "MA", name: "Morocco",             dial: "212", flag: "🇲🇦" },
    { iso: "DZ", name: "Algeria",             dial: "213", flag: "🇩🇿" },
    { iso: "TN", name: "Tunisia",             dial: "216", flag: "🇹🇳" },
    { iso: "SN", name: "Senegal",             dial: "221", flag: "🇸🇳" },
    { iso: "CI", name: "Côte d'Ivoire",       dial: "225", flag: "🇨🇮" },
    { iso: "CM", name: "Cameroon",            dial: "237", flag: "🇨🇲" },
    { iso: "NG", name: "Nigeria",             dial: "234", flag: "🇳🇬" },
    { iso: "GH", name: "Ghana",               dial: "233", flag: "🇬🇭" },
    { iso: "EG", name: "Egypt",               dial: "20",  flag: "🇪🇬" },
    { iso: "ZA", name: "South Africa",        dial: "27",  flag: "🇿🇦" },
    { iso: "KE", name: "Kenya",               dial: "254", flag: "🇰🇪" },
    // Moyen-Orient
    { iso: "QA", name: "Qatar",               dial: "974", flag: "🇶🇦" },
    { iso: "AE", name: "UAE",                 dial: "971", flag: "🇦🇪" },
    { iso: "SA", name: "Saudi Arabia",        dial: "966", flag: "🇸🇦" },
    { iso: "KW", name: "Kuwait",              dial: "965", flag: "🇰🇼" },
    { iso: "BH", name: "Bahrain",             dial: "973", flag: "🇧🇭" },
    { iso: "OM", name: "Oman",                dial: "968", flag: "🇴🇲" },
    { iso: "JO", name: "Jordan",              dial: "962", flag: "🇯🇴" },
    { iso: "LB", name: "Lebanon",             dial: "961", flag: "🇱🇧" },
    { iso: "IL", name: "Israel",              dial: "972", flag: "🇮🇱" },
    // Asie
    { iso: "JP", name: "Japan",               dial: "81",  flag: "🇯🇵" },
    { iso: "CN", name: "China",               dial: "86",  flag: "🇨🇳" },
    { iso: "IN", name: "India",               dial: "91",  flag: "🇮🇳" },
    { iso: "KR", name: "South Korea",         dial: "82",  flag: "🇰🇷" },
    { iso: "SG", name: "Singapore",           dial: "65",  flag: "🇸🇬" },
    { iso: "TH", name: "Thailand",            dial: "66",  flag: "🇹🇭" },
    { iso: "VN", name: "Vietnam",             dial: "84",  flag: "🇻🇳" },
    { iso: "ID", name: "Indonesia",           dial: "62",  flag: "🇮🇩" },
    { iso: "MY", name: "Malaysia",            dial: "60",  flag: "🇲🇾" },
    { iso: "PH", name: "Philippines",         dial: "63",  flag: "🇵🇭" },
    { iso: "PK", name: "Pakistan",            dial: "92",  flag: "🇵🇰" },
    { iso: "BD", name: "Bangladesh",          dial: "880", flag: "🇧🇩" },
    // Océanie
    { iso: "AU", name: "Australia",           dial: "61",  flag: "🇦🇺" },
    { iso: "NZ", name: "New Zealand",         dial: "64",  flag: "🇳🇿" },
  ];

  const form        = document.getElementById("signup-form");
  const phoneEl     = document.getElementById("phone");
  const emailEl     = document.getElementById("email");
  const btn         = form.querySelector(".submit-btn");
  const status      = document.getElementById("status");
  const countryBtn  = document.getElementById("country-btn");
  const countryFlag = document.getElementById("country-flag");
  const countryDial = document.getElementById("country-dial");
  const panel       = document.getElementById("country-panel");

  let selected = COUNTRIES[0];

  // ---- Country selector ---------------------------------------------------
  const renderPanel = () => {
    panel.innerHTML = COUNTRIES.map((c) => `
      <div class="country-option" role="option" data-iso="${c.iso}" aria-selected="${c.iso === selected.iso}">
        <span class="flag">${c.flag}</span>
        <span class="name">${c.name}</span>
        <span class="dial">+${c.dial}</span>
        <span class="check" aria-hidden="true">✓</span>
      </div>
    `).join("");
  };

  const updateButton = () => {
    countryFlag.textContent = selected.flag;
    countryDial.textContent = "+" + selected.dial;
  };

  const setSelected = (iso) => {
    const found = COUNTRIES.find((c) => c.iso === iso);
    if (!found) return;
    selected = found;
    updateButton();
    renderPanel();
  };

  const openPanel  = () => { panel.hidden = false; countryBtn.setAttribute("aria-expanded", "true"); };
  const closePanel = () => { panel.hidden = true;  countryBtn.setAttribute("aria-expanded", "false"); };

  countryBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    panel.hidden ? openPanel() : closePanel();
  });

  panel.addEventListener("click", (e) => {
    const opt = e.target.closest(".country-option");
    if (!opt) return;
    setSelected(opt.dataset.iso);
    closePanel();
    phoneEl.focus();
  });

  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !countryBtn.contains(e.target)) {
      closePanel();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) closePanel();
  });

  renderPanel();
  updateButton();

  // ---- Validation + E.164 formatting -------------------------------------
  const setStatus = (msg, kind = "") => {
    status.textContent = msg;
    status.className = "status" + (kind ? " " + kind : "");
  };

  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  // Strip non-digits and the leading national-trunk "0" (used by FR/BE/DE/IT/ES/etc.).
  const normalizeLocal = (raw) => {
    let digits = raw.replace(/\D/g, "");
    if (digits.startsWith("0")) digits = digits.slice(1);
    return digits;
  };

  const isValidLocal = (raw) => {
    const d = normalizeLocal(raw);
    return d.length >= 6 && d.length <= 14;
  };

  const toE164 = (dial, raw) => "+" + dial + normalizeLocal(raw);

  // ---- Storage ------------------------------------------------------------
  const saveToSupabase = async ({ email, phone, country }) => {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/signups`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Prefer": "return=minimal",
      },
      body: JSON.stringify({ email, phone, country }),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Supabase ${res.status}: ${text}`);
    }
  };

  const saveLocally = ({ email, phone, country }) => {
    const key = "horsujet:signups";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    list.push({ email, phone, country, at: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(list));
    console.log("[horsujet] signup saved locally:", { email, phone, country });
    console.log("[horsujet] all contacts:", list);
  };

  // ---- Submit -------------------------------------------------------------
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = emailEl.value.trim();
    const rawPhone = phoneEl.value.trim();

    if (!isValidLocal(rawPhone)) {
      setStatus("Invalid phone number.", "error");
      phoneEl.focus();
      return;
    }
    if (!isEmail(email)) {
      setStatus("Invalid email address.", "error");
      emailEl.focus();
      return;
    }

    const phone   = toE164(selected.dial, rawPhone);
    const country = selected.iso;

    btn.disabled = true;
    setStatus("Sending…");

    try {
      if (USE_SUPABASE) {
        await saveToSupabase({ email, phone, country });
      } else {
        saveLocally({ email, phone, country });
      }
      setStatus("Thanks, you're on the list.", "success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("Something went wrong. Please try again.", "error");
    } finally {
      btn.disabled = false;
    }
  });

  // Resume the video on iOS if the system paused it (returning from background, etc.).
  const video = document.querySelector(".bg-video");
  if (video) {
    const tryPlay = () => video.play().catch(() => {});
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tryPlay();
    });
    document.addEventListener("touchstart", tryPlay, { once: true, passive: true });
  }
})();
