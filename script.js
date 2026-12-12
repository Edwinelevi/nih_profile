
// Email address that receives visitors' messages.
const RECEIVER_EMAIL = "matovuedwinelevi@gmail.com";

// Get the navigation elements.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close the mobile navigation menu.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu after clicking a navigation link.
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Automatically update the copyright year.
document.getElementById("year").textContent =
  new Date().getFullYear();

// Get the contact form and feedback area.
const form = document.getElementById("contactForm");
const feedback = document.getElementById("feedback");

// Process the visitor's message.
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Check that all required fields are valid.
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // Collect information entered by the visitor.
  const name = document.getElementById("name").value.trim();
  const sender = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // Prepare the email message.
  const body = encodeURIComponent(
    `Name: ${name}\nReply email: ${sender}\n\nMessage:\n${message}`
  );

  // Open the visitor's email application.
  window.location.href =
    `mailto:${RECEIVER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;

  feedback.textContent =
    "Your email application should open with your message ready. Press Send to deliver it.";
});
  