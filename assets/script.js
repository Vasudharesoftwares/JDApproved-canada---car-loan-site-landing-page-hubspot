const form = document.getElementById("lead-form");
const success = document.getElementById("success-state");
const error = document.getElementById("form-error");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  error.textContent = "";
  if (!form.reportValidity()) return;

  const email = document.getElementById("email").value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.textContent = "Please enter a valid email address.";
    return;
  }

  // Demo only: no data is transmitted, stored, or sent to a CRM.
  // The two consent choices are intentionally separate for the future live workflow.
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
