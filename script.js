// Cursor glow
const glow = document.querySelector(".cursor-glow");
document.addEventListener("mousemove", (e) => {
  if (!glow) return;
  glow.style.opacity = 1;
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

// Basic scroll reveal using [data-aos]
const revealEls = document.querySelectorAll("[data-aos]");
const onScroll = () => {
  const trigger = window.innerHeight * 0.85;
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < trigger) {
      el.classList.add("aos-in");
    }
  });
};
window.addEventListener("scroll", onScroll);
onScroll();
// Track CV downloads
document.querySelector(".btn-primary").addEventListener("click", function(e) {
  console.log("CV downloaded at:", new Date());
  // You can add tracking code here later
});

// ========== CONTACT FORM HANDLER ==========
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    // Clear previous messages
    formMessage.textContent = "";
    formMessage.className = "form-message";
    
    // Disable button
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
  });
}

// Handle Formspree response (when page reloads after submission)
window.addEventListener("load", function() {
  const urlParams = new URLSearchParams(window.location.search);
  
  if (urlParams.has("success")) {
    if (formMessage) {
      formMessage.textContent = "✓ Message sent successfully! I'll get back to you soon.";
      formMessage.className = "form-message success";
      
      // Reset form
      if (contactForm) contactForm.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
      
      // Clear message after 5 seconds
      setTimeout(() => {
        formMessage.textContent = "";
        formMessage.className = "form-message";
      }, 5000);
    }
  }
});
