// The email inbox where  to receive messages.
const RECEIVER_EMAIL = "matovuedwinelevi@gmail.com";

// Mobile navigation menu.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Keep the copyright year current.
document.getElementById("year").textContent = new Date().getFullYear();

// GitHub Pages is static hosting, so this form opens an email draft for the visitor.
const form = document.getElementById("contactForm");
const feedback = document.getElementById("feedback");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  if (RECEIVER_EMAIL === "your.email@example.com") {
    feedback.textContent = "Please set your real email address in script.js before publishing.";
    return;
  }
  const name = document.getElementById("name").value.trim();
  const sender = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const body = encodeURIComponent(`Name: ${name}\nReply email: ${sender}\n\nMessage:\n${message}`);
  window.location.href = `mailto:${RECEIVER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;
  feedback.textContent = "Your email application should open with the message ready. Press Send to deliver it.";
});
