/* ==========================================================================
   Parul University Libraries — Vanilla JavaScript Interactions
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Dropdown Menus (Topbar & Main Navbar)
     ------------------------------------------------------------------------ */
  const dropdowns = Array.from(document.querySelectorAll("[data-dropdown]"));

  function closeAllDropdowns(except = null) {
    dropdowns.forEach((dd) => {
      if (dd !== except) {
        dd.classList.remove("is-open");
        const toggle = dd.querySelector(".dropdown__toggle");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  dropdowns.forEach((dd) => {
    const toggle = dd.querySelector(".dropdown__toggle");
    if (!toggle) return;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains("is-open");
      closeAllDropdowns(willOpen ? dd : null);
      dd.classList.toggle("is-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });

    dd.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => closeAllDropdowns());
    });
  });

  document.addEventListener("click", () => closeAllDropdowns());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllDropdowns();
      if (hamburgerBtn && mobileDrawer && !mobileDrawer.hidden) {
        toggleMobileMenu(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Drawer
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function toggleMobileMenu(forceState) {
    if (!hamburgerBtn || !mobileDrawer) return;
    const isOpen = typeof forceState === "boolean" ? forceState : mobileDrawer.hidden;
    mobileDrawer.hidden = !isOpen;
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    hamburgerBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  }

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener("click", () => toggleMobileMenu());
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleMobileMenu(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Header Search Icons → Focus Quick Search
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById("quickSearchInput");
  const quickSearchSection = document.getElementById("quick-search");

  ["headerSearchTrigger", "mobileSearchTrigger"].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener("click", () => {
      if (quickSearchSection) {
        quickSearchSection.scrollIntoView({ behavior: "auto", block: "center" });
      }
      if (searchInput) searchInput.focus({ preventScroll: true });
    });
  });

  /* ------------------------------------------------------------------------
     4. Quick Search Tabs & E-Resources Filtering
     ------------------------------------------------------------------------ */
  const searchTabs = Array.from(document.querySelectorAll(".search-tab"));
  const searchLabel = document.getElementById("quickSearchLabel");
  const searchForm = document.getElementById("quickSearchForm");
  const searchFeedback = document.getElementById("quickSearchFeedback");
  const eresCards = Array.from(document.querySelectorAll(".eres-card"));
  const eresFilterNote = document.getElementById("eresourcesFilterNote");
  let activeTabKey = "catalogue";

  function activateTab(tabKey) {
    const target = searchTabs.find((t) => t.dataset.tab === tabKey);
    if (!target) return;
    activeTabKey = tabKey;

    searchTabs.forEach((tab) => {
      const selected = tab === target;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });

    if (searchLabel && target.dataset.label) {
      searchLabel.textContent = target.dataset.label;
    }
    if (searchInput && target.dataset.placeholder) {
      searchInput.placeholder = target.dataset.placeholder;
    }
    if (searchFeedback) {
      searchFeedback.hidden = true;
    }
  }

  searchTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
  });

  document.querySelectorAll("[data-select-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      activateTab(el.dataset.selectTab);
      window.setTimeout(() => {
        if (searchInput) searchInput.focus({ preventScroll: true });
      }, 350);
    });
  });

  function filterEresources(query) {
    const normalized = query.trim().toLowerCase();
    let visibleCount = 0;

    eresCards.forEach((card) => {
      const haystack = `${card.dataset.resource || ""} ${card.textContent || ""}`.toLowerCase();
      const match = !normalized || haystack.includes(normalized);
      card.classList.toggle("is-hidden", !match);
      if (match) visibleCount += 1;
    });

    if (eresFilterNote) {
      if (normalized) {
        eresFilterNote.hidden = false;
        eresFilterNote.textContent =
          visibleCount > 0
            ? `Showing ${visibleCount} database${visibleCount === 1 ? "" : "s"} matching "${query.trim()}". Clear the search box to show all 15.`
            : `No databases matched "${query.trim()}". Clear the search box to show all 15.`;
      } else {
        eresFilterNote.hidden = true;
      }
    }

    return visibleCount;
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (!searchInput.value.trim()) {
        filterEresources("");
        if (searchFeedback) searchFeedback.hidden = true;
      }
    });
  }

  if (searchForm && searchInput) {
    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = searchInput.value.trim();

      if (!query) {
        if (searchFeedback) {
          searchFeedback.hidden = false;
          searchFeedback.textContent = "Enter a title, author, subject, ISBN, or database name to search.";
        }
        searchInput.focus();
        return;
      }

      const matches = filterEresources(query);
      if (searchFeedback) {
        searchFeedback.hidden = false;
        if (activeTabKey === "eresources" || matches > 0) {
          searchFeedback.textContent = `Filtered E-Resources directory below: ${matches} match${matches === 1 ? "" : "es"} for "${query}".`;
          const section = document.getElementById("e-resources");
          if (section) section.scrollIntoView({ behavior: "auto", block: "start" });
        } else {
          searchFeedback.textContent = `External ${activeTabKey} destination URL was not provided in Figma exports. Try searching E-Resources (e.g., IEEE, Scopus, NPTEL) or request help below.`;
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqItems = Array.from(document.querySelectorAll(".faq-item"));

  faqItems.forEach((item) => {
    const trigger = item.querySelector(".faq-item__trigger");
    const panel = item.querySelector(".faq-item__panel");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      faqItems.forEach((other) => {
        const otherBtn = other.querySelector(".faq-item__trigger");
        const otherPanel = other.querySelector(".faq-item__panel");
        other.classList.remove("is-open");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        if (otherPanel) otherPanel.hidden = true;
      });

      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        panel.hidden = false;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Callback Form Validation & Submission Feedback
     ------------------------------------------------------------------------ */
  const callbackForm = document.getElementById("callbackForm");
  const callbackStatus = document.getElementById("callbackStatus");

  function setFieldError(input, message) {
    const errorEl = document.querySelector(`[data-error-for="${input.id}"]`);
    input.classList.toggle("is-invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message;
  }

  if (callbackForm) {
    const nameInput = document.getElementById("cbName");
    const phoneInput = document.getElementById("cbPhone");
    const emailInput = document.getElementById("cbEmail");

    [nameInput, phoneInput, emailInput].forEach((field) => {
      if (!field) return;
      field.addEventListener("input", () => setFieldError(field, ""));
    });

    callbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      if (!nameInput.value.trim()) {
        setFieldError(nameInput, "Please enter your name.");
        isValid = false;
      } else {
        setFieldError(nameInput, "");
      }

      const digits = phoneInput.value.replace(/\D/g, "");
      if (digits.length < 7) {
        setFieldError(phoneInput, "Please enter a valid phone number.");
        isValid = false;
      } else {
        setFieldError(phoneInput, "");
      }

      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
      if (!emailOk) {
        setFieldError(emailInput, "Please enter a valid email address.");
        isValid = false;
      } else {
        setFieldError(emailInput, "");
      }

      if (!isValid) {
        if (callbackStatus) callbackStatus.hidden = true;
        return;
      }

      if (callbackStatus) {
        callbackStatus.hidden = false;
        callbackStatus.textContent = `Thank you, ${nameInput.value.trim()}. Your callback request has been validated locally (no backend endpoint is connected).`;
      }
      callbackForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. PU Mirror Blog Carousel Controls
     ------------------------------------------------------------------------ */
  const blogCards = Array.from(document.querySelectorAll(".blog-card"));
  const blogPrev = document.getElementById("blogPrev");
  const blogNext = document.getElementById("blogNext");
  const blogProgressBar = document.getElementById("blogProgressBar");
  const blogProgressWrap = document.querySelector(".blog-progress");
  const blogViewport = document.querySelector(".blog-viewport");
  let blogIndex = 0;

  function updateBlogSlide(nextIndex) {
    if (!blogCards.length) return;
    blogIndex = (nextIndex + blogCards.length) % blogCards.length;

    blogCards.forEach((card, i) => {
      card.classList.toggle("is-active", i === blogIndex);
    });

    if (blogProgressBar) {
      blogProgressBar.style.transform = `translateX(${blogIndex * 100}%)`;
    }
    if (blogProgressWrap) {
      blogProgressWrap.setAttribute("aria-valuenow", String(blogIndex + 1));
    }

    if (blogViewport && blogViewport.scrollWidth > blogViewport.clientWidth + 4) {
      const targetCard = blogCards[blogIndex];
      targetCard.scrollIntoView({ behavior: "auto", inline: "start", block: "nearest" });
    }
  }

  if (blogPrev) blogPrev.addEventListener("click", () => updateBlogSlide(blogIndex - 1));
  if (blogNext) blogNext.addEventListener("click", () => updateBlogSlide(blogIndex + 1));
});
