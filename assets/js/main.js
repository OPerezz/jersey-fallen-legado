// ========================================
// 01 - HERO | PARALLAX
// ========================================

(() => {
  const heroes = document.querySelectorAll(".fallen-legacy");

  if (!heroes.length) return;

  const mobile = window.matchMedia("(max-width: 768px), (pointer: coarse)");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let ticking = false;

  function updateParallax() {
    const viewportHeight = window.innerHeight;

    const intensity = reducedMotion.matches ? 0 : mobile.matches ? 0.4 : 1;

    const measurements = Array.from(heroes).map((hero) => ({
      hero,
      rect: hero.getBoundingClientRect(),
    }));

    measurements.forEach(({ hero, rect }) => {
      if (rect.height === 0 || rect.bottom < 0 || rect.top > viewportHeight) {
        return;
      }

      const progress = Math.max(-0.5, Math.min(1, -rect.top / rect.height));

      const movement = progress * intensity;

      const amplitude = Math.min(rect.height / 850, 1.2);

      hero.style.setProperty("--title-y", `${movement * -320 * amplitude}px`);

      hero.style.setProperty("--jersey-y", `${movement * 240 * amplitude}px`);

      hero.style.setProperty("--rings-y", `${movement * 100 * amplitude}px`);

      hero.style.setProperty(
        "--jersey-scale",
        1 + Math.max(0, movement) * 0.07,
      );
    });

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;

      window.requestAnimationFrame(updateParallax);
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });

  window.addEventListener("resize", requestUpdate, { passive: true });

  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", requestUpdate);

    mobile.addEventListener("change", requestUpdate);
  } else {
    reducedMotion.addListener(requestUpdate);

    mobile.addListener(requestUpdate);
  }

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(requestUpdate);

    heroes.forEach((hero) => observer.observe(hero));
  }

  requestUpdate();
})();

// ========================================
// 02 - LEGACY INTRO | REVEAL ANIMATION
// ========================================
(() => {
  const sections = document.querySelectorAll(".legacy-intro");

  if (!sections.length) return;

  const mobile = window.matchMedia("(max-width: 768px), (pointer: coarse)");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let ticking = false;

  function updateParallax() {
    const viewportHeight = window.innerHeight;

    const intensity = reducedMotion.matches ? 0 : mobile.matches ? 0.4 : 1;

    const measurements = Array.from(sections).map((section) => ({
      section,
      rect: section.getBoundingClientRect(),
    }));

    measurements.forEach(({ section, rect }) => {
      if (rect.height === 0 || rect.bottom < 0 || rect.top > viewportHeight)
        return;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (viewportHeight - rect.top) / (viewportHeight + rect.height),
        ),
      );

      const movement = (progress - 0.5) * intensity;

      section.style.setProperty("--intro-background-y", `${movement * 300}px`);

      section.style.setProperty("--intro-content-y", `${movement * -150}px`);

      section.style.setProperty(
        "--intro-opacity",
        reducedMotion.matches ? 1 : Math.min(1, progress * 4),
      );
    });

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateParallax);
    }
  }

  window.addEventListener("scroll", requestUpdate, {
    passive: true,
  });

  window.addEventListener("resize", requestUpdate, {
    passive: true,
  });

  requestUpdate();
})();

// ========================================
// 03 - LEGACY IMPACT | PARALLAX PHOTOS
// ========================================

(() => {
  const sections = document.querySelectorAll(".legacy-impact");

  if (!sections.length) return;

  const mobile = window.matchMedia("(max-width: 768px), (pointer: coarse)");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let ticking = false;

  function updateImpact() {
    const viewportHeight = window.innerHeight;

    const intensity = reducedMotion.matches ? 0 : mobile.matches ? 0.4 : 1;

    const measurements = Array.from(sections).map((section) => ({
      section,
      rect: section.getBoundingClientRect(),
    }));

    measurements.forEach(({ section, rect }) => {
      if (!rect.height) return;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (viewportHeight - rect.top) / (viewportHeight + rect.height * 0.35),
        ),
      );

      const spread = (1 - progress) * intensity;

      section.style.setProperty("--impact-spread", spread.toFixed(4));
    });

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateImpact);
    }
  }

  window.addEventListener("scroll", requestUpdate, {
    passive: true,
  });

  window.addEventListener("resize", requestUpdate, {
    passive: true,
  });

  if (mobile.addEventListener) {
    mobile.addEventListener("change", requestUpdate);
    reducedMotion.addEventListener("change", requestUpdate);
  } else {
    mobile.addListener(requestUpdate);
    reducedMotion.addListener(requestUpdate);
  }

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(requestUpdate);
    sections.forEach((section) => observer.observe(section));
  }

  requestUpdate();
})();

// ========================================
// 03 - HISTORY |
// ========================================

(() => {
  const sections = document.querySelectorAll(".legacy-journey");

  if (!sections.length) return;

  const desktop = window.matchMedia(
    "(min-width: 901px) and (min-height: 650px) and (pointer: fine)",
  );

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  sections.forEach((section) => {
    const sticky = section.querySelector(".legacy-journey__sticky");
    const viewport = section.querySelector(".legacy-journey__viewport");
    const track = section.querySelector(".legacy-journey__track");

    if (!sticky || !viewport || !track) return;

    let distance = 0;
    let ticking = false;
    let layoutPending = true;

    function updateLayout() {
      const enabled = desktop.matches && !reducedMotion.matches;

      section.classList.toggle("is-enhanced", enabled);

      distance = Math.max(0, track.scrollWidth - viewport.clientWidth);

      if (!enabled || !distance) {
        section.classList.remove("is-enhanced");

        section.style.setProperty("--journey-height", "auto");
        section.style.setProperty("--journey-x", "0px");

        return;
      }

      viewport.scrollLeft = 0;

      section.style.setProperty(
        "--journey-height",
        `${sticky.offsetHeight + distance}px`,
      );
    }

    function updateJourney() {
      ticking = false;

      if (layoutPending) {
        layoutPending = false;

        updateLayout();
      }

      if (!section.classList.contains("is-enhanced")) {
        const available = Math.max(
          0,
          viewport.scrollWidth - viewport.clientWidth,
        );

        const progress = available ? viewport.scrollLeft / available : 0;

        section.style.setProperty(
          "--journey-progress",
          Math.max(0, Math.min(1, progress)),
        );

        return;
      }

      const rect = section.getBoundingClientRect();

      const progress = Math.max(0, Math.min(1, -rect.top / distance));

      section.style.setProperty("--journey-x", `${-distance * progress}px`);

      section.style.setProperty("--journey-progress", progress.toFixed(4));
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;

        requestAnimationFrame(updateJourney);
      }
    }

    function requestLayout() {
      layoutPending = true;

      requestUpdate();
    }

    window.addEventListener("scroll", requestUpdate, {
      passive: true,
    });

    window.addEventListener("resize", requestLayout, {
      passive: true,
    });

    viewport.addEventListener("scroll", requestUpdate, {
      passive: true,
    });

    [desktop, reducedMotion].forEach((media) => {
      if (media.addEventListener) {
        media.addEventListener("change", requestLayout);
      } else {
        media.addListener(requestLayout);
      }
    });

    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(requestLayout);

      observer.observe(viewport);
      observer.observe(track);
    }

    requestLayout();
  });
})();

(() => {
  const sections = document.querySelectorAll(
    ".lp-jersey-legacy .legacy-material",
  );

  if (!sections.length) return;

  const mobile = window.matchMedia("(max-width: 768px), (pointer: coarse)");

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let ticking = false;

  function updateMaterial() {
    const viewportHeight = window.innerHeight;

    const zoomIntensity = reducedMotion.matches
      ? 0
      : mobile.matches
        ? 0.05
        : 0.15;

    const shiftIntensity = reducedMotion.matches ? 0 : mobile.matches ? 6 : 18;

    const measurements = Array.from(sections).map((section) => ({
      section,
      rect: section.getBoundingClientRect(),
    }));

    measurements.forEach(({ section, rect }) => {
      if (!rect.height || rect.bottom < 0 || rect.top > viewportHeight) return;

      const progress = Math.max(
        0,
        Math.min(
          1,
          (viewportHeight - rect.top) / (viewportHeight + rect.height * 0.25),
        ),
      );

      const zoom = 1 + progress * zoomIntensity;

      const shift = (progress - 0.5) * 2 * shiftIntensity;

      section.style.setProperty("--material-zoom", zoom.toFixed(4));

      section.style.setProperty("--material-shift", `${shift.toFixed(2)}px`);
    });

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;

      requestAnimationFrame(updateMaterial);
    }
  }

  window.addEventListener("scroll", requestUpdate, {
    passive: true,
  });

  window.addEventListener("resize", requestUpdate, {
    passive: true,
  });

  [mobile, reducedMotion].forEach((media) => {
    if (media.addEventListener) {
      media.addEventListener("change", requestUpdate);
    } else {
      media.addListener(requestUpdate);
    }
  });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(requestUpdate);

    sections.forEach((section) => observer.observe(section));
  }

  requestUpdate();
})();

window.addEventListener("scroll", reveal);

function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var revealTop = reveals[i].getBoundingClientRect().top;
        var revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}

(() => {
    document.addEventListener("input", (event) => {
        const input = event.target;

        if (!input.matches("#legacy-nick, #legacy-number")) return;

        const section = input.closest(".legacy-personalization");

        if (!section) return;

        const nick = section.querySelector(".legacy-personalization__nick");
        const number = section.querySelector(".legacy-personalization__number");
        const jersey = section.querySelector(".legacy-personalization__jersey");
        const counter = section.querySelector(".legacy-personalization__counter");

        if (input.id === "legacy-nick") {
            const value = input.value
                .replace(/[^a-zA-Z0-9 ]/g, "")
                .toUpperCase()
                .slice(0, 16);

            input.value = value;

            if (nick) {
                nick.textContent = value.trim() || "YOUR NICKNAME";
            }

            if (counter) {
                counter.textContent = `${value.length} / 16`;
            }

            if (jersey && nick) {
                const scale = nick.offsetWidth
                    ? Math.min(1, (jersey.clientWidth * 0.45) / nick.offsetWidth)
                    : 1;

                nick.style.setProperty("--nick-scale", scale);
            }
        }

        if (input.id === "legacy-number") {
            const value = input.value
                .replace(/[^0-9]/g, "")
                .slice(0, 2);

            input.value = value;

            if (number) {
                number.textContent = value || "00";
            }
        }
    });
})();

