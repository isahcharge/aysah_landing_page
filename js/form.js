/**
 * AYSAH — Form Module
 * Handles: contact form validation & submission feedback
 */

export function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', handleSubmit);

  // Real-time validation
  form.querySelectorAll('.form-input, .form-textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
  });
}

function validateField(field) {
  const value   = field.value.trim();
  const name    = field.name;
  let   error   = '';

  if (field.required && !value) {
    error = 'This field is required.';
  } else if (name === 'email' && value && !isValidEmail(value)) {
    error = 'Please enter a valid email address.';
  }

  setFieldError(field, error);
  return !error;
}

function setFieldError(field, message) {
  let errorEl = field.parentElement.querySelector('.form-error');

  if (message) {
    if (!errorEl) {
      errorEl = document.createElement('span');
      errorEl.className = 'form-error';
      errorEl.style.cssText = 'font-size:0.75rem;color:#F87171;margin-top:4px;display:block;';
      field.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = message;
    field.style.borderColor = 'rgba(248,113,113,0.5)';
  } else {
    errorEl?.remove();
    field.style.borderColor = '';
  }
}

async function handleSubmit(e) {
  e.preventDefault();

  const form   = e.currentTarget;
  const fields = form.querySelectorAll('.form-input[required], .form-textarea[required]');
  let   valid  = true;

  fields.forEach(field => {
    if (!validateField(field)) valid = false;
  });

  if (!valid) return;

  const btn = form.querySelector('[type="submit"]');
  const originalMarkup = btn.innerHTML;

  // Simulate loading
  btn.textContent = 'Sending...';
  btn.disabled    = true;
  btn.style.opacity = '0.7';

  await new Promise(r => setTimeout(r, 1500));

  // Show success
  showFormSuccess(form);
  btn.innerHTML = originalMarkup;
  btn.disabled    = false;
  btn.style.opacity = '';
}

function showFormSuccess(form) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div style="
      background: rgba(20,184,166,0.1);
      border: 1px solid rgba(20,184,166,0.3);
      border-radius: 12px;
      padding: 20px 24px;
      text-align: center;
      color: #14B8A6;
      font-weight: 600;
      font-size: 0.95rem;
    ">
      Message received. We will be in touch within 24 hours.
    </div>
  `;

  const successMsg = wrapper.firstElementChild;
  form.insertAdjacentElement('afterend', successMsg);
  form.style.display = 'none';

  setTimeout(() => {
    form.style.display = '';
    form.reset();
    successMsg.remove();
  }, 5000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
