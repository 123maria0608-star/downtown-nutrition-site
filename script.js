const filterChips = document.querySelectorAll(".filter-chip");
const menuCards = document.querySelectorAll(".menu-card");
const galleryTrack = document.querySelector("[data-gallery-track]");
const galleryButtons = document.querySelectorAll("[data-gallery-nav]");
const revealItems = document.querySelectorAll("[data-reveal]");

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const nextFilter = chip.dataset.filter;

    filterChips.forEach((item) => item.classList.toggle("is-active", item === chip));

    menuCards.forEach((card) => {
      const matches = nextFilter === "all" || card.dataset.category === nextFilter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

galleryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (!galleryTrack) return;

    const direction = button.dataset.galleryNav === "next" ? 1 : -1;
    const amount = Math.max(galleryTrack.clientWidth * 0.85, 280) * direction;

    galleryTrack.scrollBy({ left: amount, behavior: "smooth" });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
  }
);

revealItems.forEach((item) => revealObserver.observe(item));
