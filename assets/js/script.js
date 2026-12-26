/* ==========================================================================
   RIGEL PORTFOLIO — INTERACTIONS, DATA RENDERING & ACCESSIBILITY
   Zero jQuery dependency required — clean vanilla ES6!
   ========================================================================== */
(function () {
  "use strict";

  const config = window.RIGEL_CONFIG || {};
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     1. UTILITIES
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pauseAllInlineVideos(exceptEl) {
    document.querySelectorAll("video").forEach((vid) => {
      if (vid !== exceptEl && !vid.paused) {
        vid.pause();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. SYNC STATS FROM CENTRAL CONFIG
     ------------------------------------------------------------------------ */
  function syncConfigStats() {
    if (!config.stats) return;
    document.querySelectorAll("[data-stat-key]").forEach((el) => {
      const key = el.getAttribute("data-stat-key");
      const entry = config.stats[key];
      if (!entry) return;
      el.setAttribute("data-count", String(entry.value));
      el.setAttribute("data-suffix", entry.suffix || "");
      el.textContent = `${entry.value}${entry.suffix || ""}`;
    });
  }

  /* ------------------------------------------------------------------------
     3. RENDER PERSONAL CINEMATIC FILMS FROM projects-data.js
     ------------------------------------------------------------------------ */
  function renderCinematicGallery() {
    const grid = document.getElementById("cinematic-grid");
    const projects = Array.isArray(config.cinematicProjects)
      ? config.cinematicProjects
      : [];
    if (!grid || !projects.length) return;

    grid.innerHTML = projects
      .map((film) => {
        const formatLabel = film.aspectRatio ? `${film.aspectRatio.replace(/\s/g, "")}` : "";
        const tags = (film.tools || [])
          .concat((film.techniques || []).slice(0, 2))
          .slice(0, 4)
          .map((t) => `<span class="tech-badge">${escapeHtml(t)}</span>`)
          .join("");

        return `
          <article class="film-card">
            <div class="film-media">
              <video
                src="${escapeHtml(film.videoSrc)}"
                poster="${escapeHtml(film.poster)}"
                controls
                preload="metadata"
                playsinline
                aria-label="${escapeHtml(film.title)} — ${escapeHtml(film.subtitle || "AI Cinematic Film")}">
                Your browser does not support inline playback for this video codec.
              </video>
              ${formatLabel ? `<span class="film-format-pill">${escapeHtml(formatLabel)} · ${escapeHtml(film.duration || "")}</span>` : ""}
            </div>
            <div class="film-body">
              <div class="film-body-top">
                <span class="film-category">${escapeHtml(film.category || "Personal Film")}</span>
                <span class="film-duration">${escapeHtml(film.resolution || "")}</span>
              </div>
              <h4>${escapeHtml(film.title)}</h4>
              <p>${escapeHtml(film.summary || "")}</p>
              <div class="tech-tags">${tags}</div>
              <div class="film-footer">
                <button type="button" class="film-detail-btn" data-film-id="${escapeHtml(film.id)}">
                  <span>Watch &amp; Film Details</span>
                  <i class="fas fa-arrow-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     4. NAVBAR, MOBILE DRAWER, SCROLL-SPY & SCROLL TOP
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById("site-header");
    const menuBtn = document.getElementById("menu");
    const menuIcon = menuBtn ? menuBtn.querySelector("i") : null;
    const navbar = document.getElementById("primary-nav");
    const navLinks = navbar ? Array.from(navbar.querySelectorAll('a[href^="#"]')) : [];
    const scrollTopBtn = document.getElementById("scroll-top");
    const sections = Array.from(document.querySelectorAll("main > section[id]"));

    function closeMenu() {
      if (!navbar || !menuBtn) return;
      navbar.classList.remove("nav-toggle");
      menuBtn.setAttribute("aria-expanded", "false");
      if (menuIcon) {
        menuIcon.classList.add("fa-bars");
        menuIcon.classList.remove("fa-times");
      }
    }

    if (menuBtn && navbar) {
      menuBtn.addEventListener("click", () => {
        const isOpen = navbar.classList.toggle("nav-toggle");
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        if (menuIcon) {
          menuIcon.classList.toggle("fa-bars", !isOpen);
          menuIcon.classList.toggle("fa-times", isOpen);
        }
      });
    }

    // Close mobile nav when clicking a link
    navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          closeMenu();
          target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
          });
        }
      });
    });

    // Smooth scroll for other internal anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      if (navbar && navbar.contains(anchor)) return;
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
          });
        }
      });
    });

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;

      if (header) header.classList.toggle("scrolled", y > 24);
      if (scrollTopBtn) scrollTopBtn.classList.toggle("active", y > 260);

      // Accurate scroll spy
      let activeId = sections.length ? sections[0].id : "";
      const marker = y + 180;
      for (let i = 0; i < sections.length; i++) {
        if (marker >= sections[i].offsetTop) {
          activeId = sections[i].id;
        }
      }
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("active", isMatch);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Close mobile menu on Escape or resize to desktop
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     5. ANIMATED COUNTERS (runs once when visible)
     ------------------------------------------------------------------------ */
  function initCounters() {
    const counters = Array.from(document.querySelectorAll("[data-count]"));
    if (!counters.length) return;

    function animateEl(el) {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";
      const target = Number(el.getAttribute("data-count")) || 0;
      const suffix = el.getAttribute("data-suffix") || "";

      if (prefersReducedMotion || target <= 0) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const duration = 1150;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = Math.round(eased * target);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      }
      requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      counters.forEach(animateEl);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateEl(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     6. ACCESSIBLE MODAL CONTROLLER
     ------------------------------------------------------------------------ */
  let lastFocused = null;
  let activeModal = null;

  function openModal(modal) {
    if (!modal) return;
    lastFocused = document.activeElement;
    activeModal = modal;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    const closeBtn = modal.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal) return;
    // Pause & clear any modal video playback
    modal.querySelectorAll("video").forEach((vid) => {
      vid.pause();
      vid.currentTime = 0;
    });
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (modal === activeModal) activeModal = null;
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function initModals() {
    document.querySelectorAll(".rigel-modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
      modal.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => closeModal(modal));
      });
    });

    document.addEventListener("keydown", (e) => {
      if (!activeModal) return;
      if (e.key === "Escape") {
        closeModal(activeModal);
      } else if (activeModal.id === "photo-lightbox") {
        if (e.key === "ArrowRight") stepLightbox(1);
        if (e.key === "ArrowLeft") stepLightbox(-1);
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. FILM DETAILS MODAL (Featured + Dynamic Gallery)
     ------------------------------------------------------------------------ */
  function showFilmModal(film) {
    const modal = document.getElementById("film-modal");
    const stage = document.getElementById("film-modal-video-stage");
    const body = document.getElementById("film-modal-body");
    if (!modal || !stage || !body || !film) return;

    pauseAllInlineVideos();

    stage.innerHTML = `
      <video
        src="${escapeHtml(film.videoSrc)}"
        poster="${escapeHtml(film.poster)}"
        controls
        playsinline
        preload="metadata">
        Your browser does not support inline playback for this video codec.
      </video>`;

    const toolsTags = (film.tools || [])
      .map((t) => `<span class="tech-badge accent">${escapeHtml(t)}</span>`)
      .join("");
    const techTags = (film.techniques || [])
      .map((t) => `<span class="tech-badge">${escapeHtml(t)}</span>`)
      .join("");

    body.innerHTML = `
      <span class="film-kicker">${escapeHtml(film.subtitle || film.category || "Personal AI Film")}</span>
      <h3 id="film-modal-title">${escapeHtml(film.title)}</h3>
      <div class="modal-meta-strip">
        ${film.viewsText ? `<span>Views: <strong>${escapeHtml(film.viewsText)}</strong></span>` : ""}
        ${film.aspectRatio ? `<span>Aspect: <strong>${escapeHtml(film.aspectRatio)}</strong></span>` : ""}
        ${film.duration ? `<span>Duration: <strong>${escapeHtml(film.duration)}</strong></span>` : ""}
        ${film.resolution ? `<span>Resolution: <strong>${escapeHtml(film.resolution)}</strong></span>` : ""}
      </div>
      <p>${escapeHtml(film.description || film.summary || "")}</p>
      ${
        film.concept
          ? `<div class="modal-section-label">Creative Concept</div><p>${escapeHtml(film.concept)}</p>`
          : ""
      }
      <div class="modal-section-label">Tools &amp; Techniques</div>
      <div class="tech-tags">${toolsTags}${techTags}</div>
      ${film.note ? `<p style="font-size:1.28rem;opacity:0.68;">${escapeHtml(film.note)}</p>` : ""}
    `;

    openModal(modal);
  }

  function initFilmTriggers() {
    const featuredBtn = document.getElementById("open-featured-modal");
    if (featuredBtn && config.featuredFilm) {
      featuredBtn.addEventListener("click", () => showFilmModal(config.featuredFilm));
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-film-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-film-id");
      const list = Array.isArray(config.cinematicProjects)
        ? config.cinematicProjects
        : [];
      const film = list.find((item) => item.id === id);
      if (film) showFilmModal(film);
    });

    // Auto-pause other inline videos whenever a user hits play
    document.addEventListener(
      "play",
      (e) => {
        if (e.target && e.target.tagName === "VIDEO") {
          pauseAllInlineVideos(e.target);
        }
      },
      true
    );
  }

  /* ------------------------------------------------------------------------
     8. SOFTWARE PROJECT DETAILS MODAL
     ------------------------------------------------------------------------ */
  function initProjectModal() {
    const modal = document.getElementById("project-modal");
    const body = document.getElementById("project-modal-body");
    if (!modal || !body) return;

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-id]");
      if (!btn) return;
      const id = btn.getAttribute("data-project-id");
      const project = config.softwareProjects && config.softwareProjects[id];
      if (!project) return;

      const highlights = (project.highlights || [])
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join("");
      const tags = (project.tech || [])
        .map((t) => `<span class="tech-badge">${escapeHtml(t)}</span>`)
        .join("");

      body.innerHTML = `
        <span class="film-kicker" style="color:#c4b5fd;">${escapeHtml(project.category)}</span>
        <h3 id="project-modal-title">${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="modal-section-label">Key Highlights</div>
        <ul class="modal-highlights">${highlights}</ul>
        <div class="modal-section-label">Technology Stack</div>
        <div class="tech-tags">${tags}</div>
        ${
          project.githubUrl
            ? `<div style="margin-top:1.2rem;"><a class="dev-code-link" href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> View Repository on GitHub</a></div>`
            : ""
        }
      `;
      openModal(modal);
    });
  }

  /* ------------------------------------------------------------------------
     9. VISUAL EXPLORATION PHOTO LIGHTBOX
     ------------------------------------------------------------------------ */
  let lightboxItems = [];
  let lightboxIndex = 0;

  function renderLightboxItem() {
    const img = document.getElementById("lightbox-img");
    const caption = document.getElementById("lightbox-caption-text");
    const counter = document.getElementById("lightbox-counter");
    const item = lightboxItems[lightboxIndex];
    if (!img || !item) return;

    img.src = item.src;
    img.alt = item.alt || item.caption;
    if (caption) caption.textContent = item.caption;
    if (counter) counter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  }

  function stepLightbox(delta) {
    if (!lightboxItems.length) return;
    lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
    renderLightboxItem();
  }

  function initLightbox() {
    const modal = document.getElementById("photo-lightbox");
    const tiles = Array.from(document.querySelectorAll(".photo-tile[data-src]"));
    if (!modal || !tiles.length) return;

    lightboxItems = tiles.map((tile) => {
      const img = tile.querySelector("img");
      return {
        src: tile.getAttribute("data-src"),
        caption: tile.getAttribute("data-caption") || "",
        alt: img ? img.getAttribute("alt") : ""
      };
    });

    tiles.forEach((tile, idx) => {
      tile.addEventListener("click", () => {
        lightboxIndex = idx;
        renderLightboxItem();
        openModal(modal);
      });
    });

    const prev = document.getElementById("lightbox-prev");
    const next = document.getElementById("lightbox-next");
    if (prev) prev.addEventListener("click", () => stepLightbox(-1));
    if (next) next.addEventListener("click", () => stepLightbox(1));
  }

  /* ------------------------------------------------------------------------
     10. CONTACT FORM — WEB3FORMS (Works directly on static GitHub Pages)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
    const WEB3FORMS_ACCESS_KEY = "d7b3f73a-90ac-46e8-8b16-2e181fb8c58d";

    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit-btn");
    const accessKeyInput = document.getElementById("web3forms-access-key");
    if (!form || !statusEl) return;

    let isSubmitting = false;

    function setStatus(type, message) {
      statusEl.className = `form-status is-visible ${type === "success" ? "is-success" : "is-error"}`;
      statusEl.textContent = message;
    }

    function isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const name = (form.elements.name && form.elements.name.value || "").trim();
      const email = (form.elements.email && form.elements.email.value || "").trim();
      const phone = (form.elements.phone && form.elements.phone.value || "").trim();
      const message = (form.elements.message && form.elements.message.value || "").trim();
      const botcheck = form.elements.botcheck && form.elements.botcheck.checked;

      // Honeypot spam trap — silently ignore automated bot submissions
      if (botcheck) return;

      // Required field & format validation
      if (!name) {
        setStatus("error", "Please enter your full name.");
        if (form.elements.name) form.elements.name.focus();
        return;
      }
      if (!email || !isValidEmail(email)) {
        setStatus("error", "Please enter a valid email address.");
        if (form.elements.email) form.elements.email.focus();
        return;
      }
      if (!message) {
        setStatus("error", "Please enter a message before sending.");
        if (form.elements.message) form.elements.message.focus();
        return;
      }

      const activeKey =
        (accessKeyInput && accessKeyInput.value.trim()) || WEB3FORMS_ACCESS_KEY;

      isSubmitting = true;
      statusEl.className = "form-status";
      statusEl.textContent = "";

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
      }

      try {
        const payload = {
          access_key: activeKey,
          subject: "New Portfolio Inquiry — Anouar Bensmail",
          from_name: "Anouar Bensmail Portfolio",
          name: name,
          email: email,
          phone: phone || "Not provided",
          message: message,
          botcheck: false
        };

        const response = await fetch(WEB3FORMS_ENDPOINT, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        let result = null;
        try {
          result = await response.json();
        } catch (_) {
          result = null;
        }

        if (response.ok && result && result.success === true) {
          form.reset();
          setStatus(
            "success",
            "Thank you! Your message has been sent successfully. I will get back to you soon."
          );
        } else {
          const apiMessage =
            result && typeof result.message === "string" && result.message.trim()
              ? result.message.trim()
              : "Something went wrong while sending your message. Please try again in a moment.";
          setStatus("error", apiMessage);
        }
      } catch (_) {
        setStatus(
          "error",
          "Unable to send your message right now. Please check your internet connection and try again."
        );
      } finally {
        isSubmitting = false;
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Send Message</span><i class="fas fa-paper-plane"></i>';
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. TYPED.JS, VANILLATILT & SUBTLE SCROLLREVEAL
     ------------------------------------------------------------------------ */
  function initEnhancements() {
    // Typed.js
    const typingEl = document.querySelector(".typing-text");
    if (typingEl && typeof window.Typed === "function" && !prefersReducedMotion) {
      typingEl.textContent = "";
      new window.Typed(".typing-text", {
        strings: [
          "AI Cinematic Films",
          "Commercial Video Ads",
          "Creative Digital Content",
          "Full-Stack Web Apps",
          "Python Automation Tools"
        ],
        loop: true,
        typeSpeed: 55,
        backSpeed: 28,
        backDelay: 1850
      });
    }

    // Subtle VanillaTilt on hero avatar only (not noisy on every card!)
    if (typeof window.VanillaTilt !== "undefined" && !prefersReducedMotion) {
      const tiltEls = document.querySelectorAll(".tilt");
      if (tiltEls.length) {
        window.VanillaTilt.init(tiltEls, {
          max: 7,
          speed: 450,
          glare: false
        });
      }
    }

    // Gentle ScrollReveal respecting reduced motion
    if (typeof window.ScrollReveal === "function" && !prefersReducedMotion) {
      const sr = window.ScrollReveal({
        origin: "bottom",
        distance: "24px",
        duration: 680,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        reset: false,
        cleanup: true
      });
      sr.reveal(".section-header", { interval: 60 });
      sr.reveal(".featured-film", { delay: 80 });
      sr.reveal(".film-card", { interval: 90 });
      sr.reveal(".capability-card", { interval: 50, distance: "16px" });
      sr.reveal(".exp-spotlight, .exp-card", { interval: 90 });
      sr.reveal(".dev-card", { interval: 70 });
      sr.reveal(".skill-card", { interval: 80 });
      sr.reveal(".photo-tile", { interval: 70, distance: "16px" });
      sr.reveal(".about-grid, .edu-card, .contact-grid", { interval: 80 });
    }

    // Subtle tab visibility title restore
    const originalTitle = document.title;
    document.addEventListener("visibilitychange", () => {
      document.title = document.visibilityState === "visible" ? originalTitle : "Anouar Bensmail — Portfolio";
    });
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    syncConfigStats();
    renderCinematicGallery();
    initNavigation();
    initCounters();
    initModals();
    initFilmTriggers();
    initProjectModal();
    initLightbox();
    initContactForm();
    initEnhancements();
  });
})();
