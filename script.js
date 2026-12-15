/* =========================================================
   Manmohan Singh — Portfolio Interactivity (Vanilla JS)
   ========================================================= */

(function () {
  "use strict";

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const yearEl = document.getElementById("current-year");

  // 1. Dynamic Footer Year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Theme Toggle (Light / Dark with localStorage persistence)
  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  }

  const savedTheme = localStorage.getItem("portfolio-theme");
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;

  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const nextTheme = isDark ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem("portfolio-theme", nextTheme);
    });
  }

  // 3. Mobile Navigation Menu
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Active Nav Link Highlighting on Scroll
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window && sections.length && navAnchors.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navAnchors.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // 5. Shared Filter Helper for Skills & Projects
  function setupFilter(buttonSelector, itemSelector, dataAttr, categoryKey) {
    const buttons = document.querySelectorAll(buttonSelector);
    const items = document.querySelectorAll(itemSelector);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filterValue = btn.getAttribute(dataAttr);

        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle("active", isActive);
          b.setAttribute("aria-selected", String(isActive));
        });

        items.forEach((item) => {
          const itemCategory = item.getAttribute(categoryKey);
          const shouldShow = filterValue === "all" || itemCategory === filterValue;
          item.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  setupFilter(
    "[data-skill-filter]",
    "#skills-grid .skill-card",
    "data-skill-filter",
    "data-skill-category"
  );
  setupFilter(
    "[data-project-filter]",
    "#projects-grid .project-card",
    "data-project-filter",
    "data-project-category"
  );

  // 6. Project Details Modal
  const PROJECT_DETAILS = {
    sms: {
      badge: "Featured Full Stack",
      title: "Student Management System",
      description:
        "A complete full-stack web application built with Python, Django, and MySQL to streamline student record administration with secure login and responsive UI.",
      points: [
        "Implemented student registration and user authentication workflows.",
        "Built full CRUD operations: add, update, delete, and search student records.",
        "Integrated relational MySQL database tables for persistent record storage.",
        "Designed a responsive frontend using HTML, CSS, and JavaScript.",
        "Configured for AWS deployment and cloud integration."
      ],
      tags: ["Python", "Django", "MySQL", "HTML", "CSS", "JavaScript", "AWS"]
    },
    calculator: {
      badge: "Core Python",
      title: "Simple Calculator",
      description:
        "A lightweight Python application implementing core arithmetic operations with clean control flow and modular functions.",
      points: [
        "Implemented addition, subtraction, multiplication, and division operations.",
        "Practiced clean Python function design, conditionals, and input validation."
      ],
      tags: ["Python", "Functions", "Core Fundamentals"]
    },
    portfolio: {
      badge: "Web Design",
      title: "Personal Portfolio Website",
      description:
        "A fast, accessible developer portfolio crafted exclusively with semantic HTML5, modern CSS3, and vanilla JavaScript.",
      points: [
        "Built zero-dependency responsive layout with light and dark theme support.",
        "Implemented interactive skill/project filtering and accessible modal dialogs.",
        "Focused on Full Stack Python skills while highlighting complementary AWS & Azure readiness."
      ],
      tags: ["HTML5", "CSS3", "JavaScript"]
    }
  };

  const modal = document.getElementById("project-modal");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-description");
  const modalPoints = document.getElementById("modal-points");
  const modalTags = document.getElementById("modal-tags");
  const modalCloseIcon = document.getElementById("modal-close");
  const modalCloseBtn = document.getElementById("modal-close-btn");

  function openProjectModal(key) {
    const data = PROJECT_DETAILS[key];
    if (!data || !modal) return;

    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.description;

    modalPoints.innerHTML = "";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      modalPoints.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tagText) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tagText;
      modalTags.appendChild(span);
    });

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseIcon) modalCloseIcon.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project"));
    });
  });

  if (modalCloseIcon) modalCloseIcon.addEventListener("click", closeProjectModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });

  // 7. Copy Email to Clipboard
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const text = copyEmailBtn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        copyEmailBtn.textContent = "Copied!";
        setTimeout(() => {
          copyEmailBtn.textContent = "Copy";
        }, 1800);
      } catch {
        copyEmailBtn.textContent = "Failed";
      }
    });
  }

  // 8. Contact Form (Client-side validation + mailto composer)
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = "Please fill in your name, email, and message.";
        formFeedback.classList.add("error");
        return;
      }

      formFeedback.classList.remove("error");
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:manmohanpy55@gmail.com?subject=${subject}&body=${body}`;
      formFeedback.textContent = "Opening your email client with the pre-filled message...";
    });
  }
})();
