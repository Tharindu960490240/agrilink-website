/* =============================================
   Agri Link Services - script.js (Fixed)
   ============================================= */

// ── Navbar scroll effect ──────────────────────
const navbar = document.getElementById("navbar");

if (navbar) {
  window.addEventListener(
    "scroll",
    () => {
      navbar.classList.toggle("scrolled", window.scrollY > 60);
      updateActiveNavLink();
      toggleScrollTop();
    },
    { passive: true },
  );
}

// ── Hamburger menu ────────────────────────────
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (!link.parentElement.classList.contains("dropdown")) {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
        document
          .querySelectorAll(".dropdown")
          .forEach((d) => d.classList.remove("open"));
      }
    });
  });
}

// ── Dropdown toggle ───────────────────────────
document.querySelectorAll(".dropdown").forEach((dropdown) => {
  const link = dropdown.querySelector(".nav-link");
  if (link) {
    link.addEventListener("click", (e) => {
      e.stopPropagation();
      e.preventDefault();
      const isOpen = dropdown.classList.contains("open");
      document.querySelectorAll(".dropdown").forEach((el) => {
        if (el !== dropdown) el.classList.remove("open");
      });
      dropdown.classList.toggle("open", !isOpen);
    });
  }
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown")) {
    document.querySelectorAll(".dropdown").forEach((dropdown) => {
      dropdown.classList.remove("open");
    });
  }
});

// ── Service form logic ────────────────────────
const trigger = document.getElementById("service-trigger");
if (trigger) {
  const optionsList = document.getElementById("service-options");
  const hiddenInput = document.getElementById("service-input");

  trigger.addEventListener("click", () => {
    optionsList.style.display =
      optionsList.style.display === "block" ? "none" : "block";
  });

  document.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", (e) => {
      trigger.innerText = e.target.innerText;
      hiddenInput.value = e.target.getAttribute("data-value");
      optionsList.style.display = "none";
    });
  });
}

// ── Active nav link tracking ──────────────────
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const scrollY = window.scrollY + 130;
  sections.forEach((section) => {
    const id = section.getAttribute("id");
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!link) return;
    const top = section.offsetTop;
    const height = section.offsetHeight;
    if (scrollY >= top && scrollY < top + height) {
      document
        .querySelectorAll(".nav-link")
        .forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
    }
  });
}

// ── Smooth scroll for anchor links ───────────
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target && navbar) {
      e.preventDefault();
      const top =
        target.getBoundingClientRect().top +
        window.scrollY -
        navbar.offsetHeight -
        12;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// ── Scroll-to-top button ──────────────────────
const scrollTopBtn = document.getElementById("scrollTop");

function toggleScrollTop() {
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
  }
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}

// ── Hero video ────────────────────────────────
const heroVideo = document.getElementById("heroVideo");
if (heroVideo) {
  const playPromise = heroVideo.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      heroVideo.style.display = "none";
    });
  }
  heroVideo.addEventListener("error", () => {
    heroVideo.style.display = "none";
  });
}

// ── Service card tilt ─────────────────────────
document.querySelectorAll(".service-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// ── Init on Load ──────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  // Inject spinner style
  const style = document.createElement("style");
  style.textContent = "@keyframes spin { to { transform: rotate(360deg); } }";
  document.head.appendChild(style);

  updateActiveNavLink();
  toggleScrollTop();
});

// ── Scroll-reveal (Intersection Observer) ─────
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add("visible"), delay);
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
);

document.querySelectorAll(".reveal").forEach((el) => {
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.95) {
    setTimeout(
      () => el.classList.add("visible"),
      Number(el.dataset.delay || 0),
    );
  } else {
    revealObserver.observe(el);
  }
});
