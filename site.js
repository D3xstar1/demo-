const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
const form = document.querySelector('form');
const practiceArea = document.querySelector('#area');
const status = document.querySelector('.form-status');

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

document.querySelector('.header').classList.add('menu-ready');

if (form) {
  const emailLink = document.querySelector('#firm-email');
  const copyButton = document.querySelector('#copy-email');
  const copyStatus = document.querySelector('#copy-status');
  const recipient = emailLink.getAttribute('href');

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

  const selectedPractice = new URLSearchParams(window.location.search).get('practice');
  if ([...practiceArea.options].some((option) => option.value === selectedPractice)) {
    practiceArea.value = selectedPractice;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.querySelector('#enquiry-name').value.trim();
    const email = document.querySelector('#enquiry-email').value.trim();
    const phone = document.querySelector('#enquiry-phone').value.trim();
    const message = document.querySelector('#enquiry-message').value.trim();
    if (!name || !message) {
      status.textContent = 'Please enter your name and a brief message.';
      form.querySelector(name ? '#enquiry-message' : '#enquiry-name').focus();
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
    status.textContent = 'Send the draft from your email app. If no app opens, use Copy email address.';
    window.location.href = `${recipient}?subject=${subject}&body=${body}`;
  });

  form.addEventListener('input', () => {
    status.textContent = '';
  });

  form.querySelector('button').disabled = false;
}
