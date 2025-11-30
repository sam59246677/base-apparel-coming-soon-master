// =============================
// Base Apparel Coming Soon - script.js
// =============================

const form = document.getElementById('email-form');
const emailInput = document.getElementById('email-input');
const errorIcon = document.getElementById('error-icon');
const errorMessage = document.getElementById('error-message');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const emailValue = emailInput.value.trim();

  if (emailValue === '') {
    showError('Email field cannot be empty');
  } else if (!validateEmail(emailValue)) {
    showError('Please provide a valid email');
  } else {
    clearError();
    alert('Success! Email submitted.');
  }
});

function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function showError(message) {
  errorMessage.textContent = message;
  errorIcon.style.display = 'block';
  emailInput.style.borderColor = 'hsl(0, 93%, 68%)';
}

function clearError() {
  errorMessage.textContent = '';
  errorIcon.style.display = 'none';
  emailInput.style.borderColor = 'hsl(0, 36%, 70%)';
}
