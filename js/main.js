document.documentElement.classList.add("js-ready");

const revealItems = document.querySelectorAll(
  ".hero-text, .hero-image, .project-mini, .project-card, .skill-category, .stat-card, .timeline-item, .thesis-card, .related-item, .contact-item, .reference-card, .social-link",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const canUseMotion = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const tiltCards = document.querySelectorAll(".tilt-card");

if (canUseMotion) {
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;

      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `perspective(900px) rotateX(${y * -5}deg) rotateY(${x * 6}deg)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}
