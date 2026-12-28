(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     DATA: Verified ENS Work & Open-Source Project Details
     ------------------------------------------------------------------------ */
  const WORK_ITEMS = {
    shopclues: {
      kicker: "API SECURITY & GATEWAY · PUBLIC-SAFE SUMMARY",
      title: "ShopClues ONDC",
      tags: ["REST APIs", "Auth", "Rate Limiting"],
      summary:
        "Built and maintained REST APIs with authentication, authorization, and rate-limiting controls alongside dedicated ONDC protocol integration support.",
      pipeline: [
        { step: "STAGE 01", title: "Auth & RBAC", sub: "Token & Access Checks" },
        { step: "STAGE 02", title: "Rate Limiter", sub: "Traffic & Quota Protection" },
        { step: "STAGE 03", title: "ONDC Adapter", sub: "Controlled API Fulfillment" },
      ],
      bullets: [
        "Developed REST API endpoints using Node.js and Express.js with auth controls.",
        "Enforced rate-limiting policies to protect downstream integration services.",
        "Supported ONDC protocol workflows and production issue debugging.",
      ],
    },
    vi: {
      kicker: "PROTOCOL INTEGRATION · PUBLIC-SAFE SUMMARY",
      title: "VI ONDC",
      tags: ["ONDC", "REST APIs", "Validations"],
      summary:
        "Delivered ONDC protocol integration flows encompassing REST API validations, request checks, and production issue debugging to keep transaction handshakes reliable.",
      pipeline: [
        { step: "STAGE 01", title: "REST API Flow", sub: "Protocol Request Handling" },
        { step: "STAGE 02", title: "Schema Validation", sub: "ONDC Contract Checks" },
        { step: "STAGE 03", title: "Production Debug", sub: "Issue Resolution & Stability" },
      ],
      bullets: [
        "Implemented protocol-compliant integration flows aligned with ONDC specifications.",
        "Added request validation layers to catch malformed payloads early.",
        "Investigated and resolved production integration issues across live workflows.",
      ],
    },
    ht: {
      kicker: "PRODUCTION ENGINEERING · PUBLIC-SAFE SUMMARY",
      title: "HT ONDC",
      tags: ["ONDC", "Integrations", "Troubleshooting"],
      summary:
        "Built and supported ONDC-aligned integration features with focused debugging workflows to keep production service behavior predictable and resilient.",
      pipeline: [
        { step: "STAGE 01", title: "Feature Support", sub: "ONDC-Aligned Endpoints" },
        { step: "STAGE 02", title: "Integration Sync", sub: "Partner Handshake Checks" },
        { step: "STAGE 03", title: "Reliability", sub: "Stable Production Behavior" },
      ],
      bullets: [
        "Engineered and supported ONDC-aligned backend integration features.",
        "Diagnosed edge-case integration anomalies across asynchronous callbacks.",
        "Partnered across environments to maintain reliable runtime stability.",
      ],
    },
    tci: {
      kicker: "PROTOCOL INTEGRATIONS · PUBLIC-SAFE SUMMARY",
      title: "TCI ONDC",
      tags: ["ONDC", "APIs", "Issue Resolution"],
      summary:
        "Executed ONDC protocol-driven integration tasks, systematic API debugging, and environment-specific fixes across staging and production deployments.",
      pipeline: [
        { step: "STAGE 01", title: "Protocol Tasks", sub: "Spec-Driven API Mapping" },
        { step: "STAGE 02", title: "Env Debugging", sub: "Staging to Prod Parity" },
        { step: "STAGE 03", title: "Resolution", sub: "Reliable Delivery" },
      ],
      bullets: [
        "Delivered protocol-driven integration tasks adhering to ONDC standards.",
        "Traced environment-specific failures and shipped targeted fixes.",
        "Maintained stable API behavior across ongoing integration releases.",
      ],
    },
    metabase: {
      kicker: "ANALYTICS & CI/CD DELIVERY · PUBLIC-SAFE SUMMARY",
      title: "Metabase & CI/CD",
      tags: ["Metabase", "Jenkins", "Docker"],
      summary:
        "Created operational Metabase dashboards for system visibility while supporting backend build and deployment pipelines using Jenkins and Docker alongside AI document workflows.",
      pipeline: [
        { step: "STAGE 01", title: "SQL & Metabase", sub: "Operational Dashboards" },
        { step: "STAGE 02", title: "Jenkins & Docker", sub: "Containerized Delivery" },
        { step: "STAGE 03", title: "AI Doc Workflows", sub: "PDF Extraction & Reports" },
      ],
      bullets: [
        "Created Metabase dashboards to track operational workflows and system metrics.",
        "Supported automated development and deployment pipelines with Jenkins and Docker.",
        "Built AI-enabled PDF extraction and RAG-grounded communication workflows.",
      ],
    },
  };

  const PROJECT_DETAILS = {
    "ecolith-energy": {
      kicker: "01 / LIVE E-COMMERCE · PRODUCTION",
      title: "EcoLith Energy (ecolithenergy.com)",
      summary:
        "Live B2B and retail e-commerce platform for lithium-ion battery packs, cells, and Smart BMS hardware. Built with Node.js/Express.js, PostgreSQL, Redis caching, Cloudflare R2 storage, and Docker.",
      highlights: [
        "Storefront, product catalog, and multi-image PDPs with tiered B2B bulk pricing.",
        "GST/HSN calculations, quote-to-order workflows, and automated Proforma, Tax Invoice, and E-Way Bill PDFs.",
        "24-hour Redis caching layer for catalog queries, R2 media proxy, and generated PDF documents.",
        "Admin panel, Firebase/RBAC authentication, SEO sitemap/JSON-LD, and Dockerized deployment.",
      ],
      stack: ["Node.js", "Express.js", "PostgreSQL", "Redis", "Docker", "R2"],
      link: "https://ecolithenergy.com",
      linkLabel: "Visit ecolithenergy.com",
    },
    "evivalue-ai": {
      kicker: "02 / AI AGENT PLATFORM",
      title: "EviValue — AI Evidence and Communication Workflows",
      summary:
        "Multi-agent AI and RAG platform converting project evidence, PDFs, and approved model outputs into structured, source-linked stakeholder reports.",
      highlights: [
        "Agent workflows for understanding requests, retrieving evidence, drafting, and reviewing outputs.",
        "RAG pipelines linking generated reports to source citations and numerical consistency checks.",
        "PDF, DOCX, and spreadsheet extraction paired with FastAPI, PostgreSQL, and Next.js.",
      ],
      stack: ["AI Agents", "RAG", "Python", "FastAPI", "Next.js", "PostgreSQL"],
      github: "",
    },
    "face-erp": {
      kicker: "03 / BIOMETRIC ERP · PYTHON & OPENCV",
      title: "Face Recognition ERP",
      summary:
        "A secure, scalable biometric attendance and organization management platform pairing real-time OpenCV facial recognition login with OTP-verified onboarding, automated SMTP alerts, and role-based access control.",
      highlights: [
        "Real-time facial recognition authentication powered by Python & OpenCV.",
        "OTP-verified user registration and secure password reset flows via SMTP.",
        "Automated email notifications for attendance events and real-time analytics.",
        "Role-based access control (RBAC), input validation, and MySQL persistence in a PyQt5 GUI.",
      ],
      stack: ["Python", "OpenCV", "MySQL", "SMTP", "PyQt5", "RBAC"],
      github: "https://github.com/anukalpthakur/attendace_management",
    },
    "brain-tumor": {
      kicker: "04 / MEDICAL IMAGING AI · DEEP LEARNING",
      title: "Brain Tumor Detection (CNN)",
      summary:
        "A Convolutional Neural Network (CNN) image classification model trained on MRI brain scans to distinguish tumor and non-tumor cases with structured preprocessing and augmentation.",
      highlights: [
        "Custom CNN architecture designed for binary MRI brain scan classification.",
        "Data preprocessing pipeline with image normalization and augmentation.",
        "Structured training/validation split to evaluate generalization and curb overfitting.",
        "Developed and benchmarked in Python using Jupyter Notebook and NumPy.",
      ],
      stack: ["Python", "CNN", "Deep Learning", "NumPy", "Jupyter"],
      github: "https://github.com/anukalpthakur/brain_tumor_detection",
    },
    "school-mgmt": {
      kicker: "05 / DESKTOP ERP · PYTHON & PYQT5",
      title: "School Management System",
      summary:
        "A complete desktop ERP application streamlining student and teacher records, attendance tracking, and fee management on top of a relational SQL database.",
      highlights: [
        "Clean multi-view desktop interface constructed with Python and PyQt5.",
        "Structured MySQL database integration for reliable record storage and fast lookup.",
        "Dedicated workflows for student/teacher profiles, attendance logs, and fee tracking.",
        "Administrative role management protecting sensitive academic and billing operations.",
      ],
      stack: ["Python", "PyQt5", "MySQL", "SQL"],
      github: "https://github.com/anukalpthakur/school_management_using_python",
    },
    "vehicle-iot": {
      kicker: "06 / EMBEDDED IOT · C++ & SENSORS",
      title: "Vehicle Speed & Traffic Counter",
      summary:
        "An IoT hardware prototype combining ultrasonic sensors and embedded C++ logic to compute real-time vehicle speeds and bi-directional traffic counts for smart traffic monitoring.",
      highlights: [
        "Real-time velocity estimation using timed ultrasonic sensor triggers in C++.",
        "Bi-directional counter separating incoming and outgoing vehicle traffic.",
        "Live serial monitor telemetry outputting speed readings and vehicle counts.",
        "Designed as an accessible hardware prototype for highway and smart-traffic analysis.",
      ],
      stack: ["C++", "IoT", "Ultrasonic Sensors", "Serial Telemetry"],
      github:
        "https://github.com/anukalpthakur/vechile-speed-detection-and-counting-incoming-and-outgoing-vechiles-using-IOT",
    },
  };

  /* ------------------------------------------------------------------------
     DOM HELPERS & UTILITIES
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const toastRegion = document.querySelector("[data-toast-region]");
  let lastFocusedEl = null;

  function showToast(message) {
    if (!toastRegion) return;
    const toast = document.createElement("div");
    toast.className = "toast";

    const dot = document.createElement("span");
    dot.className = "toast-dot";
    dot.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.textContent = message;

    toast.append(dot, text);
    toastRegion.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      window.setTimeout(() => toast.remove(), 220);
    }, 2600);
  }

  async function copyToClipboard(value) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(value);
        return true;
      } catch (_) {}
    }
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  /* ------------------------------------------------------------------------
     THEME TOGGLE
     ------------------------------------------------------------------------ */
  const THEME_KEY = "portfolio-theme";
  const themeToggle = document.querySelector("[data-theme-toggle]");

  function getCurrentTheme() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
    } else {
      root.removeAttribute("data-theme");
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      themeToggle.title = theme === "light" ? "Switch to dark theme" : "Switch to light theme";
    }
  }

  function toggleTheme() {
    const next = getCurrentTheme() === "light" ? "dark" : "light";
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (_) {}
    applyTheme(next);
    showToast(`Switched to ${next} theme`);
  }

  applyTheme(getCurrentTheme());
  themeToggle?.addEventListener("click", toggleTheme);

  /* ------------------------------------------------------------------------
     SHORTCUT HINT & LIVE IST CLOCK & COPYRIGHT YEAR
     ------------------------------------------------------------------------ */
  const shortcutKbd = document.querySelector("[data-shortcut-kbd]");
  if (shortcutKbd) {
    const isApple = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    shortcutKbd.textContent = isApple ? "⌘K" : "Ctrl K";
  }

  const clockEl = document.querySelector("[data-ist-clock]");
  function updateClock() {
    if (!clockEl) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      clockEl.textContent = `${formatted} IST`;
    } catch (_) {
      clockEl.textContent = "IST";
    }
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     SCROLL PROGRESS & ACTIVE NAV SCROLL-SPY
     ------------------------------------------------------------------------ */
  const progressBar = document.querySelector("[data-scroll-progress]");
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const spySections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      const target = id ? document.querySelector(id) : null;
      return target ? { link, target } : null;
    })
    .filter(Boolean);

  let scrollTicking = false;
  function onScrollUpdate() {
    scrollTicking = false;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    const anchorY = scrollTop + 140;
    const atBottom =
      scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 40;
    let activeIdx = 0;
    if (atBottom && spySections.length > 0) {
      activeIdx = spySections.length - 1;
    } else {
      spySections.forEach((item, idx) => {
        if (item.target.offsetTop <= anchorY) {
          activeIdx = idx;
        }
      });
    }
    spySections.forEach((item, idx) => {
      item.link.classList.toggle("active", idx === activeIdx && scrollTop > 120);
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(onScrollUpdate);
      }
    },
    { passive: true }
  );
  onScrollUpdate();

  /* ------------------------------------------------------------------------
     REVEAL ON SCROLL & BENTO SPOTLIGHT
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll("[data-reveal]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("revealed"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  if (!prefersReducedMotion) {
    document.querySelectorAll("[data-spotlight]").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty("--mx", `${x}px`);
        card.style.setProperty("--my", `${y}px`);
      });
    });
  }

  /* ------------------------------------------------------------------------
     MOBILE MENU DRAWER
     ------------------------------------------------------------------------ */
  const menuWrap = document.querySelector("[data-menu]");
  const menuBtn = document.querySelector("[data-menu-btn]");

  function closeMobileMenu() {
    if (!menuWrap) return;
    menuWrap.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  }

  menuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!menuWrap) return;
    const isOpen = menuWrap.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  document.addEventListener("click", (e) => {
    if (menuWrap && !menuWrap.contains(e.target)) {
      closeMobileMenu();
    }
  });

  menuWrap?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ------------------------------------------------------------------------
     ENS PRODUCTION WORK EXPLORER TABS
     ------------------------------------------------------------------------ */
  const workTabs = Array.from(document.querySelectorAll("[data-work-tab]"));
  const workKicker = document.querySelector("[data-work-kicker]");
  const workTitle = document.querySelector("[data-work-title]");
  const workTags = document.querySelector("[data-work-tags]");
  const workSummary = document.querySelector("[data-work-summary]");
  const workPipeline = document.querySelector("[data-work-pipeline]");
  const workBullets = document.querySelector("[data-work-bullets]");

  function renderWorkPanel(key) {
    const item = WORK_ITEMS[key];
    if (!item) return;

    workTabs.forEach((tab) => {
      const isActive = tab.getAttribute("data-work-tab") === key;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    if (workKicker) workKicker.textContent = item.kicker;
    if (workTitle) workTitle.textContent = item.title;
    if (workSummary) workSummary.textContent = item.summary;

    if (workTags) {
      workTags.replaceChildren();
      item.tags.forEach((t, idx) => {
        const span = document.createElement("span");
        span.className = idx === 0 ? "tag tag-accent" : "tag";
        span.textContent = t;
        workTags.appendChild(span);
      });
    }

    if (workPipeline) {
      workPipeline.replaceChildren();
      item.pipeline.forEach((node, idx) => {
        const box = document.createElement("div");
        box.className = "pipeline-node";

        const stepEl = document.createElement("span");
        stepEl.className = "node-step";
        stepEl.textContent = node.step;

        const titleEl = document.createElement("strong");
        titleEl.textContent = node.title;

        const subEl = document.createElement("span");
        subEl.textContent = node.sub;

        box.append(stepEl, titleEl, subEl);
        workPipeline.appendChild(box);

        if (idx < item.pipeline.length - 1) {
          const arrow = document.createElement("div");
          arrow.className = "pipeline-arrow";
          arrow.setAttribute("aria-hidden", "true");
          arrow.textContent = "→";
          workPipeline.appendChild(arrow);
        }
      });
    }

    if (workBullets) {
      workBullets.replaceChildren();
      item.bullets.forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        workBullets.appendChild(li);
      });
    }
  }

  workTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-work-tab");
      if (key) renderWorkPanel(key);
    });
  });

  /* ------------------------------------------------------------------------
     PROJECT CATEGORY FILTERS
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll("[data-project-id]"));

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach((b) => b.classList.toggle("active", b === btn));

      projectCards.forEach((card) => {
        const cats = (card.getAttribute("data-category") || "").split(/\s+/);
        const match = filter === "all" || cats.includes(filter);
        card.classList.toggle("is-filtered-out", !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     PROJECT ARCHITECTURE MODAL & PORTRAIT LIGHTBOX
     ------------------------------------------------------------------------ */
  const projectModal = document.querySelector("[data-project-modal]");
  const modalKicker = document.querySelector("[data-modal-kicker]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalSummary = document.querySelector("[data-modal-summary]");
  const modalHighlights = document.querySelector("[data-modal-highlights]");
  const modalStack = document.querySelector("[data-modal-stack]");
  const modalGithub = document.querySelector("[data-modal-github]");

  function openProjectModal(projectId) {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !projectModal) return;

    lastFocusedEl = document.activeElement;
    if (modalKicker) modalKicker.textContent = data.kicker;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalSummary) modalSummary.textContent = data.summary;
    if (modalGithub) {
      const targetUrl = data.link || data.github;
      const labelSpan = modalGithub.querySelector("span");
      if (targetUrl) {
        modalGithub.hidden = false;
        modalGithub.setAttribute("href", targetUrl);
        if (labelSpan) {
          labelSpan.textContent = data.linkLabel || "Open Repository on GitHub";
        }
      } else {
        modalGithub.hidden = true;
        modalGithub.removeAttribute("href");
      }
    }

    if (modalHighlights) {
      modalHighlights.replaceChildren();
      data.highlights.forEach((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        modalHighlights.appendChild(li);
      });
    }

    if (modalStack) {
      modalStack.replaceChildren();
      data.stack.forEach((tech) => {
        const pill = document.createElement("span");
        pill.className = "stack-pill";
        pill.textContent = tech;
        modalStack.appendChild(pill);
      });
    }

    projectModal.hidden = false;
    document.body.style.overflow = "hidden";
    projectModal.querySelector("[data-close-project]")?.focus();
  }

  function closeProjectModal() {
    if (!projectModal || projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-open-project");
      if (id) openProjectModal(id);
    });
  });

  document.querySelectorAll("[data-close-project]").forEach((btn) => {
    btn.addEventListener("click", closeProjectModal);
  });

  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  // Portrait Lightbox
  const lightboxModal = document.querySelector("[data-lightbox-modal]");
  const openLightboxBtn = document.querySelector("[data-open-lightbox]");
  const closeLightboxBtn = document.querySelector("[data-close-lightbox]");

  function openLightbox() {
    if (!lightboxModal) return;
    lastFocusedEl = document.activeElement;
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeLightboxBtn?.focus();
  }

  function closeLightbox() {
    if (!lightboxModal || lightboxModal.hidden) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  openLightboxBtn?.addEventListener("click", openLightbox);
  closeLightboxBtn?.addEventListener("click", closeLightbox);
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Embedded Resume Modal
  const resumeModal = document.querySelector("[data-resume-modal]");
  const resumeFrame = document.querySelector("[data-resume-frame]");
  const printResumeBtn = document.querySelector("[data-print-resume]");

  function openResumeModal() {
    if (!resumeModal) return;
    closeMobileMenu();
    lastFocusedEl = document.activeElement;
    if (resumeFrame && !resumeFrame.getAttribute("src")) {
      resumeFrame.setAttribute("src", "./resume.html");
    }
    resumeModal.hidden = false;
    document.body.style.overflow = "hidden";
    resumeModal.querySelector("[data-close-resume]")?.focus();
  }

  function closeResumeModal() {
    if (!resumeModal || resumeModal.hidden) return;
    resumeModal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-open-resume]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openResumeModal();
    });
  });

  document.querySelectorAll("[data-close-resume]").forEach((btn) => {
    btn.addEventListener("click", closeResumeModal);
  });

  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });

  printResumeBtn?.addEventListener("click", () => {
    try {
      resumeFrame?.contentWindow?.focus();
      resumeFrame?.contentWindow?.print();
    } catch (_) {
      window.open("./resume_anukalp.pdf", "_blank", "noopener,noreferrer");
    }
  });

  /* ------------------------------------------------------------------------
     COPY TO CLIPBOARD BUTTONS
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      const label = btn.getAttribute("data-copy-label") || "Value";
      if (!value) return;

      const ok = await copyToClipboard(value);
      if (ok) {
        showToast(`${label} copied: ${value}`);
        const textSpan = btn.querySelector("[data-copy-text]");
        const original = textSpan ? textSpan.textContent : btn.textContent;
        if (textSpan) {
          textSpan.textContent = "Copied!";
          window.setTimeout(() => {
            textSpan.textContent = original;
          }, 1800);
        } else if (btn.classList.contains("copy-mini")) {
          btn.textContent = "Copied";
          window.setTimeout(() => {
            btn.textContent = original;
          }, 1800);
        }
      } else {
        showToast(`Could not copy automatically — ${value}`);
      }
    });
  });

  /* ------------------------------------------------------------------------
     COMMAND PALETTE (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const paletteEl = document.querySelector("[data-palette]");
  const paletteInput = document.querySelector("[data-palette-input]");
  const paletteList = document.querySelector("[data-palette-list]");

  const PALETTE_COMMANDS = [
    {
      label: "Go to Production Work & ONDC Systems",
      cat: "Navigate",
      keywords: "work experience ens ondc metabase",
      run: () => document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Go to Selected Engineering Projects",
      cat: "Navigate",
      keywords: "projects builds github open source",
      run: () => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Go to Technical Stack & Capabilities",
      cat: "Navigate",
      keywords: "skills stack python java docker",
      run: () => document.querySelector("#capabilities")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Go to Education & Certifications",
      cat: "Navigate",
      keywords: "education mca bca certifications gdc",
      run: () => document.querySelector("#background")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Go to Contact & Message Form",
      cat: "Navigate",
      keywords: "contact email whatsapp form",
      run: () => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      label: "Open Live Site: EcoLith Energy (ecolithenergy.com)",
      cat: "Live",
      keywords: "ecolith energy battery ecommerce live site redirect",
      run: () => window.open("https://ecolithenergy.com", "_blank", "noopener,noreferrer"),
    },
    {
      label: "Inspect Project: EcoLith Energy",
      cat: "Project",
      keywords: "ecolith energy node postgres redis docker",
      run: () => openProjectModal("ecolith-energy"),
    },
    {
      label: "Inspect Project: EviValue — AI Evidence Workflows",
      cat: "Project",
      keywords: "evivalue ai agent rag fastapi nextjs",
      run: () => openProjectModal("evivalue-ai"),
    },
    {
      label: "Inspect Project: Face Recognition ERP",
      cat: "Project",
      keywords: "face recognition erp biometric opencv mysql",
      run: () => openProjectModal("face-erp"),
    },
    {
      label: "Inspect Project: Brain Tumor Detection (CNN)",
      cat: "Project",
      keywords: "brain tumor mri cnn deep learning",
      run: () => openProjectModal("brain-tumor"),
    },
    {
      label: "Inspect Project: School Management System",
      cat: "Project",
      keywords: "school management pyqt5 python",
      run: () => openProjectModal("school-mgmt"),
    },
    {
      label: "Inspect Project: Vehicle Speed & Traffic Counter",
      cat: "Project",
      keywords: "vehicle speed iot c++ ultrasonic",
      run: () => openProjectModal("vehicle-iot"),
    },
    {
      label: "Copy Email (thakuranukalp848@outlook.com)",
      cat: "Action",
      keywords: "copy email outlook contact",
      run: async () => {
        const ok = await copyToClipboard("thakuranukalp848@outlook.com");
        showToast(ok ? "Copied thakuranukalp848@outlook.com" : "thakuranukalp848@outlook.com");
      },
    },
    {
      label: "Copy Phone / WhatsApp (+91 7301913950)",
      cat: "Action",
      keywords: "copy phone call whatsapp",
      run: async () => {
        const ok = await copyToClipboard("+917301913950");
        showToast(ok ? "Copied +917301913950" : "+917301913950");
      },
    },
    {
      label: "Toggle Light / Dark Theme",
      cat: "Theme",
      keywords: "theme dark light appearance",
      run: toggleTheme,
    },
    {
      label: "View Embedded Resume",
      cat: "Resume",
      keywords: "resume cv pdf view embedded print",
      run: openResumeModal,
    },
    {
      label: "Open GitHub Profile",
      cat: "Link",
      keywords: "github repos code",
      run: () => window.open("https://github.com/anukalpthakur", "_blank", "noopener,noreferrer"),
    },
    {
      label: "Open LinkedIn Profile",
      cat: "Link",
      keywords: "linkedin profile",
      run: () => window.open("https://linkedin.com/in/anukalp", "_blank", "noopener,noreferrer"),
    },
  ];

  let filteredCommands = [...PALETTE_COMMANDS];
  let selectedIdx = 0;

  function renderPaletteList() {
    if (!paletteList) return;
    paletteList.replaceChildren();

    if (filteredCommands.length === 0) {
      const empty = document.createElement("div");
      empty.className = "palette-empty";
      empty.textContent = "No matching commands found.";
      paletteList.appendChild(empty);
      return;
    }

    filteredCommands.forEach((cmd, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = idx === selectedIdx ? "palette-item selected" : "palette-item";
      btn.setAttribute("role", "option");
      btn.setAttribute("aria-selected", idx === selectedIdx ? "true" : "false");

      const left = document.createElement("span");
      left.className = "palette-item-left";
      left.textContent = cmd.label;

      const cat = document.createElement("span");
      cat.className = "palette-cat";
      cat.textContent = cmd.cat;

      btn.append(left, cat);
      btn.addEventListener("click", () => executeCommand(idx));
      btn.addEventListener("mouseenter", () => {
        selectedIdx = idx;
        updateSelectedRow();
      });

      paletteList.appendChild(btn);
    });
  }

  function updateSelectedRow() {
    if (!paletteList) return;
    const rows = paletteList.querySelectorAll(".palette-item");
    rows.forEach((row, idx) => {
      const isSel = idx === selectedIdx;
      row.classList.toggle("selected", isSel);
      row.setAttribute("aria-selected", isSel ? "true" : "false");
      if (isSel) {
        row.scrollIntoView({ block: "nearest" });
      }
    });
  }

  function openPalette() {
    if (!paletteEl) return;
    lastFocusedEl = document.activeElement;
    filteredCommands = [...PALETTE_COMMANDS];
    selectedIdx = 0;
    if (paletteInput) paletteInput.value = "";
    renderPaletteList();
    paletteEl.hidden = false;
    document.body.style.overflow = "hidden";
    paletteInput?.focus();
  }

  function closePalette() {
    if (!paletteEl || paletteEl.hidden) return;
    paletteEl.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function executeCommand(idx) {
    const cmd = filteredCommands[idx];
    if (!cmd) return;
    closePalette();
    cmd.run();
  }

  document.querySelectorAll("[data-open-palette]").forEach((btn) => {
    btn.addEventListener("click", openPalette);
  });

  paletteEl?.addEventListener("click", (e) => {
    if (e.target === paletteEl) closePalette();
  });

  paletteInput?.addEventListener("input", () => {
    const q = paletteInput.value.trim().toLowerCase();
    filteredCommands = q
      ? PALETTE_COMMANDS.filter(
          (c) =>
            c.label.toLowerCase().includes(q) ||
            c.cat.toLowerCase().includes(q) ||
            c.keywords.toLowerCase().includes(q)
        )
      : [...PALETTE_COMMANDS];
    selectedIdx = 0;
    renderPaletteList();
  });

  paletteInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        selectedIdx = (selectedIdx + 1) % filteredCommands.length;
        updateSelectedRow();
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (filteredCommands.length > 0) {
        selectedIdx = (selectedIdx - 1 + filteredCommands.length) % filteredCommands.length;
        updateSelectedRow();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(selectedIdx);
    }
  });

  /* ------------------------------------------------------------------------
     GLOBAL KEYBOARD SHORTCUTS
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (paletteEl && !paletteEl.hidden) {
        closePalette();
      } else {
        closeProjectModal();
        closeResumeModal();
        closeLightbox();
        closeMobileMenu();
        openPalette();
      }
      return;
    }

    if (e.key === "Escape") {
      closeMobileMenu();
      closePalette();
      closeProjectModal();
      closeResumeModal();
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     CONTACT FORM (AJAX FormSubmit + Clean Status & Mailto Fallback)
     ------------------------------------------------------------------------ */
  const contactForm = document.querySelector("[data-contact-form]");
  const submitBtn = document.querySelector("[data-submit-btn]");
  const formStatus = document.querySelector("[data-form-status]");

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!formStatus || !submitBtn) return;

    const formData = new FormData(contactForm);
    const name = String(formData.get("Name") || "").trim();
    const email = String(formData.get("Email") || "").trim();
    const code = String(formData.get("CountryCode") || "+91").trim();
    const phone = String(formData.get("WhatsApp") || "").trim();
    const message = String(formData.get("Message") || "").trim();

    if (!name || !email || !message) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please fill in your name, email, and message.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.className = "form-status error";
      formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    const btnText = submitBtn.querySelector("span");
    const originalBtnLabel = btnText ? btnText.textContent : "Send Message";
    submitBtn.disabled = true;
    if (btnText) btnText.textContent = "Sending...";
    formStatus.className = "form-status";
    formStatus.textContent = "Submitting your message...";

    try {
      const response = await fetch("https://formsubmit.co/ajax/thakuranukalp848@outlook.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: name,
          Email: email,
          Phone: phone ? `${code} ${phone}` : "Not provided",
          Message: message,
          _subject: `Portfolio Inquiry from ${name}`,
          _captcha: "false",
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      formStatus.className = "form-status success";
      formStatus.textContent = "Message sent! Thanks for reaching out.";
      showToast("Message delivered successfully");
      contactForm.reset();
    } catch (_) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\nPhone: ${phone ? `${code} ${phone}` : "N/A"}\n\n${message}`
      );
      formStatus.className = "form-status error";
      formStatus.replaceChildren();
      const msg = document.createTextNode("Direct delivery unavailable right now — ");
      const mailLink = document.createElement("a");
      mailLink.href = `mailto:thakuranukalp848@outlook.com?subject=${subject}&body=${body}`;
      mailLink.textContent = "open in your email app";
      mailLink.style.textDecoration = "underline";
      formStatus.append(msg, mailLink);
    } finally {
      submitBtn.disabled = false;
      if (btnText) btnText.textContent = originalBtnLabel;
    }
  });
})();
