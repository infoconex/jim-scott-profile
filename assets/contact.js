// The regular HTML form action remains available if Formspree's AJAX script cannot load.
(() => {
  const form = document.getElementById('contact-form');
  const entry = document.getElementById('contact-entry');
  const confirmation = document.getElementById('contact-success');
  const sendAnother = document.getElementById('contact-another');
  if (!form || !entry || !confirmation || !sendAnother) return;

  sendAnother.addEventListener('click', () => {
    confirmation.hidden = true;
    confirmation.removeAttribute('data-fs-active');
    entry.hidden = false;
    form.elements.namedItem('name')?.focus();
  });

  window.formspree = window.formspree || function (...args) {
    (window.formspree.q = window.formspree.q || []).push(args);
  };

  window.formspree('initForm', {
    formElement: '#contact-form',
    formId: 'xvkaaojw',
    onSuccess: ({ form: submittedForm }) => {
      // Only clear and hide the form after Formspree confirms delivery.
      submittedForm.reset();
      entry.hidden = true;
      confirmation.hidden = false;
      confirmation.setAttribute('data-fs-active', '');
      confirmation.focus();
    },
  });
})();
