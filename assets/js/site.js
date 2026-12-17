/* =========================================================
   Mindora marketing site — shared behaviour
   Edit CONFIG below; every page reads from it.
   ========================================================= */

const CONFIG = {
  // Portals — live on mindora.africa subdomains
  patientPortalUrl: "https://app.mindora.africa/",
  patientSignupUrl: "https://app.mindora.africa/",
  professionalPortalUrl: "https://pro.mindora.africa/",
  professionalJoinUrl: "https://pro.mindora.africa/",

  // Support WhatsApp (floating button on every page). Digits only, country code first.
  whatsappSupport: "254701034620",
  whatsappMessage: "Hello Mindora, I'd like to know more about booking a session.",

  // Mindora Stories on Substack — paste the publication URL when it exists
  // (e.g. "https://mindorastories.substack.com"). Empty = subscribe button hidden.
  substackUrl: "https://mindoraadmin.substack.com",

  // Contact form delivery (FormSubmit — no backend needed)
  contactRecipient: "info@mindora.africa",

  // Contact details shown in the footer and contact page
  phone: "+254 715 090 771",
  phoneHref: "tel:+254715090771",
  emails: ["info@mindora.africa"],
  address: ["Waiyaki Real Gardens", "Nairobi, Kenya"],

  // Social links — empty = icon hidden
  social: {
    linkedin: "https://www.linkedin.com/company/mindora-africa/",
    instagram: "https://www.instagram.com/mindoraltd",
    x: "https://x.com/mindoraltd",
    tiktok: "",
  },

  // Channels that are not live yet
  whatsappLive: false,
  ussdLive: false,
};

/* ---------- Icons ---------- */
const ICONS = {
  logo: `<img src="assets/images/logo-mark.png" alt="" class="h-9 w-auto" width="316" height="178">`,
  chevron: `<svg viewBox="0 0 20 20" aria-hidden="true" class="h-4 w-4"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-6 w-6"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  close: `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-6 w-6"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-5 w-5"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.7c0-1.36-.03-3.1-1.9-3.1-1.9 0-2.2 1.48-2.2 3v5.8H9z"/></svg>`,
  tiktok: `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-5 w-5"><path fill="currentColor" d="M16.6 3c.3 2.2 1.6 3.7 3.9 3.9v3.2c-1.4.1-2.7-.3-3.9-1v6.1c0 3.9-3.3 6.4-6.8 5.6-4.3-1-5.5-6.6-2.2-9.2 1.2-.9 2.6-1.3 4.1-1.1v3.3c-.4-.1-.8-.2-1.2-.1-1.5.2-2.4 1.6-2 3 .4 1.6 2.4 2.3 3.7 1.3.6-.5.9-1.2.9-2V3h3.5z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-5 w-5"><path fill="currentColor" d="M12 7.3A4.7 4.7 0 1012 16.7 4.7 4.7 0 0012 7.3zm0 7.7a3 3 0 110-6 3 3 0 010 6zm6-7.9a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0zM21 8.1c0-1.6-.4-3-1.6-4.1C18.3 2.8 16.9 2.5 15.3 2.4c-1.6-.1-5.1-.1-6.6 0-1.6.1-3 .4-4.1 1.6C3.4 5.1 3.1 6.5 3 8.1c-.1 1.6-.1 6.3 0 7.8.1 1.6.4 3 1.6 4.1 1.1 1.2 2.5 1.5 4.1 1.6 1.6.1 5.1.1 6.6 0 1.6-.1 3-.4 4.1-1.6 1.2-1.1 1.5-2.5 1.6-4.1.1-1.6.1-6.2 0-7.8zm-2 9.5a2.8 2.8 0 01-1.6 1.6c-1.1.4-3.7.3-5 .3s-3.9.1-5-.3a2.8 2.8 0 01-1.6-1.6c-.4-1.1-.3-3.7-.3-5s-.1-3.9.3-5A2.8 2.8 0 017.4 5.9c1.1-.4 3.7-.3 5-.3s3.9-.1 5 .3a2.8 2.8 0 011.6 1.6c.4 1.1.3 3.7.3 5s.1 3.9-.3 5z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-4 w-4"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
};

/* ---------- Navigation data ---------- */
const NAV = [
  {
    label: "For individuals",
    href: "services.html",
    children: [
      ["Individual therapy", "services.html#individual"],
      ["Couples & family", "services.html#couples-family"],
      ["Group therapy", "services.html#group"],
      ["Teen & youth", "services.html#teen-youth"],
    ],
  },
  {
    label: "For organizations",
    href: "organizations.html",
    children: [
      ["Employee assistance", "organizations.html#employee-assistance"],
      ["Wellness workshops", "organizations.html#workshops"],
      ["Manager training", "organizations.html#manager-training"],
    ],
  },
  { label: "How it works", href: "how-it-works.html" },
  ...(CONFIG.substackUrl ? [{ label: "Stories", href: CONFIG.substackUrl, external: true }] : []),
  { label: "About", href: "about.html" },
  { label: "Resources", href: "resources.html" },
];

const currentPage = location.pathname.split("/").pop() || "index.html";

/* ---------- Header ---------- */
function renderHeader() {
  const el = document.querySelector('[data-include="header"]');
  if (!el) return;

  const desktopItems = NAV.map((item, i) => {
    const active = currentPage === item.href ? "text-pine" : "text-ink/80";
    if (!item.children) {
      const ext = item.external ? ' target="_blank" rel="noopener"' : "";
      return `<li><a href="${item.href}"${ext} class="px-3 py-2 rounded-md hover:text-pine ${active}">${item.label}</a></li>`;
    }
    const links = item.children
      .map(([t, h]) => `<li><a href="${h}" class="block rounded-md px-3 py-2 hover:bg-mist">${t}</a></li>`)
      .join("");
    return `
      <li class="relative" data-menu>
        <button type="button" class="flex items-center gap-1 px-3 py-2 rounded-md hover:text-pine ${active}"
          aria-expanded="false" aria-controls="menu-${i}">${item.label}${ICONS.chevron}</button>
        <div id="menu-${i}" class="menu-panel absolute left-0 top-full mt-2 w-60 rounded-xl bg-white p-2 text-sm" hidden>
          <ul>${links}</ul>
          <a href="${item.href}" class="mt-1 block border-t border-sage/40 px-3 pt-3 pb-2 text-pine font-medium">See all</a>
        </div>
      </li>`;
  }).join("");

  const mobileItems = NAV.map((item) => {
    const kids = item.children
      ? `<ul class="mt-1 mb-3 ml-3 border-l border-sage/50 pl-3 text-ink/75">${item.children
          .map(([t, h]) => `<li><a href="${h}" class="block py-1.5">${t}</a></li>`)
          .join("")}</ul>`
      : "";
    const ext = item.external ? ' target="_blank" rel="noopener"' : "";
    return `<li><a href="${item.href}"${ext} class="block py-2 text-lg font-display">${item.label}</a>${kids}</li>`;
  }).join("");

  el.innerHTML = `
  <a href="#main" class="skip-link">Skip to content</a>
  <header class="sticky top-0 z-50 border-b border-sage/30 bg-mist/90 backdrop-blur">
    <div class="mx-auto flex max-w-site items-center justify-between px-5 py-3 lg:px-8">
      <a href="index.html" class="flex items-center gap-2.5" aria-label="Mindora home">
        ${ICONS.logo}<span class="font-display text-2xl font-bold tracking-tight text-pine">Mindora</span>
      </a>

      <nav aria-label="Main" class="hidden lg:block">
        <ul class="flex items-center text-[0.95rem]">${desktopItems}</ul>
      </nav>

      <div class="hidden items-center gap-2 lg:flex">
        <div class="relative" data-menu>
          <button type="button" class="flex items-center gap-1 rounded-full px-4 py-2 text-ink/80 hover:text-pine"
            aria-expanded="false" aria-controls="menu-signin">Sign in${ICONS.chevron}</button>
          <div id="menu-signin" class="menu-panel absolute right-0 top-full mt-2 w-64 rounded-xl bg-white p-2 text-sm" hidden>
            <a href="${CONFIG.patientPortalUrl}" class="block rounded-md px-3 py-2.5 hover:bg-mist">
              <span class="block font-medium text-ink">Patient portal</span>
              <span class="text-ink/60">Book, message and check in</span>
            </a>
            <a href="${CONFIG.professionalPortalUrl}" class="block rounded-md px-3 py-2.5 hover:bg-mist">
              <span class="block font-medium text-ink">Professional portal</span>
              <span class="text-ink/60">Manage clients and sessions</span>
            </a>
          </div>
        </div>
        <a href="contact.html" class="rounded-full bg-pine px-5 py-2.5 text-white hover:bg-ink">Get in touch</a>
      </div>

      <button type="button" class="rounded-md p-2 text-ink lg:hidden" aria-expanded="false" aria-controls="mobile-nav" data-mobile-toggle>
        <span class="sr-only">Open menu</span>${ICONS.menu}
      </button>
    </div>

    <div id="mobile-nav" class="border-t border-sage/30 bg-mist px-5 pb-8 pt-4 lg:hidden" hidden>
      <ul>${mobileItems}</ul>
      <div class="mt-4 grid gap-2">
        <a href="${CONFIG.patientPortalUrl}" class="rounded-full border border-pine px-5 py-3 text-center text-pine">Patient sign in</a>
        <a href="${CONFIG.professionalPortalUrl}" class="rounded-full border border-pine px-5 py-3 text-center text-pine">Professional sign in</a>
        <a href="contact.html" class="rounded-full bg-pine px-5 py-3 text-center text-white">Get in touch</a>
      </div>
      <div class="mt-6 flex gap-3 text-pine">${socialLinks().replaceAll("border-white/25", "border-pine/40").replaceAll("hover:bg-white/10", "hover:bg-white")}</div>
    </div>
  </header>`;
}

/* ---------- Footer ---------- */
const SOCIAL_NAMES = { linkedin: "LinkedIn", instagram: "Instagram", x: "X", tiktok: "TikTok" };

function socialLinks(extraClass = "") {
  return Object.entries(SOCIAL_NAMES)
    .filter(([key]) => CONFIG.social[key])
    .map(([key, name]) => {
      const url = CONFIG.social[key];
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Mindora on ${name}" title="Mindora on ${name}" class="grid h-10 w-10 place-items-center rounded-full border border-white/25 hover:bg-white/10 ${extraClass}">${ICONS[key]}</a>`;
    })
    .join("");
}

function renderFooter() {
  const el = document.querySelector('[data-include="footer"]');
  if (!el) return;
  const col = (title, links) => `
    <div>
      <h2 class="font-display text-lg text-white">${title}</h2>
      <ul class="mt-3 space-y-2 text-white/70">${links.map(([t, h]) => `<li><a href="${h}" class="hover:text-white">${t}</a></li>`).join("")}</ul>
    </div>`;

  el.innerHTML = `
  <footer class="bg-ink text-white">
    <div class="mx-auto max-w-site px-5 py-16 lg:px-8">
      <div class="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <a href="index.html" class="inline-block" aria-label="Mindora home"><img src="assets/images/logo-full-white.png" alt="Mindora" class="h-20 w-auto" width="316" height="238"></a>
          <p class="mt-4 font-display text-lg font-bold text-amber">Mental health before crisis.</p>
          <p class="mt-2 max-w-xs text-white/70">Calm, supportive care for your mental well-being.</p>
          <p class="mt-6"><a href="${CONFIG.phoneHref}" class="hover:underline">${CONFIG.phone}</a></p>
          <p class="mt-1 text-white/80">${CONFIG.emails.map((e) => `<a href="mailto:${e}" class="hover:underline">${e}</a>`).join("<br>")}</p>
          <p class="mt-3 text-white/60">${CONFIG.address.join("<br>")}</p>
          <p class="mt-6 text-sm text-white/60">Follow Mindora</p>
          <div class="mt-2 flex gap-3">${socialLinks()}</div>
        </div>
        <div class="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          ${col("Care", NAV[0].children)}
          ${col("Organizations", NAV[1].children)}
          ${col("Mindora", [["About", "about.html"], ["How it works", "how-it-works.html"], ...(CONFIG.substackUrl ? [["Mindora Stories", CONFIG.substackUrl]] : []), ["Get started", "get-started.html"], ["Contact", "contact.html"], ["Terms", "terms.html"], ["Privacy", "privacy.html"]])}
          ${col("Support", [["Crisis resources", "resources.html"], ["Patient portal", CONFIG.patientPortalUrl], ["Professional portal", CONFIG.professionalPortalUrl]])}
        </div>
      </div>

      <div class="mt-14 rounded-2xl border border-white/15 p-5 text-sm text-white/80">
        In immediate danger or crisis? Call <a href="tel:999" class="font-semibold text-white underline">999 or 112</a>,
        or the Kenya Red Cross on <a href="tel:1199" class="font-semibold text-white underline">1199</a> — free, 24 hours.
        Mindora is not an emergency service.
      </div>

      <div class="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
        <p>© <span data-year></span> Mindora Limited. All rights reserved.</p>
        <p>Mindora is not an emergency service.</p>
      </div>
    </div>
  </footer>`;
}

/* ---------- Menus (desktop dropdowns + mobile) ---------- */
function initMenus() {
  const menus = document.querySelectorAll("[data-menu]");
  const closeAll = (except) =>
    menus.forEach((m) => {
      if (m === except) return;
      m.querySelector("button").setAttribute("aria-expanded", "false");
      m.querySelector(".menu-panel").hidden = true;
    });

  menus.forEach((m) => {
    const btn = m.querySelector("button");
    const panel = m.querySelector(".menu-panel");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = btn.getAttribute("aria-expanded") === "true";
      closeAll(m);
      btn.setAttribute("aria-expanded", String(!open));
      panel.hidden = open;
    });
  });
  document.addEventListener("click", () => closeAll());
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());

  const toggle = document.querySelector("[data-mobile-toggle]");
  const mobile = document.getElementById("mobile-nav");
  if (toggle && mobile) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      mobile.hidden = open;
      toggle.innerHTML = `<span class="sr-only">${open ? "Open" : "Close"} menu</span>${open ? ICONS.menu : ICONS.close}`;
    });
  }

  document.querySelectorAll("[data-soon]").forEach((a) =>
    a.addEventListener("click", (e) => e.preventDefault())
  );
}

/* ---------- Portal links anywhere on the page ---------- */
function wirePortalLinks() {
  const map = {
    "patient-portal": CONFIG.patientPortalUrl,
    "patient-signup": CONFIG.patientSignupUrl,
    "pro-portal": CONFIG.professionalPortalUrl,
    "pro-join": CONFIG.professionalJoinUrl,
  };
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = map[a.dataset.link];
    if (url) a.href = url;
  });
  document.querySelectorAll("[data-social]").forEach((wrap) => (wrap.innerHTML = socialLinks()));
}

/* ---------- Photo fallback ---------- */
function initPhotos() {
  document.querySelectorAll(".photo img").forEach((img) => {
    const miss = () => img.classList.add("is-missing");
    if (img.complete && img.naturalWidth === 0) miss();
    img.addEventListener("error", miss);
  });
}

/* ---------- Breathing ring ---------- */
function initBreath() {
  const el = document.querySelector("[data-breath]");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let out = false;
  setInterval(() => {
    out = !out;
    el.classList.toggle("is-out", out);
  }, 5000);
}

/* ---------- Steps tabs ---------- */
function initSteps() {
  const root = document.querySelector("[data-steps]");
  if (!root) return;
  const tabs = [...root.querySelectorAll('[role="tab"]')];
  const panels = [...root.querySelectorAll('[role="tabpanel"]')];

  const select = (i, focus) => {
    tabs.forEach((t, j) => {
      t.setAttribute("aria-selected", String(i === j));
      t.tabIndex = i === j ? 0 : -1;
    });
    panels.forEach((p, j) => (p.hidden = i !== j));
    if (focus) tabs[i].focus();
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") select((i + 1) % tabs.length, true);
      if (e.key === "ArrowLeft") select((i - 1 + tabs.length) % tabs.length, true);
    });
  });
  select(0);
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  // Prefill topic from ?topic=organization etc.
  const topic = new URLSearchParams(location.search).get("topic");
  if (topic && form.topic) {
    const opt = [...form.topic.options].find((o) => o.value === topic);
    if (opt) form.topic.value = topic;
  }

  const status = form.querySelector("[data-status]");
  const button = form.querySelector('button[type="submit"]');
  const show = (msg, ok) => {
    status.textContent = msg;
    status.className = `text-sm ${ok ? "text-pine" : "text-red-700"}`;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    if (form._honey.value) return; // bot

    const data = Object.fromEntries(new FormData(form).entries());
    const topicLabel = form.topic.options[form.topic.selectedIndex].text;

    button.disabled = true;
    button.textContent = "Sending…";
    status.textContent = "";

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONFIG.contactRecipient}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone || "—",
          topic: topicLabel,
          message: data.message,
          _subject: `Mindora website: ${topicLabel} — ${data.name}`,
          _replyto: data.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === "false" || json.success === false) throw new Error(json.message || "Send failed");

      form.reset();
      show("Message sent. We'll reply by email within one working day.", true);
    } catch (err) {
      show(`Your message didn't send. Check your connection and try again, or email ${CONFIG.emails[0]}.`, false);
    } finally {
      button.disabled = false;
      button.textContent = "Send message";
    }
  });
}

/* ---------- WhatsApp support button ---------- */
function initWhatsApp() {
  if (!CONFIG.whatsappSupport) return;
  const a = document.createElement("a");
  a.href = `https://wa.me/${CONFIG.whatsappSupport}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  a.target = "_blank";
  a.rel = "noopener";
  a.className = "wa-float";
  a.setAttribute("aria-label", "Chat with Mindora support on WhatsApp");
  a.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" class="h-6 w-6"><path fill="currentColor" d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg><span>Chat with us</span>`;
  document.body.appendChild(a);
}

/* ---------- "Where do I start?" guide ---------- */
function initGuide() {
  const root = document.querySelector("[data-guide]");
  if (!root) return;
  const steps = [...root.querySelectorAll("[data-guide-step]")];
  const result = root.querySelector("[data-guide-result]");
  const answers = {};
  const show = (i) => steps.forEach((s, j) => (s.hidden = i !== j));

  const finish = () => {
    let html = "";
    if (answers.safety === "yes") {
      html = `<p class="font-display text-2xl">Please reach out for support right now.</p>
        <p class="mt-3 text-ink/80">You don't have to go through this alone. Call <a href="tel:999" class="font-semibold underline">999 or 112</a>, or the Kenya Red Cross on <a href="tel:1199" class="font-semibold underline">1199</a> (free, 24 hours). Befrienders Kenya: <a href="tel:+254722178177" class="font-semibold underline">+254 722 178 177</a> (weekdays 9am–5pm).</p>
        <p class="mt-3 text-ink/70">When you are safe, Mindora can connect you with a professional for ongoing support.</p>
        <a href="resources.html" class="mt-6 inline-block rounded-full bg-pine px-6 py-3 text-white hover:bg-ink">All support lines</a>`;
    } else {
      const heavy = answers.long === "months" || answers.impact === "a-lot";
      const substance = answers.topic === "substance";
      const lead = heavy
        ? "It sounds like this has been weighing on you for a while. Talking to a psychologist is a good next step."
        : "Starting early is the best time to start. A short conversation with a professional can help you understand what you're feeling.";
      const extra = substance
        ? `<p class="mt-3 text-ink/75">For alcohol or drug use, NACADA's free 24-hour helpline is <a href="tel:1192" class="font-semibold underline">1192</a>. Mindora's professionals can support you too, without judgment.</p>`
        : "";
      html = `<p class="font-display text-2xl">Your suggested next step</p>
        <p class="mt-3 text-ink/80">${lead}</p>${extra}
        <ol class="mt-5 space-y-2 text-ink/80">
          <li><span class="font-semibold">1.</span> Take the free screening (about 2 minutes, private).</li>
          <li><span class="font-semibold">2.</span> Choose a verified professional and book a time.</li>
          <li><span class="font-semibold">3.</span> Meet by video and pay by M-Pesa.</li>
        </ol>
        <div class="mt-6 flex flex-wrap gap-3">
          <a href="${CONFIG.patientSignupUrl}" class="rounded-full bg-pine px-6 py-3 text-white hover:bg-ink">Start the free screening</a>
          <button type="button" data-guide-restart class="rounded-full border border-pine px-6 py-3 text-pine hover:bg-white">Start again</button>
        </div>`;
    }
    result.innerHTML = html + `<p class="mt-6 text-xs text-ink/60">This guide is a signpost, not a diagnosis. Your answers stay in your browser and are not sent to anyone.</p>`;
    steps.forEach((s) => (s.hidden = true));
    result.hidden = false;
    const r = result.querySelector("[data-guide-restart]");
    if (r) r.addEventListener("click", () => { result.hidden = true; show(0); });
  };

  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-answer]");
    if (!b) return;
    const step = b.closest("[data-guide-step]");
    answers[step.dataset.guideStep] = b.dataset.answer;
    if (step.dataset.guideStep === "safety" && b.dataset.answer === "yes") return finish();
    const i = steps.indexOf(step);
    if (i < steps.length - 1) {
      show(i + 1);
      steps[i + 1].querySelector("button")?.focus();
    } else finish();
  });
  result.hidden = true;
  show(0);
}

/* ---------- Team plan calculator (organizations) ---------- */
function initTeamCalc() {
  const root = document.querySelector("[data-team-calc]");
  if (!root) return;
  const input = root.querySelector("input");
  const out = root.querySelector("[data-team-out]");
  const kes = (n) => "KES " + n.toLocaleString("en-KE");
  const PLANS = [
    { max: 30, price: 80000, sessions: 20, name: "Up to 30 staff" },
    { max: 50, price: 120000, sessions: 32, name: "31 to 50 staff" },
    { max: 100, price: 200000, sessions: 55, name: "51 to 100 staff" },
  ];
  const render = () => {
    const n = Math.max(1, Math.floor(Number(input.value) || 0));
    const plan = PLANS.find((p) => n <= p.max);
    if (!plan) {
      out.innerHTML = `<p class="font-display text-3xl">A tailored plan</p>
        <p class="mt-2 text-white/80">For teams of more than 100, we build a plan around your headcount, locations and needs.</p>`;
      return;
    }
    out.innerHTML = `<p class="text-sm text-amber">${plan.name}</p>
      <p class="mt-1 font-display text-4xl">${kes(plan.price)}<span class="text-lg text-white/70"> / month</span></p>
      <ul class="mt-4 space-y-1.5 text-white/85">
        <li>${plan.sessions} confidential sessions a month with licensed psychologists</li>
        <li>Unlimited private wellbeing check-ins for every staff member</li>
        <li>Monthly anonymous usage report — never names</li>
        <li>Extra sessions ${kes(4000)} each · online group session ${kes(25000)}</li>
      </ul>
      <p class="mt-4 text-sm text-white/60">Suggested minimum: 3 months.</p>`;
  };
  input.addEventListener("input", render);
  render();
}

/* ---------- Stories (Substack) ---------- */
function initStories() {
  document.querySelectorAll("[data-substack]").forEach((a) => {
    if (CONFIG.substackUrl) { a.href = CONFIG.substackUrl; a.hidden = false; }
    else a.hidden = true;
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  wirePortalLinks();
  initMenus();
  initPhotos();
  initBreath();
  initSteps();
  initContactForm();
  initGuide();
  initTeamCalc();
  initStories();
  initWhatsApp();
  document.querySelectorAll("[data-year]").forEach((y) => (y.textContent = new Date().getFullYear()));
  document.querySelectorAll("[data-contact-email]").forEach((n) => (n.innerHTML = CONFIG.emails.map((e) => `<a href="mailto:${e}" class="underline">${e}</a>`).join("<br>")));
});
