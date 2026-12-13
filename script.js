// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

// Design category filters
const filterButtons = document.querySelectorAll(".filter-btn");
const designItems = document.querySelectorAll(".filter-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    designItems.forEach((card) => {
      const matches = selectedCategory === "all" ||
                      card.dataset.category === selectedCategory;
      card.classList.toggle("hidden", !matches);
    });
  });
});

// Gallery image lightbox
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
const closeLightbox = lightbox?.querySelector(".lightbox-close");

document.querySelectorAll(".gallery-grid img").forEach((image) => {
  image.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.classList.add("open");
  });
});

function hideLightbox() {
  if (lightbox) lightbox.classList.remove("open");
}
closeLightbox?.addEventListener("click", hideLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) hideLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideLightbox();
});

// Contact form validation (front-end demonstration only)
const contactForm = document.querySelector("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim();
    const message = document.querySelector("#message").value.trim();
    const feedback = document.querySelector(".form-message");

    if (!name || !email || !message) {
      feedback.textContent = "Please complete all fields.";
      feedback.style.color = "#a34d42";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.style.color = "#a34d42";
      return;
    }

    feedback.textContent = `Thank you, ${name}! Your message has been checked.`;
    feedback.style.color = "#58714e";
    contactForm.reset();
  });
}
