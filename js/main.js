/*
  TradeLock Africa — behaviour
  ============================
  This file makes the page interactive. It does four small jobs:
    1. Opens and closes the phone menu
    2. Opens the waitlist pop-up, and scrolls to the contact form
    3. Checks the forms before "sending" them
    4. Keeps the footer year up to date

  The FAQ needs no JavaScript: <details> opens and closes by itself.

  Everything is wrapped in { } so our names don't clash with anything else.
*/
{
  /* ---------- 1. PHONE MENU ---------- */
  const nav = document.querySelector('#main-nav');
  const toggle = document.querySelector('.menu-toggle');

  function setMenu(open) {
    nav.classList.toggle('open', open);                 // CSS shows the menu when it has class "open"
    toggle.setAttribute('aria-expanded', String(open)); // tells screen readers whether it's open
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));

  // Close the menu after a link inside it is tapped
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) setMenu(false);
  });


  /* ---------- 2. POP-UP AND CONTACT BUTTONS ----------
     Any button with data-open="waitlist" opens the waitlist pop-up.
     Any button with data-open="sales" scrolls to the contact form. */

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open]');

    // Links that aren't ready yet (Login, Help Center) do nothing for now
    if (e.target.closest('[data-todo]')) e.preventDefault();

    if (!opener) return;

    if (opener.dataset.open === 'sales') {
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  });


  /* ---------- 3. FORMS ----------
     checkForm() looks at every required field and marks the empty or wrong ones.
     It returns true only if everything is filled in correctly. */
  function checkForm(form) {
    let ok = true;
    for (const field of form.querySelectorAll('input, textarea')) {
      field.value = field.value.trim();
      const valid = field.checkValidity();               // uses "required" and type="email" from the HTML
      field.classList.toggle('invalid', !valid);
      field.setAttribute('aria-invalid', String(!valid));
      if (!valid) ok = false;
    }
    return ok;
  }

  /*
    saveSignup() is where the data should be SENT somewhere.
    Right now it only pretends, because a web page on its own has nowhere to store data.

    To make it real, pick a service and replace the inside of this function, for example:

      return fetch('https://YOUR-FORM-SERVICE-URL', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

    See README.md for options (Formspree, Google Sheets, Netlify Forms, Supabase).
  */
  async function saveSignup(kind, data) {
    console.log('Not saved yet. Would send:', kind, data);
    return { preview: true };
  }

  // One handler for both forms
  function handleForm(form, kind, thanks) {
    const msg = form.querySelector('.form-msg');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();                                // stop the browser reloading the page
      msg.className = 'form-msg';

      if (!checkForm(form)) {
        msg.textContent = 'Please fill in the highlighted fields.';
        msg.classList.add('err');
        form.querySelector('.invalid').focus();
        return;
      }

      const data = Object.fromEntries(new FormData(form)); // turns the form into { name: "...", email: "..." }
      const button = form.querySelector('[type=submit]');
      button.disabled = true;

      try {
        const result = await saveSignup(kind, data);
        msg.textContent = result.preview
          ? thanks + ' (Preview only: this form isn’t connected to a service yet, so nothing was saved.)'
          : thanks;
        msg.classList.add('ok');
        form.reset();
      } catch (err) {
        msg.textContent = 'Something went wrong. Please try again, or message us on WhatsApp.';
        msg.classList.add('err');
      } finally {
        button.disabled = false;
      }
    });

    // Remove the red border as soon as someone starts fixing a field
    form.addEventListener('input', (e) => e.target.classList.remove('invalid'));
  }

  handleForm(document.querySelector('#sales-form'), 'sales', 'Thanks, we’ll be in touch within 24 hours.');


  /* ---------- 4. FOOTER YEAR ---------- */
  document.querySelector('#year').textContent = new Date().getFullYear();
}
