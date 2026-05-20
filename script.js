const loader = document.querySelector(".loader");
const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const revealElements = document.querySelectorAll(".reveal");
const backToTop = document.querySelector(".back-to-top");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const year = document.querySelector("#year");

const closeMenu = () => {
  navToggle.classList.remove("active");
  navMenu.classList.remove("active");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
};

window.addEventListener("load", () => {
  loader.classList.add("hidden");
});

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("active");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("nav-open", isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu.classList.contains("active")) {
    closeMenu();
  }
});

const handleHeaderState = () => {
  const hasScrolled = window.scrollY > 12;
  header.classList.toggle("scrolled", hasScrolled);
  backToTop.classList.toggle("visible", window.scrollY > 520);
};

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -40px 0px",
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  {
    threshold: 0.45,
    rootMargin: "-18% 0px -55% 0px",
  }
);

sections.forEach((section) => navObserver.observe(section));

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const enquiryMessage = [
    "New daila. website enquiry",
    "",
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Phone: ${formData.get("phone")}`,
    `Message: ${formData.get("message")}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/919994044830?text=${encodeURIComponent(enquiryMessage)}`;

  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  formStatus.textContent = "WhatsApp is opening with your enquiry details. Please tap send to submit.";
  contactForm.reset();

  window.setTimeout(() => {
    formStatus.textContent = "";
  }, 4500);
});

window.addEventListener("scroll", handleHeaderState, { passive: true });
handleHeaderState();
