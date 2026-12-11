/* ============================================================================
   PORTFOLIO APPLICATION SCRIPT
   - Hydrates sections from window.PORTFOLIO_DATA
   - Mobile hamburger menu
   - Active nav link highlight on scroll (IntersectionObserver)
   - Scroll-reveal animations respecting prefers-reduced-motion
   - Dark-mode toggle inverting yellow (#ffe17c) & charcoal (#171e19)
   - Contact form (Formspree + mailto fallback)
   ============================================================================ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* --------------------------------------------------------------------------
     HELPERS
     -------------------------------------------------------------------------- */
  const qs = (sel, parent = document) => parent.querySelector(sel);
  const qsa = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function makeIcon(iconName, size = 18) {
    const icon = document.createElement("iconify-icon");
    icon.setAttribute("icon", iconName);
    icon.setAttribute("width", String(size));
    icon.setAttribute("height", String(size));
    icon.setAttribute("aria-hidden", "true");
    return icon;
  }

  function buildProjectPreviewSvg(variant, title) {
    const palette = {
      sage: { bg: "#ffffff", bar: "#ffe17c", accent: "#171e19" },
      yellow: { bg: "#ffffff", bar: "#b7c6c2", accent: "#171e19" },
      dark: { bg: "#272727", bar: "#ffe17c", accent: "#b7c6c2" },
    }[variant] || { bg: "#ffffff", bar: "#ffe17c", accent: "#171e19" };

    const safeTitle = String(title).replace(/[<>&"']/g, "");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 320" width="600" height="320">
        <rect width="600" height="320" fill="${palette.bg}" />
        <rect x="0" y="0" width="600" height="44" fill="${palette.bar}" />
        <line x1="0" y1="44" x2="600" y2="44" stroke="#000000" stroke-width="3" />
        <circle cx="24" cy="22" r="7" fill="#ff5f56" stroke="#000" stroke-width="2" />
        <circle cx="46" cy="22" r="7" fill="#ffe17c" stroke="#000" stroke-width="2" />
        <circle cx="68" cy="22" r="7" fill="#4ade80" stroke="#000" stroke-width="2" />
        <rect x="28" y="70" width="320" height="36" rx="6" fill="${palette.bar}" stroke="#000" stroke-width="3" />
        <rect x="28" y="124" width="544" height="22" rx="4" fill="${palette.accent}" opacity="0.2" />
        <rect x="28" y="160" width="420" height="22" rx="4" fill="${palette.accent}" opacity="0.15" />
        <rect x="28" y="210" width="165" height="76" rx="8" fill="${palette.bar}" stroke="#000" stroke-width="3" />
        <rect x="216" y="210" width="165" height="76" rx="8" fill="#b7c6c2" stroke="#000" stroke-width="3" />
        <rect x="404" y="210" width="168" height="76" rx="8" fill="${palette.bg}" stroke="#000" stroke-width="3" />
        <text x="42" y="94" font-family="sans-serif" font-weight="700" font-size="16" fill="#000000">${safeTitle}</text>
      </svg>
    `.trim();

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  /* --------------------------------------------------------------------------
     1. HYDRATE HEAD / NAV / HERO / MARQUEE
     -------------------------------------------------------------------------- */
  function hydrateMetaAndNav() {
    document.title = DATA.meta.siteTitle;
    const descMeta = qs('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", DATA.meta.description);

    const logoText = qs("#brand-logo-text");
    if (logoText) logoText.textContent = DATA.brand.logoText;

    const resumeBtns = [qs("#header-resume-btn"), qs("#mobile-resume-btn")];
    resumeBtns.forEach((btn) => {
      if (btn) btn.setAttribute("href", DATA.brand.resumeUrl);
    });

    const renderNavItems = (container, linkClass) => {
      if (!container) return;
      container.innerHTML = "";
      DATA.navLinks.forEach((item) => {
        const li = el("li");
        const a = el("a", linkClass, item.label);
        a.setAttribute("href", item.href);
        li.appendChild(a);
        container.appendChild(li);
      });
    };

    renderNavItems(qs("#desktop-nav-list"), "nav-link");
    renderNavItems(qs("#mobile-nav-list"), "mobile-nav-link");
  }

  function hydrateHero() {
    const badge = qs("#hero-badge span:last-child");
    if (badge) badge.textContent = DATA.hero.badge;

    const titleEl = qs("#hero-title");
    if (titleEl) {
      titleEl.innerHTML = "";
      titleEl.appendChild(document.createTextNode(DATA.hero.headlinePrefix + " "));
      const outlined = el("span", "text-outline", DATA.hero.headlineOutlined);
      titleEl.appendChild(outlined);
      titleEl.appendChild(document.createTextNode(" " + DATA.hero.headlineSuffix));
    }

    const introEl = qs("#hero-intro");
    if (introEl) introEl.textContent = DATA.hero.intro;

    const primaryCta = qs("#hero-primary-cta");
    if (primaryCta) {
      primaryCta.setAttribute("href", DATA.hero.primaryCta.href);
      const labelSpan = qs("span", primaryCta);
      if (labelSpan) labelSpan.textContent = DATA.hero.primaryCta.label;
    }

    const secondaryCta = qs("#hero-secondary-cta");
    if (secondaryCta) {
      secondaryCta.setAttribute("href", DATA.hero.secondaryCta.href);
      const labelSpan = qs("span", secondaryCta);
      if (labelSpan) labelSpan.textContent = DATA.hero.secondaryCta.label;
    }

    const filenameEl = qs("#mockup-filename");
    if (filenameEl) filenameEl.textContent = DATA.hero.codeMockup.filename;

    const statusEl = qs("#mockup-footer-status");
    if (statusEl) statusEl.textContent = DATA.hero.codeMockup.footerStatus;

    const codeContainer = qs("#mockup-code-lines");
    if (codeContainer) {
      codeContainer.innerHTML = "";
      DATA.hero.codeMockup.lines.forEach((line) => {
        const row = el("span", "code-line");
        row.appendChild(el("span", "line-num", line.num));
        row.appendChild(el("span", "line-code", line.code));
        codeContainer.appendChild(row);
      });
    }
  }

  function hydrateMarquee() {
    const track = qs("#marquee-track");
    if (!track) return;
    track.innerHTML = "";

    const buildGroup = (isDuplicate) => {
      const group = el("div", "marquee-group");
      if (isDuplicate) group.setAttribute("aria-hidden", "true");
      DATA.marqueeTech.forEach((tech) => {
        const item = el("span", "marquee-item");
        item.appendChild(el("span", "", tech));
        const sep = el("span", "marquee-sep");
        sep.appendChild(makeIcon("lucide:zap", 18));
        item.appendChild(sep);
        group.appendChild(item);
      });
      return group;
    };

    // Duplicate list so infinite marquee loops seamlessly
    track.appendChild(buildGroup(false));
    track.appendChild(buildGroup(true));
  }

  /* --------------------------------------------------------------------------
     2. HYDRATE ABOUT / SKILLS / PROCESS / PROJECTS / EXPERIENCE / CONTACT
     -------------------------------------------------------------------------- */
  function hydrateAbout() {
    qs("#about-eyebrow").textContent = DATA.about.eyebrow;
    qs("#about-heading").textContent = DATA.about.heading;
    qs("#about-location").textContent = DATA.about.location;
    qs("#about-focus").textContent = DATA.about.currentFocus;
    qs("#about-bio").textContent = DATA.about.bio;

    qs("#problem-label").textContent = DATA.about.problemCard.label;
    qs("#problem-title").textContent = DATA.about.problemCard.title;
    const problemList = qs("#problem-list");
    problemList.innerHTML = "";
    DATA.about.problemCard.points.forEach((pt) => {
      const li = el("li");
      li.appendChild(makeIcon("lucide:x-circle", 18));
      li.appendChild(el("span", "", pt));
      problemList.appendChild(li);
    });

    qs("#work-label").textContent = DATA.about.workCard.label;
    qs("#work-title").textContent = DATA.about.workCard.title;
    const workList = qs("#work-list");
    workList.innerHTML = "";
    DATA.about.workCard.points.forEach((pt) => {
      const li = el("li");
      li.appendChild(makeIcon("lucide:check-circle-2", 18));
      li.appendChild(el("span", "", pt));
      workList.appendChild(li);
    });
  }

  function hydrateSkills() {
    qs("#skills-eyebrow").textContent = DATA.skills.eyebrow;
    qs("#skills-heading").textContent = DATA.skills.heading;
    qs("#skills-subheading").textContent = DATA.skills.subheading;

    const grid = qs("#skills-grid");
    grid.innerHTML = "";

    DATA.skills.items.forEach((skill) => {
      const card = el("article", "skill-card reveal");
      const iconBox = el("div", "skill-icon-box");
      iconBox.appendChild(makeIcon(skill.icon, 24));
      card.appendChild(iconBox);

      card.appendChild(el("h3", "skill-title", skill.title));
      card.appendChild(el("p", "skill-desc", skill.description));

      const tags = el("div", "tag-row");
      skill.tags.forEach((t) => tags.appendChild(el("span", "tag-chip", t)));
      card.appendChild(tags);

      grid.appendChild(card);
    });
  }

  function hydrateProcess() {
    qs("#process-eyebrow").textContent = DATA.process.eyebrow;
    qs("#process-heading").textContent = DATA.process.heading;

    const container = qs("#process-steps");
    container.innerHTML = "";

    DATA.process.steps.forEach((step) => {
      const card = el("article", "process-step reveal");
      card.appendChild(el("div", "step-circle", step.number));
      card.appendChild(el("h3", "step-title", step.title));
      card.appendChild(el("p", "step-desc", step.description));
      container.appendChild(card);
    });
  }

  function hydrateProjects() {
    qs("#projects-eyebrow").textContent = DATA.projects.eyebrow;
    qs("#projects-heading").textContent = DATA.projects.heading;
    qs("#projects-subheading").textContent = DATA.projects.subheading;

    const grid = qs("#projects-grid");
    grid.innerHTML = "";

    DATA.projects.items.forEach((project) => {
      const classes = ["project-card", `project-card--${project.variant}`, "reveal"];
      if (project.featured) classes.push("project-card--raised");

      const card = el("article", classes.join(" "));

      // Lazy-loaded SVG preview with explicit width/height and alt text
      const previewWrap = el("div", "project-preview-wrap");
      const img = el("img", "project-preview-img");
      img.setAttribute("src", buildProjectPreviewSvg(project.variant, project.title));
      img.setAttribute("alt", project.imageAlt);
      img.setAttribute("loading", "lazy");
      img.setAttribute("width", "600");
      img.setAttribute("height", "320");
      previewWrap.appendChild(img);
      card.appendChild(previewWrap);

      card.appendChild(el("span", "project-tag", project.tag));
      card.appendChild(el("h3", "project-title", project.title));
      card.appendChild(el("p", "project-desc", project.description));

      const stackRow = el("div", "tag-row");
      project.stack.forEach((tech) => stackRow.appendChild(el("span", "tag-chip", tech)));
      card.appendChild(stackRow);

      const actions = el("div", "project-actions");
      const demoBtn = el("a", project.variant === "dark" ? "btn btn-accent" : "btn btn-dark");
      demoBtn.setAttribute("href", project.demoUrl);
      demoBtn.setAttribute("target", "_blank");
      demoBtn.setAttribute("rel", "noopener noreferrer");
      demoBtn.appendChild(el("span", "", "Live Demo"));
      demoBtn.appendChild(makeIcon("lucide:external-link", 16));

      const repoBtn = el("a", "btn btn-light");
      repoBtn.setAttribute("href", project.githubUrl);
      repoBtn.setAttribute("target", "_blank");
      repoBtn.setAttribute("rel", "noopener noreferrer");
      repoBtn.appendChild(makeIcon("lucide:github", 16));
      repoBtn.appendChild(el("span", "", "GitHub"));

      actions.appendChild(demoBtn);
      actions.appendChild(repoBtn);
      card.appendChild(actions);

      grid.appendChild(card);
    });
  }

  function hydrateExperience() {
    qs("#experience-eyebrow").textContent = DATA.experience.eyebrow;
    qs("#experience-heading").textContent = DATA.experience.heading;
    qs("#experience-subheading").textContent = DATA.experience.subheading;

    const grid = qs("#experience-grid");
    grid.innerHTML = "";

    DATA.experience.cards.forEach((item) => {
      const card = el("article", "asymmetric-card reveal");

      const top = el("div", "exp-card-top");
      const cat = el("span", "exp-category");
      cat.appendChild(makeIcon(item.icon, 14));
      cat.appendChild(el("span", "", item.category));
      top.appendChild(cat);
      top.appendChild(el("span", "exp-period", item.period));
      card.appendChild(top);

      card.appendChild(el("h3", "exp-title", item.title));
      card.appendChild(el("p", "exp-org", item.organization));
      card.appendChild(el("p", "exp-summary", item.summary));

      if (item.demoUrl || item.githubUrl) {
        const links = el("div", "exp-links");
        if (item.demoUrl) {
          const demoBtn = el("a", "btn btn-dark btn-sm");
          demoBtn.setAttribute("href", item.demoUrl);
          demoBtn.setAttribute("target", "_blank");
          demoBtn.setAttribute("rel", "noopener noreferrer");
          demoBtn.appendChild(el("span", "", "Live Demo"));
          demoBtn.appendChild(makeIcon("lucide:external-link", 15));
          links.appendChild(demoBtn);
        }
        if (item.githubUrl) {
          const repoBtn = el("a", "btn btn-light btn-sm");
          repoBtn.setAttribute("href", item.githubUrl);
          repoBtn.setAttribute("target", "_blank");
          repoBtn.setAttribute("rel", "noopener noreferrer");
          repoBtn.appendChild(makeIcon("lucide:github", 15));
          repoBtn.appendChild(el("span", "", "GitHub"));
          links.appendChild(repoBtn);
        }
        card.appendChild(links);
      }

      grid.appendChild(card);
    });
  }

  function hydrateContactAndFooter() {
    qs("#contact-badge").textContent = DATA.contact.badge;

    const contactTitle = qs("#contact-title");
    contactTitle.innerHTML = "";
    contactTitle.appendChild(document.createTextNode(DATA.contact.headlinePrefix + " "));
    contactTitle.appendChild(el("span", "text-outline", DATA.contact.headlineOutlined));

    qs("#contact-subtitle").textContent = DATA.contact.subtitle;
    qs("#contact-email-btn").setAttribute("href", `mailto:${DATA.contact.email}`);
    qs("#contact-linkedin-btn").setAttribute("href", DATA.contact.linkedinUrl);

    qs("#footer-logo-text").textContent = DATA.brand.logoText;
    qs("#footer-bio").textContent = DATA.footer.shortBio;
    qs("#footer-owner").textContent = DATA.brand.name;
    qs("#current-year").textContent = String(new Date().getFullYear());

    const footerLinks = qs("#footer-nav-links");
    footerLinks.innerHTML = "";
    DATA.navLinks.forEach((item) => {
      const li = el("li");
      const a = el("a", "", item.label);
      a.setAttribute("href", item.href);
      li.appendChild(a);
      footerLinks.appendChild(li);
    });

    const socialContainer = qs("#footer-socials");
    socialContainer.innerHTML = "";
    DATA.footer.socials.forEach((s) => {
      const a = el("a", "icon-btn");
      a.setAttribute("href", s.url);
      a.setAttribute("aria-label", s.label);
      a.setAttribute("title", s.label);
      if (!s.url.startsWith("mailto:")) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
      a.appendChild(makeIcon(s.icon, 18));
      socialContainer.appendChild(a);
    });
  }

  /* --------------------------------------------------------------------------
     3. MOBILE HAMBURGER MENU
     -------------------------------------------------------------------------- */
  function setupMobileMenu() {
    const toggleBtn = qs("#mobile-menu-toggle");
    const menu = qs("#mobile-menu");
    const icon = qs("#menu-toggle-icon");
    if (!toggleBtn || !menu) return;

    const setMenuOpen = (isOpen) => {
      menu.hidden = !isOpen;
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      toggleBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      if (icon) icon.setAttribute("icon", isOpen ? "lucide:x" : "lucide:menu");
    };

    toggleBtn.addEventListener("click", () => {
      const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!currentlyOpen);
    });

    qsa(".mobile-nav-link", menu).forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. ACTIVE NAV LINK HIGHLIGHT ON SCROLL
     -------------------------------------------------------------------------- */
  function setupScrollSpy() {
    const sections = qsa("main section[id]");
    const navLinks = qsa(".nav-link, .mobile-nav-link");
    if (!sections.length || !navLinks.length) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", matches);
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0.01,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* --------------------------------------------------------------------------
     5. SCROLL-REVEAL ANIMATIONS (RESPECTING PREFERS-REDUCED-MOTION)
     -------------------------------------------------------------------------- */
  function setupScrollReveal() {
    const targets = qsa(".reveal");
    if (!targets.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((node) => observer.observe(node));
  }

  /* --------------------------------------------------------------------------
     6. DARK-MODE TOGGLE (INVERTS YELLOW & CHARCOAL)
     -------------------------------------------------------------------------- */
  function setupThemeToggle() {
    const toggleBtn = qs("#theme-toggle");
    const icon = qs("#theme-icon");
    const root = document.documentElement;
    if (!toggleBtn) return;

    const applyTheme = (theme) => {
      root.setAttribute("data-theme", theme);
      const isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      if (icon) icon.setAttribute("icon", isDark ? "lucide:sun" : "lucide:moon");
    };

    let savedTheme = "light";
    try {
      const stored = localStorage.getItem("mayank-portfolio-theme");
      if (stored === "dark" || stored === "light") savedTheme = stored;
    } catch (_) {
      // Ignore storage restrictions
    }
    applyTheme(savedTheme);

    toggleBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("mayank-portfolio-theme", next);
      } catch (_) {
        // Ignore storage restrictions
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. CONTACT FORM (FORMSPREE WITH MAILTO FALLBACK)
     -------------------------------------------------------------------------- */
  function setupContactForm() {
    const form = qs("#contact-form");
    const status = qs("#form-status");
    const submitBtn = qs("#contact-submit-btn");
    if (!form || !status) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      status.className = "form-status";
      status.textContent = "";

      const name = qs("#sender-name").value.trim();
      const email = qs("#sender-email").value.trim();
      const message = qs("#sender-message").value.trim();

      if (!name || !email || !message) {
        status.classList.add("is-error");
        status.textContent = "Please fill out your name, email, and message.";
        return;
      }

      const endpoint = DATA.contact.formspreeEndpoint;
      const hasFormspree =
        endpoint && endpoint.startsWith("https://") && !endpoint.includes("[FORMSPREE_ENDPOINT]");

      if (hasFormspree) {
        if (submitBtn) submitBtn.disabled = true;
        status.textContent = "Sending message...";
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ name, email, message }),
          });

          if (res.ok) {
            status.classList.add("is-success");
            status.textContent = "Message sent! Thanks for reaching out.";
            form.reset();
          } else {
            throw new Error("Formspree returned an error");
          }
        } catch (_) {
          status.classList.add("is-error");
          status.textContent = "Could not submit via form. Please use the Email Me button.";
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // Graceful mailto fallback while [FORMSPREE_ENDPOINT] is unconfigured
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${DATA.contact.email}?subject=${subject}&body=${body}`;
      status.classList.add("is-success");
      status.textContent = "Opening your email client with your pre-filled message.";
    });
  }

  /* --------------------------------------------------------------------------
     8. RESPONSIVE SPIDER-MAN SLOT (Beside photo on mobile <640px, Hero top on >=640px)
     -------------------------------------------------------------------------- */
  function setupResponsiveSpidey() {
    const heroSection = qs("#hero");
    const photoBand = qs("#hero-photo-band");
    const spideyStage = qs(".spidey-stage");
    if (!heroSection || !photoBand || !spideyStage) return;

    const mobileMq = window.matchMedia("(max-width: 639px)");

    const updateSpideyDrop = () => {
      if (!mobileMq.matches) {
        spideyStage.style.removeProperty("--spidey-drop");
        return;
      }
      const heroRect = heroSection.getBoundingClientRect();
      const stageRect = spideyStage.getBoundingClientRect();
      let offsetY = 0;
      const heroCopy = qs(".hero-copy", heroSection);
      if (heroCopy) {
        const tf = getComputedStyle(heroCopy).transform;
        if (tf && tf !== "none" && typeof DOMMatrixReadOnly !== "undefined") {
          offsetY = new DOMMatrixReadOnly(tf).m42;
        }
      }
      const drop = Math.max(0, Math.round(stageRect.top - heroRect.top - offsetY));
      spideyStage.style.setProperty("--spidey-drop", `${drop}px`);
    };

    const placeSpidey = (isMobile) => {
      if (isMobile) {
        if (spideyStage.parentElement !== photoBand) {
          photoBand.appendChild(spideyStage);
        }
        requestAnimationFrame(updateSpideyDrop);
      } else {
        if (spideyStage.parentElement !== heroSection) {
          heroSection.insertBefore(spideyStage, heroSection.firstElementChild);
        }
        spideyStage.style.removeProperty("--spidey-drop");
      }
    };

    placeSpidey(mobileMq.matches);
    mobileMq.addEventListener("change", (event) => placeSpidey(event.matches));
    window.addEventListener("resize", updateSpideyDrop);
    window.addEventListener("load", updateSpideyDrop);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateSpideyDrop);
    }
  }

  /* --------------------------------------------------------------------------
     INITIALIZE
     -------------------------------------------------------------------------- */
  hydrateMetaAndNav();
  hydrateHero();
  hydrateMarquee();
  hydrateAbout();
  hydrateSkills();
  hydrateProcess();
  hydrateProjects();
  hydrateExperience();
  hydrateContactAndFooter();

  setupMobileMenu();
  setupScrollSpy();
  setupScrollReveal();
  setupThemeToggle();
  setupContactForm();
  setupResponsiveSpidey();
})();

