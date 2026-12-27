/* =========================================================
   DEVSKETCHES VANILLA JAVASCRIPT
   Handles: Mobile navigation, active link highlighting,
   gallery lightbox enlargement, and subtle scroll reveals.
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. SET CURRENT YEAR IN FOOTER */
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* 2. MOBILE NAVIGATION TOGGLE */
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. HIGHLIGHT ACTIVE SECTION IN NAVIGATION ON SCROLL */
  const sections = document.querySelectorAll("section[id]");

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNavLink, { passive: true });

  /* 4. GALLERY LIGHTBOX (ENLARGE ARTWORK ON CLICK) */
  const galleryCards = document.querySelectorAll(".gallery-card");
  const lightbox = document.getElementById("lightbox");
  const lightboxMedia = document.getElementById("lightboxMedia");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxMedium = document.getElementById("lightboxMedium");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxCloseBackdrop");

  function openLightbox(card) {
    if (!lightbox) return;

    const title = card.getAttribute("data-title") || "DevSketches Artwork";
    const medium = card.getAttribute("data-medium") || "";
    const desc = card.getAttribute("data-desc") || "";

    const imgElement = card.querySelector(".gallery-img");
    const placeholderElement = card.querySelector(".art-placeholder");

    lightboxMedia.innerHTML = "";
    if (imgElement) {
      const enlargedImg = document.createElement("img");
      enlargedImg.src = imgElement.src;
      enlargedImg.alt = imgElement.alt || title;
      lightboxMedia.appendChild(enlargedImg);
    } else if (placeholderElement) {
      lightboxMedia.appendChild(placeholderElement.cloneNode(true));
    }

    lightboxTitle.textContent = title;
    lightboxMedium.textContent = medium;
    lightboxDesc.textContent = desc;

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  galleryCards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  /* 5. SUBTLE SCROLL REVEAL ANIMATION */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }
});

  /* 6. INTERACTIVE PORTRAIT QUOTE ESTIMATOR */
  const sizeSelect = document.getElementById("sizeSelect");
  const quoteAmount = document.getElementById("quoteAmount");
  const quoteDeposit = document.getElementById("quoteDeposit");
  const quoteWhatsappBtn = document.getElementById("quoteWhatsappBtn");

  if (sizeSelect && quoteAmount && quoteDeposit && quoteWhatsappBtn) {
    sizeSelect.addEventListener("change", () => {
      const [label, price, deposit] = sizeSelect.value.split("|");
      quoteAmount.textContent = `KES ${price}`;
      quoteDeposit.textContent = `KES ${deposit}`;
      const message = encodeURIComponent(
        `Hello DevSketches, I would like to book a ${label} (KES ${price} - framed & delivered) and am ready with the 50% deposit (KES ${deposit}).`
      );
      quoteWhatsappBtn.href = `https://wa.me{message}`;
  /* 6. WHATSAPP LINKS & INTERACTIVE PORTRAIT QUOTE ESTIMATOR */
  const phone = "254112393157";
  const host = ["api", "whatsapp", "com"].join(".");

  function openWhatsAppChat(messageText) {
    const cleanUrl =
      "https://" +
      host +
      "/send?phone=" +
      phone +
      "&text=" +
      encodeURIComponent(messageText);
    window.location.href = cleanUrl;
  }

  // 1. Main Contact Section WhatsApp Button
  const mainWhatsappBtn = document.querySelector(".btn-whatsapp");
  if (mainWhatsappBtn) {
    mainWhatsappBtn.removeAttribute("target");
    mainWhatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openWhatsAppChat(
        "Hello DevSketches, I would like to inquire about a portrait commission."
      );
    });
  }

  // 2. Quick Commission Estimator Calculator & WhatsApp Button
  const sizeSelect = document.getElementById("sizeSelect");
  const quoteAmount = document.getElementById("quoteAmount");
  const quoteDeposit = document.getElementById("quoteDeposit");
  const quoteWhatsappBtn = document.getElementById("quoteWhatsappBtn");

  function updateQuoteDisplay() {
    if (!sizeSelect || !quoteAmount || !quoteDeposit) return;
    const [label, price, deposit] = sizeSelect.value.split("|");
    quoteAmount.textContent = `KES ${price}`;
    quoteDeposit.textContent = `KES ${deposit}`;
  }

  if (sizeSelect) {
    updateQuoteDisplay();
    sizeSelect.addEventListener("change", updateQuoteDisplay);
  }

  if (quoteWhatsappBtn) {
    quoteWhatsappBtn.removeAttribute("target");
    quoteWhatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const [label, price, deposit] = sizeSelect
        ? sizeSelect.value.split("|")
        : ["A3 Classic Statement Portrait", "12,999", "6,500"];
      openWhatsAppChat(
        `Hello DevSketches, I would like to book a ${label} (KES ${price} - framed & delivered) and am ready with the 50% deposit (KES ${deposit}).`
      );
    });
  }
});
