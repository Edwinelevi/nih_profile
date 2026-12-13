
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

// Process the visitor's message using Formspree.
form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Check that all required fields are valid.
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  // Get the submit button.
  const submitButton = form.querySelector('button[type="submit"]');

  // Prevent repeated submissions.
  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  feedback.textContent = "";

  try {
    // Send the form details to Formspree.
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json"
      }
    });

    // Check whether Formspree accepted the message.
    if (response.ok) {
      feedback.textContent =
        "Thank you! Your message has been sent successfully.";

      form.reset();
    } else {
      feedback.textContent =
        "Sorry, your message could not be sent. Please try again.";
    }

  } catch (error) {
    feedback.textContent =
      "Connection error. Please check your internet and try again.";

  } finally {
    // Restore the submit button.
    submitButton.disabled = false;
    submitButton.textContent = "Send message ↗";
  }
});
