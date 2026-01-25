function qs(sel, parent = document) {
  return parent.querySelector(sel);
}

function qsa(sel, parent = document) {
  return Array.from(parent.querySelectorAll(sel));
}

function setYear() {
  const el = qs("#year");
  if (el) el.textContent = String(new Date().getFullYear());
}

function setupSmoothScrollButtons() {
  qsa("[data-scroll]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = btn.getAttribute("data-scroll");
      if (!target) return;
      const el = qs(target);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function setupRevealOnScroll() {
  const cards = qsa(".person");
  if (!cards.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  cards.forEach((c) => io.observe(c));
}

function setupPersonGlow() {
  const cards = qsa(".person");
  const bodies = qsa(".card__body");
  const allElements = [...cards, ...bodies];
  if (!allElements.length) return;

  allElements.forEach((el) => {
    const glow = document.createElement("div");
    glow.className = "card-glow";
    Object.assign(glow.style, {
      position: "absolute",
      top: "0",
      left: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: "0",
      background: "radial-gradient(250px circle at var(--x, 50%) var(--y, 50%), rgba(99, 102, 241, 0.12) 0%, transparent 60%)",
      transition: "opacity 150ms ease",
      opacity: "0",
    });
    el.appendChild(glow);

    const gridGlow = document.createElement("div");
    gridGlow.className = "card-grid-glow";
    Object.assign(gridGlow.style, {
      position: "absolute",
      top: "0",
      left: "0",
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: "1",
      background: "radial-gradient(100px circle at var(--x, 50%) var(--y, 50%), rgba(255, 255, 255, 0.08) 0%, transparent 50%)",
      transition: "opacity 150ms ease",
      opacity: "0",
    });
    el.appendChild(gridGlow);

    el.addEventListener("mouseenter", () => {
      glow.style.opacity = "1";
      gridGlow.style.opacity = "1";
    });

    el.addEventListener("mouseleave", () => {
      glow.style.opacity = "0";
      gridGlow.style.opacity = "0";
    });

    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      el.style.setProperty("--x", x + "%");
      el.style.setProperty("--y", y + "%");
    });
  });
}
setYear();
setupSmoothScrollButtons();
setupRevealOnScroll();
setupPersonGlow();
