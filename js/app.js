/* Builds every page from js/data.js. You rarely need to edit this file. */
const S = window.SITE;
const $ = (sel) => document.querySelector(sel);
const list = (items) => `<ul class="ticks">${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
const heading = (title, intro = "") => `<div class="heading"><h2>${title}</h2>${intro ? `<p>${intro}</p>` : ""}</div>`;
const param = (key) => new URLSearchParams(location.search).get(key);
const wa = `https://wa.me/${S.whatsapp}`;

/* Shows a picture, and hides the box neatly if the file is missing. */
const picture = (src, alt) => `<img src="${src}" alt="${alt}" loading="lazy" onerror="this.remove()">`;
const iconMarkup = (key) => {
  const icons = {
    "App Development": '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/></svg>',
    "Web Development": '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.7 5.5 3.7 9S14.5 18.5 12 21M12 3c-2.5 2.5-3.7 5.5-3.7 9S9.5 18.5 12 21"/></svg>',
    "AMC & Reliability": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 20 6v5.7c0 4.6-3.2 8.2-8 9.8-4.8-1.6-8-5.2-8-9.8V6l8-3.5Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></svg>',
    "health-wellness": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.7A4 4 0 0 1 19 11c0 5.6-7 10-7 10Z"/><path d="M7.5 12h2l1.1-2.2 2.1 4.3 1.2-2.1h2.6"/></svg>',
    "education": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2.5 8.5 9.5-5 9.5 5-9.5 5-9.5-5Z"/><path d="M6.5 10.5v5.2c2.8 2.3 7.2 2.3 10 0v-5.2M21.5 9v6"/></svg>',
    "retail-commerce": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16l-1.5 12h-13L4 8Z"/><path d="M8 8a4 4 0 0 1 8 0"/></svg>',
    "food-hospitality": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2v8M3.5 2v5.5A2.5 2.5 0 0 0 6 10M8.5 2v5.5A2.5 2.5 0 0 1 6 10v12M16 2v20M16 2c3 1.7 4 4.5 4 7.5H16"/></svg>',
    "professional-corporate": '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18M10 12v2h4v-2"/></svg>',
    "social-impact": '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c.4-4.2 2.4-6.5 6-6.5s5.6 2.3 6 6.5M14 14.5c3.8-.6 6.2 1.3 6.8 5"/></svg>',
    "industrial": '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V9l6 4V9l6 4V5h6v16H3Z"/><path d="M7 17h2M12 17h2M17 17h2"/></svg>'
  };
  return icons[key] || '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>';
};
const reviewCard = (review, duplicate = false) => `
  <blockquote class="card review-card"${duplicate ? ' aria-hidden="true"' : ""}>
    <div class="review-top">
      <span class="review-stars" aria-label="5 out of 5 stars">★★★★★</span>
      <span class="review-source">${review.source}</span>
    </div>
    <p>“${review.quote}”</p>
    <div class="review-person">
      ${picture(`images/reviewers/${review.image}`, review.name)}
      <div><strong>${review.name}</strong><br><small>${review.role} · ${review.sector}</small></div>
    </div>
  </blockquote>`;

function layout() {
  $("#header").innerHTML = `
    <div class="wrap nav">
      <a class="logo" href="index.html"><img src="images/logo.jpg" alt="${S.brand} Digital Solutions"></a>
      <button class="menu" aria-label="Toggle menu" aria-expanded="false">☰</button>
      <nav>
        <a href="index.html#services">Services</a>
        <a href="index.html#industries">Industries</a>
        <a href="index.html#amc">AMC Plans</a>
        <a href="demos.html">Demos</a>
        <a href="index.html#founder">About</a>
        <a href="index.html#contact">Contact</a>
        <a class="btn small" href="request-audit.html">Request Audit</a>
      </nav>
    </div>`;
  $("#footer").innerHTML = `
    <div class="wrap foot" id="contact">
      <div>
        <h3 class="foot-logo">Webbie<span>Care</span></h3>
        <p>App development, web platforms, and AMC programs engineered for reliability, served from Bengaluru to the world.</p>
      </div>
      <div>
        <h3>Contact</h3>
        <p><a href="mailto:${S.email}">${S.email}</a><br>
        <a href="tel:${S.phone.replace(/\s/g, "")}">${S.phone}</a><br>
        <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a><br>
        <a href="https://www.instagram.com/${S.instagram}/" target="_blank" rel="noopener">Instagram @${S.instagram}</a><br>
        ${S.city}</p>
      </div>
    </div>
    <p class="wrap copy">© ${new Date().getFullYear()} ${S.brand}</p>`;
  const button = $(".menu");
  const nav = $("#header nav");
  button.onclick = () => button.setAttribute("aria-expanded", nav.classList.toggle("open"));
  nav.onclick = () => nav.classList.remove("open");
}

const pages = {
  home() {
    const h = S.hero, sv = S.services, sw = S.software;
    return `
    <section class="hero hero-home"><div class="wrap">
      <div class="hero-copy">
        <span class="eyebrow">Digital systems that stay online</span>
        <h1>${h.title}<br><span>${h.highlight}</span></h1>
        <p>${h.text}</p>
        <div class="hero-actions">
          <a class="btn" href="request-audit.html">Request Audit</a>
          <a class="btn ghost" href="${wa}" target="_blank" rel="noopener">Chat on WhatsApp</a>
        </div>
      </div>
      <div class="hero-visual" aria-label="WebbieCare reliability overview">
        <h3>Build. Launch. Maintain.</h3>
        <div class="hero-metrics">
          <div class="hero-metric"><strong>24/7</strong><span>Monitoring & support</span></div>
          <div class="hero-metric"><strong>1 team</strong><span>From build to AMC</span></div>
          <div class="hero-metric"><strong>Fast</strong><span>Responsive releases</span></div>
          <div class="hero-metric"><strong>Secure</strong><span>Patch-first operations</span></div>
        </div>
        <span class="hero-chip">Always-on care</span>
      </div>
    </div></section>

    <section id="services"><div class="wrap">
      ${heading(sv.title, sv.intro)}
      <div class="grid">${sv.items.map((s) => `<article class="card"><div class="icon">${iconMarkup(s.name)}</div><h3>${s.name}</h3><p>${s.text}</p></article>`).join("")}</div>
    </div></section>

    <section id="industries" class="soft"><div class="wrap">
      ${heading(S.industriesTitle, S.industriesIntro)}
      <div class="grid">${S.industries.map((i) => `<a class="card" href="industry.html?id=${i.id}"><div class="icon">${iconMarkup(i.id)}</div><h3>${i.name}</h3><p>${i.card}</p><span class="more">Explore sector →</span></a>`).join("")}</div>
    </div></section>

    <section id="software"><div class="wrap">
      ${heading(sw.title, sw.intro)}
      <div class="grid">${sw.items.map((s) => `<article class="card"><h3>${s.name}</h3><p>${s.text}</p>${s.modules.length ? list(s.modules) : ""}<a class="more" href="request-audit.html">Request a demo →</a></article>`).join("")}</div>
    </div></section>

    <section class="soft"><div class="wrap">
      <div class="purpose-grid">
        <article class="purpose-card">
          <span class="eyebrow">Our Vision</span>
          <h2>Built for tomorrow.</h2>
          <p>${S.purpose.vision}</p>
        </article>
        <article class="purpose-card mission">
          <span class="eyebrow">Our Mission</span>
          <h2>Care beyond launch.</h2>
          <p>${S.purpose.mission}</p>
        </article>
      </div>
    </div></section>

    <section id="amc" class="soft"><div class="wrap">
      ${heading(S.plansTitle, S.plansIntro)}
      <div class="grid">${S.plans.map((p) => `<article class="card plan ${p.best ? "best" : ""}">
        ${p.best ? '<span class="badge">Best Value</span>' : ""}
        <h3>${p.name}</h3><div class="price">${p.price}</div><small>${p.per}</small>
        <p>${p.text}</p>${list(p.features)}
        <a class="btn" href="request-audit.html?plan=${p.id}">Request quote</a></article>`).join("")}</div>
    </div></section>

    ${S.showTestimonials ? `<section><div class="wrap">
      ${heading("Trusted by operators who ship under pressure.")}
      <div class="review-carousel" aria-label="Customer reviews">
        <div class="review-track">
          ${S.testimonials.map((review) => reviewCard(review)).join("")}
          ${S.testimonials.map((review) => reviewCard(review, true)).join("")}
        </div>
      </div>
    </div></section>` : ""}

    <section id="founder" class="soft"><div class="wrap">
      ${heading("Leadership", "The people behind WebbieCare's reliability, craft, and client-first standards.")}
      <div class="grid two">${S.team.map((m) => `<article class="card"><small>${m.role}</small><h3>${m.name}</h3><h4>${m.headline}</h4><p>${m.bio}</p>${list(m.points)}</article>`).join("")}</div>
    </div></section>`;
  },

  industry() {
    const i = S.industries.find((x) => x.id === param("id")) || S.industries[0];
    document.title = `${i.name} | ${S.brand}`;
    const block = (title, items) => `<article class="card"><h3>${title}</h3>${list(items)}</article>`;
    return `
    <section class="hero page-hero"><div class="wrap">
      <span class="eyebrow">Industry systems</span>
      <h1>${i.name}</h1><p><strong>${i.tagline}</strong><br>${i.summary}</p>
      <div class="tags">${i.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <a class="btn" href="request-audit.html">Request Audit</a>
      <a class="btn ghost" href="index.html#industries">← All industries</a>
    </div></section>
    <section><div class="wrap"><div class="grid">
      ${block("Modules", i.modules)}${block("Integrations", i.integrations)}${block("AMC Scope", i.amc)}
    </div></div></section>
    <section class="soft"><div class="wrap">
      ${heading("Sector concepts", "Curated mock directions for this hub. Swap in your brand, SKUs, and workflows; WebbieCare ships the engineering and AMC behind it.")}
      <div class="grid two">${i.concepts.map(([file, text]) => `<figure class="card">${picture(`images/industries/${i.id}/${file}.png`, text)}<figcaption>${text}</figcaption></figure>`).join("")}</div>
    </div></section>`;
  },

  demos() {
    return `
    <section class="hero page-hero"><div class="wrap">
      <span class="eyebrow">Curated directions</span>
      <h1>Demo Vault</h1>
      <p><strong>Sample directions, not templates bolted on without context.</strong><br>Each concept is crafted to show how WebbieCare thinks about hierarchy, motion, and conversion for your sector. Replace imagery and narrative with your brand. We handle the engineering and AMC.</p>
    </div></section>
    <section><div class="wrap"><div class="grid">${S.demos.map((d) => `<article class="card">
      ${picture(`images/demos/${d.image}.png`, d.name)}
      <small>${d.category}</small><h3>${d.name}</h3><p>${d.card}</p>${list(d.points)}
      <a class="more" href="demo.html?id=${d.id}">Open demo brief →</a><br>
      <a class="more" href="industry.html?id=${d.hub}">Open industry hub →</a></article>`).join("")}</div></div></section>`;
  },

  demo() {
    const d = S.demos.find((x) => x.id === param("id")) || S.demos[0];
    document.title = `${d.name} | ${S.brand}`;
    const block = (title, items) => `<article class="card"><h3>${title}</h3>${list(items)}</article>`;
    return `
    <section class="hero page-hero"><div class="wrap">
      <span class="eyebrow">Project direction</span>
      <h1>${d.name}</h1><p><strong>${d.category}</strong><br>${d.intro}</p>
      <a class="btn" href="request-audit.html">Request Audit</a>
      <a class="btn ghost" href="demos.html">← Demo vault</a>
    </div></section>
    <section><div class="wrap">
      <div class="shot">${picture(`images/demos/${d.image}.png`, d.name)}</div>
      <p>${d.card}</p>
      <div class="grid">${block("Key modules", d.modules)}${block("Operational outcomes", d.outcomes)}${block("Build notes", d.build)}</div>
      <p><a class="more" href="industry.html?id=${d.hub}">Open related industry hub →</a></p>
    </div></section>`;
  },

  audit() {
    const chosen = param("plan");
    return `
    <section><div class="wrap narrow">
      ${heading("Request an audit", "A few questions so we can show up prepared. Your message opens in WhatsApp or email, where you can edit it before sending.")}
      <form class="card">
        <label>Your name<input name="Name" required></label>
        <label>Business name<input name="Business"></label>
        <label>Email<input name="Email" type="email" required></label>
        <label>Phone<input name="Phone" type="tel"></label>
        <label>Current website<input name="Website" placeholder="https://"></label>
        <label>Industry<select name="Industry"><option value="">Choose one</option>${S.industries.map((i) => `<option>${i.name}</option>`).join("")}</select></label>
        <label>AMC plan<select name="Plan"><option value="">Not sure yet</option>${S.plans.map((p) => `<option ${p.id === chosen ? "selected" : ""}>${p.name}</option>`).join("")}</select></label>
        <label>Goals or problems<textarea name="Message" rows="5" required></textarea></label>
        <button class="btn" value="whatsapp">Send on WhatsApp</button>
        <button class="btn ghost" value="email">Send by Email</button>
      </form>
    </div></section>`;
  }
};

layout();
$("#app").innerHTML = pages[document.body.dataset.page]();

const form = $("form");
if (form) {
  form.onsubmit = (event) => {
    event.preventDefault();
    const lines = [...new FormData(form)].filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
    const text = encodeURIComponent(`Hello ${S.brand}, I would like an audit.\n\n${lines.join("\n")}`);
    if (event.submitter && event.submitter.value === "email") {
      location.href = `mailto:${S.email}?subject=${encodeURIComponent("Audit request")}&body=${text}`;
    } else {
      window.open(`${wa}?text=${text}`, "_blank", "noopener");
    }
  };
}

/* Sections are created by JavaScript, so scroll to #section after building. */
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
