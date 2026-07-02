/* =========================================================
   GoCRM — script.js
   Handles: mobile nav toggle, FAQ accordion, form handlers,
   sticky header shadow, smooth scroll for in-page anchors.
   Vanilla JS, no dependencies.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. Mobile navigation toggle ---------- */
  function initNavToggle() {
    const toggle = document.querySelector(".nav__toggle");
    const menu = document.querySelector(".nav__menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close menu when a link is clicked (mobile UX)
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth <= 768) {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    // Reset on resize
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- 2. FAQ accordion ---------- */
  function initFaq() {
    document.querySelectorAll(".faq__item").forEach(function (item) {
      const btn = item.querySelector(".faq__q");
      if (!btn) return;
      btn.addEventListener("click", function () {
        const isOpen = item.hasAttribute("open");
        // close siblings in same .faq container
        const parent = item.closest(".faq");
        if (parent) {
          parent.querySelectorAll(".faq__item[open]").forEach(function (other) {
            if (other !== item) other.removeAttribute("open");
          });
        }
        if (isOpen) item.removeAttribute("open");
        else item.setAttribute("open", "");
      });
    });
  }

  /* ---------- 3. Form handlers (front-end only) ---------- */
  function initForms() {
    document.querySelectorAll("form[data-handler]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const btn = form.querySelector("[type='submit']");
        const original = btn ? btn.innerHTML : "";
        if (btn) {
          btn.disabled = true;
          btn.innerHTML = "Envoi en cours…";
        }
        // Simulate async submission
        setTimeout(function () {
          if (btn) {
            btn.disabled = false;
            btn.innerHTML = original;
          }
          let feedback = form.nextElement;
          if (!feedback || !feedback.classList.contains("form-feedback")) {
            feedback = document.createElement("div");
            feedback.className = "form-feedback callout";
            form.parentNode.insertBefore(feedback, form.nextSibling);
          }
          feedback.innerHTML =
            "<strong>Merci !</strong> Votre demande a bien été enregistrée. Notre équipe vous recontacte sous 24h ouvrées.";
          form.reset();
          feedback.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 900);
      });
    });
  }

  /* ---------- 4. Sticky header shadow ---------- */
  function initHeaderShadow() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = function () {
      if (window.scrollY > 8) header.style.boxShadow = "0 6px 24px rgba(1,17,52,0.06)";
      else header.style.boxShadow = "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 5. Year in footer ---------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* ---------- 6. Active nav link from URL ---------- */
  function initActiveNav() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav__menu a[href]").forEach(function (link) {
      const href = link.getAttribute("href");
      if (href === path) link.setAttribute("aria-current", "page");
    });
  }

  /* ---------- 7. Module nav active state ---------- */
  function initModuleNav() {
    const path = window.location.pathname.split("/").pop();
    document.querySelectorAll(".module-nav a[href]").forEach(function (link) {
      if (link.getAttribute("href") === path) link.setAttribute("aria-current", "page");
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNavToggle();
    initFaq();
    initForms();
    initHeaderShadow();
    initYear();
    initActiveNav();
    initModuleNav();
  });
})();
