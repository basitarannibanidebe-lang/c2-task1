const signupForm = document.getElementById("signupForm");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");
const successMessage = document.getElementById("successMessage");

function showError(input, message) {
  const formGroup = input.closest(".form-group");
  const errorMessage = formGroup.querySelector(".error-message");
  formGroup.classList.add("has-error");
  input.classList.add("invalid");
  input.setAttribute("aria-invalid", "true");
  errorMessage.textContent = message;
}

function removeError(input) {
  const formGroup = input.closest(".form-group");
  const errorMessage = formGroup.querySelector(".error-message");
  formGroup.classList.remove("has-error");
  input.classList.remove("invalid");
  input.setAttribute("aria-invalid", "false");
  errorMessage.textContent = "";
}

function validateFirstName() {
  const value = firstName.value.trim();
  if (value === "") {
    showError(firstName, "First Name cannot be empty");
    return false;
  }
  removeError(firstName);
  return true;
}

function validateLastName() {
  const value = lastName.value.trim();
  if (value === "") {
    showError(lastName, "Last Name cannot be empty");
    return false;
  }
  removeError(lastName);
  return true;
}

function validateEmail() {
  const value = email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value === "") {
    showError(email, "Email cannot be empty");
    return false;
  }
  if (!emailPattern.test(value)) {
    showError(email, "Looks like this is not an email");
    return false;
  }
  removeError(email);
  return true;
}

function validatePassword() {
  const value = password.value.trim();
  if (value === "") {
    showError(password, "Password cannot be empty");
    return false;
  }
  if (value.length < 8) {
    showError(password, "Password must be at least 8 characters");
    return false;
  }
  removeError(password);
  return true;
}

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();
  successMessage.textContent = "";
  const isFirstNameValid = validateFirstName();
  const isLastNameValid = validateLastName();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isFormValid =
    isFirstNameValid && isLastNameValid && isEmailValid && isPasswordValid;
  if (isFormValid) {
    successMessage.textContent = "Your form has been submitted successfully!";
    signupForm.reset();
    [firstName, lastName, email, password].forEach(removeError);
  }
});

firstName.addEventListener("input", function () {
  validateFirstName();
});
lastName.addEventListener("input", function () {
  validateLastName();
});
email.addEventListener("input", function () {
  validateEmail();
});
password.addEventListener("input", function () {
  validatePassword();
});
