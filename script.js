"use strict";

(() => {
  const lightbox = document.querySelector(".lightbox");
  if (!lightbox) {
    return;
  }

  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxTitle = lightbox.querySelector(".lightbox-title");
  const lightboxSource = lightbox.querySelector(".lightbox-source");
  const lightboxClose = lightbox.querySelector(".lightbox-close");
  let lastArtworkLink;

  document.querySelectorAll(".art-image").forEach((artworkLink) => {
    artworkLink.addEventListener("click", (event) => {
      if (typeof lightbox.showModal !== "function") {
        return;
      }

      event.preventDefault();
      const artwork = artworkLink.querySelector("img");
      const title = artworkLink.nextElementSibling.querySelector("h3");

      lightboxImage.src = artwork.currentSrc || artwork.src;
      lightboxImage.alt = artwork.alt;
      lightboxTitle.textContent = title.textContent.trim();
      lightboxSource.href = artworkLink.href;
      lastArtworkLink = artworkLink;
      lightbox.showModal();
      lightboxClose.focus();
    });
  });

  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      lightbox.close();
    }
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      lightbox.close();
    }
  });
  lightbox.addEventListener("close", () => {
    if (lastArtworkLink) {
      lastArtworkLink.focus();
      lastArtworkLink = null;
    }

    lightboxImage.removeAttribute("src");
  });

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealTargets = document.querySelectorAll(
      ".hero > div, .manifesto-inner > *, .section-heading, .art-card, .visit > *"
    );
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal", "is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealTargets.forEach((target) => {
      target.classList.add("reveal");
      revealObserver.observe(target);
    });
  }
})();
