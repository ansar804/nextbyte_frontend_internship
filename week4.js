// 1. Mobile Navigation Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  menuToggle.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});

// 2. Dark / Light Theme Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// 3. Billing Cycle Tabs (Monthly vs Yearly)
const tabButtons = document.querySelectorAll(".tab-btn");
const prices = document.querySelectorAll(".price");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const billingType = btn.getAttribute("data-billing");
    prices.forEach((price) => {
      price.textContent = price.getAttribute(`data-${billingType}`);
    });
  });
});

// Auto-fill plan name when user clicks "Choose"
const planButtons = document.querySelectorAll(".select-plan");
const messageField = document.getElementById("message");

planButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const planName = btn.getAttribute("data-plan");
    messageField.value = `Hello, I am interested in the ${planName} plan.`;
  });
});

// 4. FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const question = item.querySelector(".faq-question");
  question.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    faqItems.forEach((i) => {
      i.classList.remove("open");
      i.querySelector("span").textContent = "+";
    });
    if (!isOpen) {
      item.classList.add("open");
      question.querySelector("span").textContent = "−";
    }
  });
});

// 5. Contact Form Validation
const contactForm = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let isValid = true;

  // Reset previous messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  nameInput.classList.remove("invalid");
  emailInput.classList.remove("invalid");
  messageField.classList.remove("invalid");
  formFeedback.className = "form-feedback";
  formFeedback.textContent = "";

  // Validate Name
  if (nameInput.value.trim().length < 3) {
    nameError.textContent = "Please enter your full name (at least 3 characters).";
    nameInput.classList.add("invalid");
    isValid = false;
  }

  // Validate Email
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = "Please enter a valid email address (e.g., name@example.com).";
    emailInput.classList.add("invalid");
    isValid = false;
  }

  // Validate Message
  if (messageField.value.trim().length < 10) {
    messageError.textContent = "Please enter a message of at least 10 characters.";
    messageField.classList.add("invalid");
    isValid = false;
  }

  // Display Clear Feedback
  if (!isValid) {
    formFeedback.classList.add("error");
    formFeedback.textContent = "Please fix the errors highlighted above before submitting.";
  } else {
    formFeedback.classList.add("success");
    formFeedback.textContent = `Thank you, ${nameInput.value.trim()}! Your inquiry has been received.`;
    contactForm.reset();
  }
});