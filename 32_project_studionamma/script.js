// 1. OVERLAY NAVIGATION MENU
const menuBtn = document.querySelector("#menuBtn");
const closeMenuBtn = document.querySelector("#closeMenuBtn");
const fixedMenu = document.querySelector("#fixedMenu");
const menuLinks = document.querySelectorAll(".menu-item");

function toggleMenu(open) {
  if (open === undefined) {
    fixedMenu.classList.toggle("open");
  } else if (open) {
    fixedMenu.classList.add("open");
  } else {
    fixedMenu.classList.remove("open");
  }
}

if (menuBtn) menuBtn.addEventListener("click", () => toggleMenu(true));
if (closeMenuBtn) closeMenuBtn.addEventListener("click", () => toggleMenu(false));

menuLinks.forEach((link) => {
  link.addEventListener("click", () => toggleMenu(false));
});

// Close menu on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && fixedMenu.classList.contains("open")) {
    toggleMenu(false);
  }
});

// 2. DARK / LIGHT MODE TOGGLE
const themeToggle = document.querySelector("#themeToggle");
const modeText = document.querySelector("#modeText");

// Check saved preference or default
const savedTheme = localStorage.getItem("namma-theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  if (modeText) modeText.innerText = "LIGHT";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    if (modeText) modeText.innerText = isDark ? "LIGHT" : "DARK";
    localStorage.setItem("namma-theme", isDark ? "dark" : "light");
  });
}

// 3. CURSOR POINTER AND VIDEO BOX CURSOR
const box = document.querySelector("#cursorBox");
const pointer = document.querySelector("#pointer");
const hero = document.querySelector(".hero");

if (hero && box && pointer) {
  hero.addEventListener("mousemove", (e) => {
    box.style.left = e.clientX + "px";
    box.style.top = e.clientY + "px";
    box.style.transition = "all 0.15s ease-out";
    box.style.visibility = "visible";
    pointer.style.visibility = "hidden";
  });

  hero.addEventListener("mouseleave", () => {
    box.style.visibility = "hidden";
    pointer.style.visibility = "visible";
  });
}

if (pointer) {
  document.addEventListener("mousemove", (e) => {
    pointer.style.left = e.clientX + "px";
    pointer.style.top = e.clientY + "px";
  });

  document.addEventListener("mouseleave", () => {
    pointer.style.visibility = "hidden";
    if (box) box.style.visibility = "hidden";
  });

  document.addEventListener("mouseenter", () => {
    pointer.style.visibility = "visible";
  });
}

// 4. HERO STACKED CARDS HOVER TRIGGER
const triggers = document.querySelectorAll(".hover-trigger");

triggers.forEach((trigger) => {
  const cards = trigger.querySelectorAll(".stack-card");

  trigger.addEventListener("mouseenter", () => {
    cards.forEach((card) => card.classList.add("show"));
  });

  trigger.addEventListener("mouseleave", () => {
    cards.forEach((card) => card.classList.remove("show"));
  });
});

// 5. PORTFOLIO FILTER BUTTONS
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      if (category === "all" || cardCategory === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 6. PROJECT MODAL POPUP
const projectModal = document.querySelector("#projectModal");
const modalClose = document.querySelector("#modalClose");
const modalImg = document.querySelector("#modalImg");
const modalTitle = document.querySelector("#modalTitle");
const modalCategory = document.querySelector("#modalCategory");
const modalYear = document.querySelector("#modalYear");
const modalDesc = document.querySelector("#modalDesc");
const modalContactBtn = document.querySelector("#modalContactBtn");

projectCards.forEach((card) => {
  card.addEventListener("click", () => {
    const title = card.getAttribute("data-title");
    const category = card.getAttribute("data-category");
    const year = card.getAttribute("data-year");
    const desc = card.getAttribute("data-desc");
    const img = card.getAttribute("data-img");

    if (modalTitle) modalTitle.innerText = title;
    if (modalCategory) modalCategory.innerText = category.toUpperCase();
    if (modalYear) modalYear.innerText = year;
    if (modalDesc) modalDesc.innerText = desc;
    if (modalImg) modalImg.src = img;

    if (projectModal) projectModal.classList.add("active");
  });
});

function closeModal() {
  if (projectModal) projectModal.classList.remove("active");
}

if (modalClose) modalClose.addEventListener("click", closeModal);
if (projectModal) {
  projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModal();
  });
}

if (modalContactBtn) {
  modalContactBtn.addEventListener("click", closeModal);
}

// 7. LET'S TALK BUTTON SCROLL TO CONTACT
const talkBtn = document.querySelector("#talkBtn");
if (talkBtn) {
  talkBtn.addEventListener("click", () => {
    const contactSec = document.querySelector("#contact");
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: "smooth" });
    }
  });
}

// 8. CONTACT FORM SUBMISSION
const contactForm = document.querySelector("#contactForm");
const formSuccess = document.querySelector("#formSuccess");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (formSuccess) {
      formSuccess.classList.add("show");
      contactForm.reset();
      setTimeout(() => {
        formSuccess.classList.remove("show");
      }, 5000);
    }
  });
}

// 9. BACK TO TOP BUTTON
const backToTopBtn = document.querySelector("#backToTop");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}