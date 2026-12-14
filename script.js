// 1. Light & Dark Theme Switcher
const themeToggle = document.getElementById("themeToggle");
const rootElement = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  rootElement.setAttribute("data-theme", "light");
  themeToggle.textContent = "Dark Mode";
}

themeToggle.addEventListener("click", () => {
  const isLight = rootElement.getAttribute("data-theme") === "light";
  if (isLight) {
    rootElement.removeAttribute("data-theme");
    themeToggle.textContent = "Light Mode";
    localStorage.setItem("portfolio-theme", "dark");
  } else {
    rootElement.setAttribute("data-theme", "light");
    themeToggle.textContent = "Dark Mode";
    localStorage.setItem("portfolio-theme", "light");
  }
});

// 2. Project Category Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const category = card.dataset.category;
      if (filter === "all" || category === filter) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 3. Interactive Contact Form Handler
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const senderName = document.getElementById("senderName").value.trim();
  const senderEmail = document.getElementById("senderEmail").value.trim();
  const senderMessage = document.getElementById("senderMessage").value.trim();

  if (!senderName || !senderEmail || !senderMessage) {
    formStatus.textContent = "Please fill in your name, email, and message.";
    return;
  }

  formStatus.textContent = `Thank you, ${senderName}! Your message has been recorded.`;
  contactForm.reset();
});
