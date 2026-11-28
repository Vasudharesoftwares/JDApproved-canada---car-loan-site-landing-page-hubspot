const form = document.getElementById("lead-form");
const success = document.getElementById("success-state");
const error = document.getElementById("form-error");
document.getElementById("year").textContent = new Date().getFullYear();

form.addEventListener("submit", (event) => {
  event.preventDefault();
  error.textContent = "";
  if (!form.reportValidity()) return;
  const email = document.getElementById("email").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.textContent = "Please enter a valid email address.";
    return;
  }
  // Intentionally no network request, CRM connection, or local storage in this demo.
  form.hidden = true;
  success.hidden = false;
  success.scrollIntoView({ behavior: "smooth", block: "center" });
});

document.getElementById("reset-form").addEventListener("click", () => {
  success.hidden = true;
  form.hidden = false;
  form.reset();
  error.textContent = "";
});