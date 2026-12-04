const inquiryForm = document.querySelector('#inquiry-form');
const fullName = document.querySelector('#full-name');
const preview = document.querySelector('#inquiry-preview');
const next = inquiryForm.querySelector('button[type="submit"]');

fullName.addEventListener('input', () => fullName.setCustomValidity(''));
inquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  fullName.setCustomValidity(fullName.value.trim() ? '' : 'Please enter your full name.');
  if (!inquiryForm.reportValidity()) return;

  inquiryForm.hidden = true;
  preview.hidden = false;
  preview.querySelector('h2').focus();
});

document.querySelector('#inquiry-back').addEventListener('click', () => {
  preview.hidden = true;
  inquiryForm.hidden = false;
  fullName.focus();
});

next.disabled = false;
