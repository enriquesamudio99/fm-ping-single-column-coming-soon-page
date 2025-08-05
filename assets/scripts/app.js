const form = document.getElementById('form');
const formInput = document.getElementById('form-input');
const formErrorMessage = document.getElementById('form-error-message');

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

const initApp = () => {
  form.addEventListener("submit", handleSubmit);
}

const handleSubmit = (e) => {
  e.preventDefault();

  const email = formInput.value;

  if (email === "") {
    showError(formInput, "Email required");
    return;
  }

  if (!validateEmail(email)) {
    showError(formInput, "Please provide a valid email address");
    return;
  }

  clearError(formInput);

  form.reset();
}

const showError = (input, message) => {
  input.classList.add("form__input--error");
  formErrorMessage.style.display = "block";
  formErrorMessage.textContent = message;
}

const clearError = (input) => {
  input.classList.remove("form__input--error");
  formErrorMessage.style.display = "none";
  formErrorMessage.textContent = "";
}

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}