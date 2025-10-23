// Select the time display element
const timeEl = document.getElementById("user-time");

// Function to update time in milliseconds
function updateTime() {
  timeEl.textContent = Date.now();
}

// Update time immediately and then every 1 second
updateTime();
setInterval(updateTime, 1000);


// CONTACT FORM VALIDATION
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const subject = document.getElementById("subject");
    const message = document.getElementById("message");
    const successMsg = document.getElementById("success");

    let valid = true;

    // Reset previous errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    // Validation
    if (!name.value.trim()) {
      valid = false;
      document.getElementById("error-name").textContent = "Full name is required.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim() || !emailPattern.test(email.value)) {
      valid = false;
      document.getElementById("error-email").textContent = "Enter a valid email (name@example.com).";
    }

    if (!subject.value.trim()) {
      valid = false;
      document.getElementById("error-subject").textContent = "Subject is required.";
    }

    if (!message.value.trim() || message.value.length < 10) {
      valid = false;
      document.getElementById("error-message").textContent = "Message must be at least 10 characters.";
    }

    // Success
    if (valid) {
      successMsg.textContent = "✅ Message sent successfully!";
      contactForm.reset();
      setTimeout(() => (successMsg.textContent = ""), 4000);
    }
  });
}

// Highlight active navigation link
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll(".nav-links a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.style.color = "#ffcc00ae";
    link.style.fontWeight = "600";
  }
});
