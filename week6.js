// 1. Mobile Navigation Toggle with ARIA State
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// 2. Dark / Light Theme Toggle with ARIA State
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-mode");
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
  });
}

// 3. Accessible Form Validation
const contactForm = document.getElementById("contactForm");
const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const message = document.getElementById("message");
const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");
const formFeedback = document.getElementById("formFeedback");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    let isValid = true;

    // Clear previous errors
    [fullName, email, message].forEach((field) => {
      field.setAttribute("aria-invalid", "false");
    });
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formFeedback.className = "form-feedback";
    formFeedback.textContent = "";

    // Validate Name
    if (fullName.value.trim().length < 3) {
      nameError.textContent = "Please enter your full name (at least 3 characters).";
      fullName.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    // Validate Email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = "Please enter a valid email address (e.g., name@example.com).";
      email.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    // Validate Message
    if (message.value.trim().length < 10) {
      messageError.textContent = "Please write a message of at least 10 characters.";
      message.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!isValid) {
      formFeedback.classList.add("error");
      formFeedback.textContent = "Please fix the errors above before submitting the form.";
    } else {
      formFeedback.classList.add("success");
      formFeedback.textContent = `Thank you, ${fullName.value.trim()}! Your message has been received.`;
      contactForm.reset();
    }
  });
}