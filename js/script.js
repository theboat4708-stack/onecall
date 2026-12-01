const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.primary-nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

const form = document.getElementById('enquiry-form');
const fileInput = document.getElementById('photos');
const filePreview = document.getElementById('file-preview');
const formError = document.getElementById('form-error');
const successPanel = document.getElementById('form-success');
const submitButton = form ? form.querySelector('button[type="submit"]') : null;

if (fileInput && filePreview && formError) {
  fileInput.addEventListener('change', () => {
    filePreview.innerHTML = '';
    const files = Array.from(fileInput.files || []);
    if (files.length > 8) {
      formError.textContent = 'Please select no more than 8 photos.';
      fileInput.value = '';
      return;
    }
    if (files.some(file => file.size > 8 * 1024 * 1024)) {
      formError.textContent = 'Each photo must be 8MB or smaller.';
      fileInput.value = '';
      return;
    }
    formError.textContent = '';
    files.forEach(file => {
      const chip = document.createElement('span');
      chip.className = 'file-chip';
      chip.textContent = `${file.name} (${(file.size / 1024 / 1024).toFixed(1)}MB)`;
      filePreview.appendChild(chip);
    });
  });
}

if (form && formError && successPanel) {
  form.addEventListener('submit', async event => {
    event.preventDefault();
    formError.textContent = '';

    // Use the browser's native email validation (type="email") rather than a fragile custom regex.
    if (!form.checkValidity()) {
      form.reportValidity();
      formError.textContent = 'Please check the required fields and enter a valid email address.';
      return;
    }

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitButton.textContent = 'Sending your enquiry…';
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });

      if (!response.ok) {
        let message = 'Sorry, your enquiry could not be sent. Please try again in a moment.';
        try {
          const result = await response.json();
          if (result && result.errors && result.errors.length) {
            message = result.errors.map(item => item.message).join(' ');
          }
        } catch (_) {}
        throw new Error(message);
      }

      form.hidden = true;
      successPanel.hidden = false;
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (error) {
      formError.textContent = error.message || 'Something went wrong. Please try again.';
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitButton.textContent = 'Submit enquiry ↗';
      }
    }
  });
}

const resetButton = document.getElementById('reset-form');
if (resetButton && form && filePreview && formError && successPanel) {
  resetButton.addEventListener('click', () => {
    form.reset();
    filePreview.innerHTML = '';
    formError.textContent = '';
    successPanel.hidden = true;
    form.hidden = false;
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}

/* Before-and-after sliders: drag, tap, or use arrow keys to compare. */
document.querySelectorAll('.comparison-slider').forEach(slider => {
  const range = slider.querySelector('.comparison-range');
  if (!range) return;
  const updateSlider = () => slider.style.setProperty('--position', `${range.value}%`);
  range.addEventListener('input', updateSlider);
  updateSlider();
});
