(() => {
  const mountEffects = () => {
    const site = document.querySelector(".reference-site");
    if (!site) return false;
    if (document.querySelector(".reference-glows")) return true;

    const glows = document.createElement("div");
    glows.className = "reference-glows";
    glows.setAttribute("aria-hidden", "true");
    ["one", "two", "three", "four"].forEach((name) => {
      const glow = document.createElement("span");
      glow.className = `reference-glow reference-glow--${name}`;
      glows.append(glow);
    });
    document.body.prepend(glows);

    const progress = document.createElement("div");
    progress.className = "reference-scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.append(progress);

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      progress.style.width = `${Math.max(0, Math.min(100, percent))}%`;
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();

    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const cards = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      const observeSkillCards = () => {
        site.querySelectorAll<HTMLElement>(".skill-card:not([data-effects-ready])").forEach((card) => {
          card.dataset.effectsReady = "true";
          cards.observe(card);
        });
      };
      observeSkillCards();
      new MutationObserver(observeSkillCards).observe(site, { childList: true, subtree: true });
    } else {
      site.querySelectorAll(".skill-card").forEach((card) => card.classList.add("is-visible"));
    }

    return true;
  };

  if (!mountEffects()) {
    const observer = new MutationObserver(() => {
      if (mountEffects()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
