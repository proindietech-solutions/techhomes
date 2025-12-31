// Placeholder for future enhancements
// OTP login, validation, API integration
console.log("TECHHOMES24 Admin Login Loaded");

function goToOTP() {
  document.getElementById("step-1").classList.remove("active");
  document.getElementById("step-2").classList.add("active");
}


const roleButtons = document.querySelectorAll(".role-btn");
const forms = document.querySelectorAll(".form");

roleButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    roleButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    forms.forEach(f => f.classList.remove("active"));
    document.getElementById(btn.dataset.role).classList.add("active");
  });
});

const buttons = document.querySelectorAll(".role-btn");
const form = document.querySelectorAll(".form");

buttons.forEach(btn => {
  btn.onclick = () => {
    buttons.forEach(b => b.classList.remove("active"));
    forms.forEach(f => f.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.role).classList.add("active");
  };
});


// final for sliding
document.addEventListener("DOMContentLoaded", () => {
  const roleButtons = document.querySelectorAll(".role-btn");
  const forms = document.querySelectorAll(".form");

  roleButtons.forEach(button => {
    button.addEventListener("click", () => {
      // Remove active state from all buttons
      roleButtons.forEach(btn => btn.classList.remove("active"));
      button.classList.add("active");

      // Hide all forms
      forms.forEach(form => form.classList.remove("active"));

      // Show selected form
      const role = button.getAttribute("data-role");
      document.getElementById(role).classList.add("active");
    });
  });
});
