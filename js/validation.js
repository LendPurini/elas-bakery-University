const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

// The name fied for register.html 
const isRegister = nameInput !== null;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const namePattern = /^\p{L}[\p{L} '’-]*\p{L}$/u;

function getNameError(value) {
  return namePattern.test(value.trim())
    ? ""
    : "Please enter your full name using letters only.";
}

function getEmailError(value) {
  return emailPattern.test(value.trim())
    ? ""
    : "Please enter a valid email, like name@example.com.";
}

function getPasswordError(value) {
  if (value.trim() === "") {
    return "Please enter your password.";
  }r
  // Only new passwords ned to follow the rules
  if (isRegister && !(/[A-Za-z]/.test(value) && /\d/.test(value))) {
    return "Password must contain at least one letter and one number.";
  }
  return "";
}

const checks = [
  [emailInput, getEmailError],
  [passwordInput, getPasswordError],
];

if (isRegister) {
  checks.push([nameInput, getNameError]);
}

function validateField([input, getError]) {
  input.setCustomValidity(getError(input.value));
}

// Clear/Update the error
checks.forEach((check) => {
  check[0].addEventListener("input", () => validateField(check));
});

// The browser's own checks
form.addEventListener("submit", (event) => {
  checks.forEach(validateField);

  if (!form.checkValidity()) {
    event.preventDefault();
    form.reportValidity();
  }
});