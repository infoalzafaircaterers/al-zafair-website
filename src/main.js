/* ==========================================================================
   Al Zafair Event Designers & Outdoor Caterers — Client Interactions
   ========================================================================== */

const WHATSAPP_NUMBER = '918592078077';

/**
 * Toggle mobile navigation drawer cleanly with accessible states.
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  if (!toggleBtn || !mobileMenu) return;

  const closeMenu = () => {
    toggleBtn.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('is-open');
    mobileMenu.hidden = true;
  };

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.hidden = isExpanded;
    mobileMenu.classList.toggle('is-open', !isExpanded);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggleBtn.focus();
    }
  });
}

/**
 * Filter gallery items by category.
 */
function initGalleryFilter() {
  const tabs = document.querySelectorAll('.filter-tab');
  const cards = document.querySelectorAll('#gallery-grid .gallery-card');
  if (!tabs.length || !cards.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;

      tabs.forEach((t) => {
        const isSelected = t === tab;
        t.classList.toggle('is-active', isSelected);
        t.setAttribute('aria-selected', String(isSelected));
      });

      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.hidden = !matches;
      });
    });
  });
}

/**
 * Validate contact/enquiry form and compose a structured WhatsApp enquiry.
 */
function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  const statusEl = document.getElementById('form-status');
  if (!form || !statusEl) return;

  const setFieldError = (fieldId, errorId, message) => {
    const input = document.getElementById(fieldId);
    const errorSpan = document.getElementById(errorId);
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (errorSpan) {
      errorSpan.textContent = message;
    }
  };

  const clearErrors = () => {
    setFieldError('name', 'error-name', '');
    setFieldError('phone', 'error-phone', '');
    setFieldError('event-type', 'error-event-type', '');
    setFieldError('guests', 'error-guests', '');
    setFieldError('message', 'error-message', '');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    statusEl.className = 'form-status';
    statusEl.textContent = '';

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const eventType = form.eventType.value.trim();
    const eventDate = form.eventDate.value.trim();
    const guests = form.guests.value.trim();
    const message = form.message.value.trim();

    let hasError = false;

    if (name.length < 2) {
      setFieldError('name', 'error-name', 'Please enter your name.');
      hasError = true;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      setFieldError('phone', 'error-phone', 'Please enter a valid 10-digit phone number.');
      hasError = true;
    }

    if (!eventType) {
      setFieldError('event-type', 'error-event-type', 'Please select an event type.');
      hasError = true;
    }

    if (guests && (Number(guests) < 10 || Number(guests) > 10000)) {
      setFieldError('guests', 'error-guests', 'Guest count must be between 10 and 10,000.');
      hasError = true;
    }

    if (hasError) {
      statusEl.textContent = 'Please review the highlighted fields above.';
      statusEl.classList.add('is-visible', 'form-status--error');
      return;
    }

    const lines = [
      `Hello Al Zafair,`,
      `New Event Enquiry:`,
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Event Type: ${eventType}`,
      eventDate ? `• Preferred Date: ${eventDate}` : null,
      guests ? `• Estimated Guests: ${guests}` : null,
      message ? `• Details: ${message}` : null,
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;

    statusEl.textContent = 'Thank you. Opening WhatsApp with your enquiry details…';
    statusEl.classList.add('is-visible', 'form-status--success');

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    form.reset();
  });
}

function initReviewsCarousel() {
  const track = document.getElementById('reviews-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');
  if (!track || !prevBtn || !nextBtn) return;

  const getStep = () => {
    const firstCard = track.querySelector('.review-card');
    return firstCard ? firstCard.getBoundingClientRect().width + 24 : 360;
  };

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: getStep(), behavior: 'smooth' });
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initGalleryFilter();
  initReviewsCarousel();
  initEnquiryForm();
  initFooterYear();
});
