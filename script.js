/* ==================================================
   DOM ELEMENTS
================================================== */

const root = document.documentElement;

// Navbar
const menuToggle = document.querySelector("#menu-toggle");
const navbarMenu = document.querySelector("#navbar-menu");
const navbarLinks = navbarMenu?.querySelectorAll("a");

// Navigation
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".navbar nav a");

// Projects
const projectCards = document.querySelectorAll(".projects-card");
const showProjectsButton = document.querySelector(".show-projects-button");
const projectsCounter = document.querySelector("#projects-counter");

/* ==================================================
   MOUSE GLOW
================================================== */

const hasFinePointer = window.matchMedia(
  "(hover: hover) and (pointer: fine)",
).matches;

if (hasFinePointer) {
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  let glowX = mouseX;
  let glowY = mouseY;

  document.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.25;
    glowY += (mouseY - glowY) * 0.25;

    root.style.setProperty("--mouse-x", `${glowX}px`);
    root.style.setProperty("--mouse-y", `${glowY}px`);

    requestAnimationFrame(animateGlow);
  }

  animateGlow();
}

/* ==================================================
   ACTIVE NAVIGATION LINK
================================================== */

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.remove("active");
      });

      const activeLink = document.querySelector(
        `.navbar nav a[href="#${entry.target.id}"]`,
      );

      activeLink?.classList.add("active");
    });
  },
  {
    threshold: 0.4,
  },
);

sections.forEach((section) => {
  observer.observe(section);
});

/* ==================================================
   PROJECTS
================================================== */

const VISIBLE_PROJECTS = 3;
const PROJECT_ANIMATION_DURATION = 350;

projectCards.forEach((card, index) => {
  if (index >= VISIBLE_PROJECTS) {
    card.classList.add("is-hidden");
  }
});

function toggleProjects() {
  const areProjectsHidden =
    projectCards.length > VISIBLE_PROJECTS &&
    projectCards[VISIBLE_PROJECTS].classList.contains("is-hidden");

  projectCards.forEach((card, index) => {
    if (index < VISIBLE_PROJECTS) return;

    if (areProjectsHidden) {
      showProject(card);
    } else {
      hideProject(card);
    }
  });

  updateProjectsUI(areProjectsHidden);
}

function showProject(card) {
  card.classList.remove("is-hidden");
  card.classList.remove("is-revealing");

  // Restart animation
  void card.offsetWidth;

  card.classList.add("is-revealing");
}

function hideProject(card) {
  card.classList.remove("is-revealing");
  card.classList.add("is-hiding");

  setTimeout(() => {
    card.classList.add("is-hidden");
    card.classList.remove("is-hiding");
  }, PROJECT_ANIMATION_DURATION);
}

function updateProjectsUI(showingAll) {
  showProjectsButton.textContent = showingAll ? "$ view less" : "$ view all";

  projectsCounter.textContent = showingAll
    ? `${projectCards.length} of ${projectCards.length} visible`
    : `${Math.min(VISIBLE_PROJECTS, projectCards.length)} of ${projectCards.length} visible`;

  showProjectsButton.setAttribute("aria-expanded", showingAll);
}

showProjectsButton?.addEventListener("click", toggleProjects);

/* ==================================================
   MOBILE NAVBAR
================================================== */

function toggleMobileMenu() {
  const isOpen = navbarMenu.classList.toggle("open");

  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", isOpen);
}

function closeMobileMenu() {
  navbarMenu.classList.remove("open");
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

menuToggle?.addEventListener("click", toggleMobileMenu);

navbarLinks?.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});
