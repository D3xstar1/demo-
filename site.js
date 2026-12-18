const header = document.querySelector('.header');
const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');

if (header && menu && navigation) {
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
  }

  menu.addEventListener('click', () => {
    const expanded = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!expanded));
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  header.classList.add('menu-ready');
}

const emailLink = document.querySelector('#firm-email');
const copyButton = document.querySelector('#copy-email');
const copyStatus = document.querySelector('#copy-status');

if (emailLink && copyButton && copyStatus) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailLink.textContent.trim());
      copyStatus.textContent = 'Email address copied.';
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(emailLink);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      copyStatus.textContent = 'Copy the email address shown above.';
    }
  });
}

const form = document.querySelector('#enquiry-form, #contact form');
const practiceArea = form?.querySelector('#area');
const status = form?.querySelector('.form-status');
const submitButton = form?.querySelector('[type="submit"]');
const nameField = form?.querySelector('#enquiry-name');
const emailField = form?.querySelector('#enquiry-email');
const phoneField = form?.querySelector('#enquiry-phone');
const messageField = form?.querySelector('#enquiry-message');
const recipient = emailLink?.getAttribute('href');

if (form && practiceArea && status && submitButton && nameField && emailField && phoneField && messageField && recipient?.startsWith('mailto:')) {
  const selectedPractice = new URLSearchParams(window.location.search).get('practice');
  if ([...practiceArea.options].some((option) => option.value === selectedPractice)) {
    practiceArea.value = selectedPractice;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const phone = phoneField.value.trim();
    const message = messageField.value.trim();
    if (!name || !message) {
      status.textContent = 'Please enter your name and a brief message.';
      (name ? messageField : nameField).focus();
      return;
    }

    const subject = encodeURIComponent('Website enquiry');
    const body = encodeURIComponent([
      `Name: ${name}`,
      `Email: ${email}`,
      ...(phone ? [`Phone: ${phone}`] : []),
      `Practice area: ${practiceArea.value}`,
      '',
      message
    ].join('\r\n'));
    status.textContent = 'Send the draft from your email app. If no app opens, use the email address shown above.';
    window.location.href = `${recipient}?subject=${subject}&body=${body}`;
  });

  form.addEventListener('input', () => {
    status.textContent = '';
  });

  submitButton.disabled = false;
}
