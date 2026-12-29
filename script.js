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

  /* 6. WHATSAPP LINKS & INTERACTIVE PORTRAIT QUOTE ESTIMATOR */
  const whatsappUrl = "https://" + ["wa", "me"].join(".") + "/254112393157";

  const mainWhatsappBtn = document.querySelector(".btn-whatsapp");
  if (mainWhatsappBtn) {
    mainWhatsappBtn.removeAttribute("target");
    mainWhatsappBtn.href =
      whatsappUrl +
      "?text=" +
      encodeURIComponent(
        "Hello DevSketches, I would like to inquire about a portrait commission."
      );
  }

  const floatingWhatsappBtn = document.getElementById("floatingWhatsappBtn");
  if (floatingWhatsappBtn) {
    floatingWhatsappBtn.href =
      whatsappUrl +
      "?text=" +
      encodeURIComponent(
        "Hello DevSketches, I would like to inquire about a portrait commission."
      );
  }

  const sizeSelect = document.getElementById("sizeSelect");
  const quoteAmount = document.getElementById("quoteAmount");
  const quoteDeposit = document.getElementById("quoteDeposit");
  const quoteWhatsappBtn = document.getElementById("quoteWhatsappBtn");

  function updateQuoteDisplay() {
    if (!sizeSelect || !quoteAmount || !quoteDeposit || !quoteWhatsappBtn) return;
    const [label, price, deposit] = sizeSelect.value.split("|");
    quoteAmount.textContent = `KES ${price}`;
    quoteDeposit.textContent = `KES ${deposit}`;
    const msg = encodeURIComponent(
      `Hello DevSketches, I would like to book a ${label} inclusive of framing and delivery.`
    );
    quoteWhatsappBtn.href = whatsappUrl + "?text=" + msg;
  }

  if (sizeSelect) {
    quoteWhatsappBtn.removeAttribute("target");
    updateQuoteDisplay();
    sizeSelect.addEventListener("change", updateQuoteDisplay);
  }

  /* 7. SOCIAL PROFILE LINKS (TIKTOK & INSTAGRAM) */
  const tiktokLink = document.getElementById("tiktokLink");
  if (tiktokLink) {
    tiktokLink.href = "https://" + ["www", "tiktok", "com"].join(".") + "/@devsketches";
  }

  const instagramLink = document.getElementById("instagramLink");
  if (instagramLink) {
    instagramLink.href =
      "https://" +
      ["www", "instagram", "com"].join(".") +
      "/davido_006?knvt=MTVncHZ0NzdvNHU3ZQ==";
  }
    /* 8. UNLIMITED GALLERY PAGINATION (SHOWS 6 AT A TIME) */
  const allGalleryCards = Array.from(document.querySelectorAll(".gallery-card"));
  const galleryMoreWrap = document.getElementById("galleryMoreWrap");
  const galleryMoreBtn = document.getElementById("galleryMoreBtn");
  const batchSize = 6;
  let visibleCount = batchSize;

  function updateGalleryVisibility() {
    if (allGalleryCards.length <= batchSize) {
      if (galleryMoreWrap) galleryMoreWrap.style.display = "none";
      return;
    }

    allGalleryCards.forEach((card, index) => {
      card.style.display = index < visibleCount ? "" : "none";
    });

    if (galleryMoreWrap && galleryMoreBtn) {
      galleryMoreWrap.style.display = "block";
      galleryMoreBtn.textContent =
        visibleCount >= allGalleryCards.length
          ? "Show Less"
          : `View More Artworks (${allGalleryCards.length - visibleCount} more)`;
    }
  }

  if (galleryMoreBtn) {
    galleryMoreBtn.addEventListener("click", () => {
      if (visibleCount >= allGalleryCards.length) {
        visibleCount = batchSize;
      } else {
        visibleCount += batchSize;
      }
      updateGalleryVisibility();
    });
  }

  updateGalleryVisibility();
  /* 9. INTERACTIVE FAQ ACCORDION */
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

    /* 10. ARTIST COLLECTIVE ORDERS & ARTIST APPLICATIONS */
  const orderArtButtons = document.querySelectorAll(".btn-order-art");
  orderArtButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevents opening the lightbox when tapping the order button
      const artTitle = btn.getAttribute("data-art") || "Gallery Artwork";
      const artistName = btn.getAttribute("data-artist") || "DevSketches Artist";
      const msg = encodeURIComponent(
        `Hello DevSketches, I am interested in buying or commissioning "${artTitle}" by ${artistName}.`
      );
      window.location.href = whatsappUrl + "?text=" + msg;
    });
  });

  const artistApplyBtn = document.getElementById("artistApplyBtn");
  if (artistApplyBtn) {
    artistApplyBtn.href =
      whatsappUrl +
      "?text=" +
      encodeURIComponent(
        "Hello DevSketches, I am an artist and would like to apply to join the DevSketches Collective and share my artwork."
      );
  }
  /* 11. INTERACTIVE STAR RATING & REVIEW SUBMISSION */
  const starButtons = document.querySelectorAll(".star-btn");
  const selectedRatingLabel = document.getElementById("selectedRatingLabel");
  const ratingForm = document.getElementById("ratingForm");
  let chosenStars = 5;

  starButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      chosenStars = Number(btn.getAttribute("data-value")) || 5;
      starButtons.forEach((b) => {
        const val = Number(b.getAttribute("data-value"));
        b.classList.toggle("active", val <= chosenStars);
      });
      if (selectedRatingLabel) {
        selectedRatingLabel.innerHTML = `Selected Rating: <strong>${chosenStars} / 5 Stars</strong>`;
      }
    });
  });

  if (ratingForm) {
    ratingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reviewerName").value.trim();
      const orderInfo = document.getElementById("reviewerOrder").value.trim();
      const comment = document.getElementById("reviewerComment").value.trim();
      const starSymbols = "★".repeat(chosenStars);

      const reviewText = `Hello DevSketches, I would like to leave a review:\nRating: ${starSymbols} (${chosenStars}/5)\nName: ${name}${orderInfo ? `\nOrder: ${orderInfo}` : ""}\nReview: "${comment}"`;
      window.location.href = whatsappUrl + "?text=" + encodeURIComponent(reviewText);
    });
  }
  /* 12. UNLIMITED REVIEWS PAGINATION (SHOWS 3 AT A TIME) */
  const allReviewCards = Array.from(document.querySelectorAll(".review-card"));
  const reviewsMoreWrap = document.getElementById("reviewsMoreWrap");
  const reviewsMoreBtn = document.getElementById("reviewsMoreBtn");
  const reviewBatch = 3;
  let visibleReviews = reviewBatch;

  function updateReviewsVisibility() {
    if (allReviewCards.length <= reviewBatch) {
      if (reviewsMoreWrap) reviewsMoreWrap.style.display = "none";
      return;
    }

    allReviewCards.forEach((card, index) => {
      card.style.display = index < visibleReviews ? "" : "none";
    });

    if (reviewsMoreWrap && reviewsMoreBtn) {
      reviewsMoreWrap.style.display = "block";
      reviewsMoreBtn.textContent =
        visibleReviews >= allReviewCards.length
          ? "Show Less Reviews"
          : `View More Reviews (${allReviewCards.length - visibleReviews} more)`;
    }
  }

  if (reviewsMoreBtn) {
    reviewsMoreBtn.addEventListener("click", () => {
      if (visibleReviews >= allReviewCards.length) {
        visibleReviews = reviewBatch;
      } else {
        visibleReviews += reviewBatch;
      }
      updateReviewsVisibility();
    });
  }

  updateReviewsVisibility();

});
