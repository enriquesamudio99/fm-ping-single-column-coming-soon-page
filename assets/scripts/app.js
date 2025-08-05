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
    formInput.classList.add("form__input--error");
    formErrorMessage.style.display = "block";
    formErrorMessage.textContent = "Email required";
    return;
  }

  if (!validateEmail(email)) {
    formInput.classList.add("form__input--error");
    formErrorMessage.style.display = "block";
    formErrorMessage.textContent = "Please provide a valid email address";
    return;
  }

  formInput.classList.remove("form__input--error");
  formErrorMessage.style.display = "none";
  formErrorMessage.textContent = "";

  form.reset();
}

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}