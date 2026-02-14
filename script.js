document.addEventListener("DOMContentLoaded", function () {

  // ===============================
  // Smooth Scroll for Internal Links
  // ===============================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');

      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });


  // ===============================
  // Highlight Active Navigation Link
  // ===============================
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });


  // ===============================
  // Contact Form Validation
  // ===============================
  const form = document.getElementById("contactForm");

  if (form) {

    const successMessage = document.createElement("p");
    successMessage.style.color = "green";
    successMessage.style.marginTop = "10px";
    successMessage.style.display = "none";
    successMessage.textContent = "Thank you! Your message has been sent successfully.";
    form.appendChild(successMessage);

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const message = document.getElementById("message");

      let isValid = true;

      [name, email, message].forEach(field => {
        field.style.border = "1px solid #ccc";
      });

      if (!name.value.trim()) {
        name.style.border = "1px solid red";
        isValid = false;
      }

      if (!email.value.trim() || !validateEmail(email.value)) {
        email.style.border = "1px solid red";
        isValid = false;
      }

      if (!message.value.trim()) {
        message.style.border = "1px solid red";
        isValid = false;
      }

      if (!isValid) return;

      successMessage.style.display = "block";
      form.reset();

      setTimeout(() => {
        successMessage.style.display = "none";
      }, 5000);
    });
  }

});


// ===============================
// Email Validation Function
// ===============================
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}
