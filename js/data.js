/* ALL WEBSITE TEXT LIVES HERE. Edit, save, refresh the browser. */
window.SITE = {
  brand: "WEBBIECARE DIGITAL SOLUTIONS",
  domain: "WebbieCare.co.in",
  email: "connect@webbiecare.co.in",
  phone: "+91 78920 69546",
  whatsapp: "917892069546",
  instagram: "webbiecare_in",
  city: "Bengaluru, India",

  hero: {
    title: "Building Digital Visions.",
    highlight: "Maintaining Business Growth.",
    text: "Premium App Development, Web Development, and specialized AMC programs so your product, storefront, and internal tools stay fast, secure, and always on."
  },

  purpose: {
    vision: "To become the trusted digital backbone for ambitious businesses - from neighborhood teams to global enterprises.",
    mission: "We build clear, reliable digital systems and stay with them after launch through thoughtful engineering, responsive support, and dependable AMC."
  },

  services: {
    title: "Services built for uptime and velocity.",
    intro: "One partner from architecture to launch and the years after.",
    items: [
      { icon: "📱", name: "App Development", text: "Native-feel web apps, dashboards, and mobile-first experiences built to scale." },
      { icon: "🌐", name: "Web Development", text: "Marketing sites, e-commerce, and SEO-led surfaces with performance budgets." },
      { icon: "🛡️", name: "AMC & Reliability", text: "Patching, monitoring, backups, and human support, with US-shift discipline included." }
    ]
  },

  /* Add module names inside modules: ["..."] and they appear on the site. */
  software: {
    title: "Massive systems for serious operations.",
    intro: "We build industrial-grade software suites, not just websites. Every module is engineered for uptime, scale, and business continuity.",
    items: [
      { name: "Healthcare", text: "Reliable software for hospital operations and patient journeys.", modules: ["HMS (Hospital Management)", "Pharmacy Billing", "Appointment Portals"] },
      { name: "Education", text: "Academic systems that unify learning, operations, and reporting.", modules: [] },
      { name: "Food & Manufacturing", text: "Factory-grade workflows for stock, orders, and supplier chains.", modules: [] },
      { name: "Retail", text: "Commerce software that connects POS, digital storefronts, and loyalty.", modules: [] },
      { name: "Gyms & Wellness", text: "Member-first tools for frictionless access and recurring billing.", modules: [] },
      { name: "Corporate", text: "Enterprise-ready platforms built around internal team velocity.", modules: [] },
      { name: "NGOs", text: "Mission systems that make fundraising and impact reporting transparent.", modules: [] }
    ]
  },

  industriesTitle: "Massive solutions for every sector.",
  industriesIntro: "From neighborhood stores to global corporates, we build and maintain the digital backbone of your business.",
  industries: [
    {
      id: "health-wellness", icon: "🏥", name: "Health & Wellness",
      card: "Gyms, yoga studios, hospitals, clinics, pharmacies: scheduling, portals, and always-on AMC.",
      tagline: "Digital systems for care, coaching, and community.",
      summary: "Portals, scheduling, and AMC tuned for clinics and studios that cannot afford downtime.",
      tags: ["Gyms", "Yoga studios", "Hospitals", "Clinics", "Pharmacies"],
      modules: ["Appointment orchestration, reminders, and queue controls", "Patient/member dashboard for history, plans, and updates", "Department pages and practitioner profile architecture"],
      integrations: ["Payment rails for subscriptions, packages, and consultations", "WhatsApp and email notifications for confirmations and follow-ups", "Analytics events for funnel drop-off and repeat engagement"],
      amc: ["Weekly health checks on booking, forms, and conversion paths", "Patch and dependency management with zero-downtime release windows", "Operational support for campaign spikes and seasonal load"],
      concepts: [
        ["hospitals", "Hospitals & clinics: appointments, departments, and calm data density."],
        ["pharmacies", "Pharmacies: catalog, refills, and trust-forward retail UX."],
        ["gyms", "Gyms: memberships, classes, and renewals on autopilot."],
        ["yoga-studios", "Yoga studios: waitlists, packages, and serene booking flows."]
      ]
    },
    {
      id: "education", icon: "🎓", name: "Education",
      card: "Schools, colleges, coaching centers, ed-tech startups: portals, LMS-ready surfaces, 24/7 care.",
      tagline: "Campus-ready portals with always-on maintenance.",
      summary: "From K–12 to higher ed and coaching brands: LMS hooks, fee flows, and uptime you can trust.",
      tags: ["Schools", "Colleges", "Coaching centers", "Ed-tech startups"],
      modules: ["Admission and inquiry funnels with parent/student segmentation", "Fee communication pages, announcements, and timetable hubs", "Role-based views for admins, faculty, and guardians"],
      integrations: ["LMS and classroom tool hooks for blended learning journeys", "Payment gateways for fee collection and receipt workflows", "Lead capture sync to CRM for admissions teams"],
      amc: ["Peak-season monitoring during admissions and exams", "Content and notice update support with audit-friendly workflows", "Performance and accessibility reviews for parent-facing pages"],
      concepts: [
        ["schools", "Schools: notices, homework, and fee visibility parents actually use."],
        ["colleges", "Colleges: timetables, campus news, and secure student access."],
        ["coaching-centers", "Coaching centers: batches, tests, and results storytelling."],
        ["edtech-startups", "Ed-tech startups: MVPs that graduate into AMC-backed products."]
      ]
    },
    {
      id: "retail-commerce", icon: "🛍️", name: "Retail & Commerce",
      card: "General stores, supermarkets, boutiques, e-commerce: catalog, SEO, and checkout you can trust.",
      tagline: "Storefronts and inventory that convert locally and online.",
      summary: "POS-aware sites, SEO for local discovery, and AMC that keeps catalog and promos fresh.",
      tags: ["General stores", "Supermarkets", "Boutiques", "E-commerce ventures"],
      modules: ["Catalog architecture with collection, search, and promo surfaces", "Product detail templates tuned for conversion and trust", "Checkout-ready flows with clear shipping and return messaging"],
      integrations: ["Inventory and order status sync patterns", "Meta/Google campaign landing and tracking support", "WhatsApp-assisted purchase and support handoff"],
      amc: ["Merchandising refresh support for launches and festival windows", "Checkout uptime and payment flow regression monitoring", "Core Web Vitals optimization on media-heavy storefront pages"],
      concepts: [
        ["general-stores", "General stores: local SEO, offers, and WhatsApp-ready handoff."],
        ["supermarkets", "Supermarkets: promos, aisles online, and high-volume catalog hygiene."],
        ["boutiques", "Boutiques: editorial lookbooks and appointment-led retail."],
        ["ecommerce", "E-commerce ventures: checkout hardening, ops dashboards, releases."]
      ]
    },
    {
      id: "food-hospitality", icon: "🍽️", name: "Food & Hospitality",
      card: "Restaurants, spice manufacturers, cloud kitchens, cafes: Ojas Spices–grade storytelling plus ops.",
      tagline: "Menus, kitchens, and manufacturers: one disciplined stack.",
      summary: "Restaurant sites, cloud kitchen ops pages, and heritage-grade commerce for spice and packaged goods, including patterns refined from Ojas Spices–style manufacturing storytelling.",
      tags: ["Restaurants", "Spice manufacturers (Ojas Spices–grade craft & traceability)", "Cloud kitchens", "Cafes"],
      modules: ["Menu/product systems for B2C and distributor-facing journeys", "Storytelling blocks for origin, process, and quality proof", "Lead and order pathways for retail packs and bulk inquiries"],
      integrations: ["Distributor forms, MOQ capture, and routing workflows", "Location, reservation, and ordering platform handoffs", "Certifications and compliance documentation sections"],
      amc: ["Menu/catalog freshness and campaign asset rollouts", "Performance tuning for rich media and product storytelling", "Support for seasonal demand spikes and promo launches"],
      concepts: [
        ["spice-manufacturing", "Spice manufacturers: heritage story, traceability, B2B (Ojas Spices–grade craft)."],
        ["restaurants", "Restaurants: reservations, menus, and delivery handoff."],
        ["cloud-kitchens", "Cloud kitchens: multi-brand routing, rider ops, and live demand."],
        ["cafes", "Cafes: menu-first storytelling with fast mobile performance."]
      ]
    },
    {
      id: "professional-corporate", icon: "💼", name: "Professional & Corporate",
      card: "New entrepreneurs, real estate, law firms, logistics: MVPs, portals, and enterprise AMC.",
      tagline: "Serious tools for operators who move fast.",
      summary: "Internal dashboards, client portals, and AMC with security-first defaults.",
      tags: ["New entrepreneurs", "Real estate", "Law firms", "Logistics"],
      modules: ["Client portal and secure document exchange experiences", "Service pages and conversion funnels by practice vertical", "Internal operational dashboards for teams and leadership"],
      integrations: ["SSO-ready access patterns and role-aware visibility", "Calendar, CRM, and ticketing workflow connectivity", "Analytics pipelines for lead quality and lifecycle tracking"],
      amc: ["Release governance with staging and approval checkpoints", "Security hardening and dependency hygiene audits", "SLA-driven support for business-critical pages and portals"],
      concepts: [
        ["new-entrepreneurs", "New entrepreneurs: MVP → production with Startup-Care AMC."],
        ["real-estate", "Real estate: listings, maps, and high-trust lead capture."],
        ["law-firms", "Law firms: practice pages, intake, and discreet client portals."],
        ["logistics", "Logistics: partner APIs, status pages, and observability baked in."]
      ]
    },
    {
      id: "social-impact", icon: "🤝", name: "Social Impact",
      card: "NGOs, foundations, community centers: donations, volunteers, and transparent reporting.",
      tagline: "Donations, volunteers, and stories, engineered with care.",
      summary: "NGOs and foundations get lightweight CMS, transparent reporting pages, and human support.",
      tags: ["NGOs", "Foundations", "Community centers"],
      modules: ["Donation journeys with impact storytelling and transparency", "Campaign pages for drives, crises, and volunteer mobilization", "Program and outcome dashboards for public trust"],
      integrations: ["Payment and recurring donation enablement", "Volunteer sign-up and cohort communication workflows", "Newsletter and CRM sync for donor retention"],
      amc: ["Rapid campaign page deployment during urgent windows", "Content governance support for multi-stakeholder teams", "Uptime and form reliability monitoring for donor flows"],
      concepts: [
        ["ngos", "NGOs: donations, campaigns, and transparent impact reporting."],
        ["foundations", "Foundations: grants, storytelling, and donor-grade polish."],
        ["community-centers", "Community centers: events, rooms, volunteers, and newsletters."]
      ]
    },
    {
      id: "industrial", icon: "🏭", name: "Industrial",
      card: "Manufacturing units, warehouses, factory inventory software: line-side dashboards and AMC.",
      tagline: "AMC for the software next to your line and warehouse.",
      summary: "Manufacturing units and warehouses run better when inventory and QC apps stay patched and monitored.",
      tags: ["Manufacturing units", "Warehouses", "AMC for factory inventory software"],
      modules: ["Operations visibility dashboards for line and warehouse status", "Issue tracking panels for downtime and escalation ownership", "Internal tools for inventory, dispatch, and QA visibility"],
      integrations: ["ERP/WMS data presentation layers and status surfaces", "Barcode and scan-ready workflows for floor teams", "Alerting hooks for operational incidents and delays"],
      amc: ["Continuous monitoring for mission-critical operations screens", "Incident response playbooks and post-incident improvement loop", "Controlled release cadence for high-dependency environments"],
      concepts: [
        ["manufacturing", "Manufacturing units: OEE-style visibility and role-based access."],
        ["warehouses", "Warehouses: WMS-lite dashboards, alerts, and barcode-ready flows."],
        ["factory-inventory-software", "Factory inventory software: AMC, patching, backups, and incident playbooks."]
      ]
    }
  ],

  plansTitle: "Annual Maintenance that scales with you.",
  plansIntro: "Every stack and risk profile is different; we shape tiers after we listen. Prices are indicative; share your details for a tailored quote.",
  plans: [
    {
      id: "essential-amc", name: "Essential AMC", price: "₹---99", per: "/ year (indicative)", best: false,
      text: "Ideal when you mainly need calm, steady care: a marketing site or light internal tools, and a partner who answers when something wobbles.",
      features: ["Monthly health checks and dependency nudges so small issues don’t snowball.", "Uptime monitoring with clear email alerts, with signal and no alarm fatigue.", "A quarterly sit-down on performance and what to plan next, in plain language.", "Tickets triaged within four business days, with context, not copy-paste replies."]
    },
    {
      id: "growth-amc", name: "Growth AMC", price: "₹---99", per: "/ year (indicative)", best: true,
      text: "When real customers depend on you (shops, portals, or apps with traffic), you deserve faster follow-up, safer releases, and room for small improvements.",
      features: ["Everything in Essential, tuned for busier workloads and clearer priorities.", "Bi-weekly patch rhythm with staged rollouts so Fridays stay boring (in a good way).", "Backup checks that include restore drills, because “we think it works” isn’t a plan.", "Priority email / Slack with a two-business-day SLA when you’re under pressure.", "A modest bucket of polish hours for tweaks that keep sales, ops, and support unblocked."]
    },
    {
      id: "mission-amc", name: "Mission AMC", price: "Custom", per: "Shaped after we understand your estate", best: false,
      text: "For regulated, revenue-critical, or multi-app environments where you want a named partner, stronger guardrails, and playbooks when minutes matter.",
      features: ["A dedicated reliability lead who learns your systems, vendors, and stakeholders.", "24/7 monitoring and on-call coverage when downtime isn’t an acceptable headline.", "Security reviews and incident runbooks that match how your board thinks about risk.", "VPC, SSO, and SLA patterns your procurement team can stand behind.", "Quarterly roadmap and capacity conversations so new builds never outpace care."]
    }
  ],

  /* Set to false to hide this section. Replace these demo reviews with verified client feedback when available. */
  showTestimonials: true,
  testimonials: [
    {
      quote: "WebbieCare brought our gym online with bookings and renewals on autopilot. Response time on AMC tickets is unreal.",
      name: "Prathiksha Suvarna", role: "Studio Owner", sector: "Health & Wellness", source: "Google", image: "reviewer-1.jpg"
    },
    {
      quote: "Finally a partner who speaks both networking and product. Our school portal has been stable through admissions season.",
      name: "Sushmitha Mendonsa", role: "Principal", sector: "Education", source: "LinkedIn", image: "reviewer-2.jpg"
    },
    {
      quote: "Enterprise-grade discipline with startup speed. They rebuilt our inventory site and actually answer the phone.",
      name: "Ronith Saldanha", role: "Retail Director", sector: "Retail", source: "Instagram", image: "reviewer-3.jpg"
    },
    {
      quote: "From spice catalog to order tracking, the team understood manufacturing realities, not just pixels.",
      name: "Vivek Dsouza", role: "Operations Lead", sector: "Food Industry", source: "WhatsApp", image: "reviewer-4.jpg"
    },
    {
      quote: "Our NGO donation flow and volunteer CMS were delivered with empathy and zero drama. Highly recommend.",
      name: "Manisha gaur", role: "Program Head", sector: "Social Impact", source: "Website", image: "reviewer-5.jpg"
    },
    {
      quote: "US-support-grade reliability. Webbie Care team treats every outage like their own revenue is on the line.",
      name: "Likhitha Adiga", role: "CTO", sector: "Corporate", source: "Facebook", image: "reviewer-6.jpg"
    }
  ],

  team: [
  {
  role: "Technical Team", name: "WebbieCare Engineering & Support Team",
  headline: "Experienced engineers behind every project.",
  bio: "Beyond our founders, WebbieCare is backed by multiple experienced technical staff across development, networking, UI/UX, data, and support. Each team member brings hands-on delivery experience, so your project is handled by people who have done this work before, reliably and on time. More team profiles will be added here soon.",
  points: [
    "Multiple well-experienced professionals across full-stack development, networking, UI/UX, and data",
    "Hands-on delivery experience on real production projects",
    "Dependable support coverage so your work keeps moving"
  ]
}
  ],

  demos: [
    {
      id: "hospital-command-center", hub: "health-wellness", image: "demo-hospital-dashboard",
      category: "Hospitals & Clinics", name: "Hospital Command Center",
      card: "Clinical operations suite focused on OPD flow, ward occupancy, and escalations.",
      points: ["Triage-aware navigation for OPD, IPD, labs, and pharmacy", "Shift-level role views for doctors, nurses, and admin teams"],
      intro: "A high-trust hospital operations direction for multi-department clinics and hospitals. Designed to keep front-desk, triage, nursing, and admin teams aligned in one command view.",
      modules: ["Patient registry and appointment orchestration", "Ward occupancy and bed turnover monitoring", "Doctor roster, duty board, and room allocation", "Pharmacy and diagnostics status integration"],
      outcomes: ["Faster patient movement from registration to consultation", "Lower missed-hand-off risk between units", "Clear audit-ready visibility for hospital management"],
      build: ["Next.js app shell", "Role-based access model", "Analytics and event instrumentation"]
    },
    {
      id: "pulse-gym-landing", hub: "health-wellness", image: "demo-gym-landing",
      category: "Gyms & Fitness", name: "Pulse Gym Landing",
      card: "Conversion-focused fitness front door with memberships, classes, and trial funnels.",
      points: ["Neon-brand visual system tuned for high-intent CTAs", "Class calendar and trainer profile hierarchy"],
      intro: "A growth-first gym web direction for lead capture, membership conversion, and retention campaigns. Built for single-location gyms and multi-branch fitness brands.",
      modules: ["Membership plans with monthly/quarterly comparison", "Class timetable with slot capacity and waitlist hooks", "Trainer pages with specialization and social proof", "Offer campaign blocks for paid media landing pages"],
      outcomes: ["Improved lead-to-trial conversion clarity", "Cleaner journey from campaign click to sign-up", "Stronger retention messaging for existing members"],
      build: ["Fast marketing stack", "Payment gateway integration", "CRM-ready lead capture"]
    },
    {
      id: "heritage-spice-commerce", hub: "food-hospitality", image: "demo-spice-ecommerce",
      category: "Food Manufacturing & Spice Brands", name: "Heritage Spice Commerce",
      card: "Editorial commerce direction for spice manufacturers with story and wholesale depth.",
      points: ["Brand-story sections merged with procurement-ready content", "Product architecture for retail packs and bulk variants"],
      intro: "A premium manufacturing-commerce direction balancing heritage storytelling with practical B2B ordering patterns for distributors, retailers, and export prospects.",
      modules: ["Catalog pages for SKUs, grades, and packaging sizes", "Wholesale inquiry flow with MOQ and lead-time prompts", "Origin, process, and quality-certification storytelling", "Distributor and exporter enablement content blocks"],
      outcomes: ["Higher trust among first-time B2B buyers", "Stronger conversion from product discovery to inquiry", "Clearer positioning for premium spice manufacturers"],
      build: ["Headless-friendly catalog model", "SEO-rich content architecture", "Performance-first media delivery"]
    }
  ]
};
