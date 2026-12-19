const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  const darkMode = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = darkMode ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(darkMode));
});

const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
const emailLink = document.querySelector('.contact a');

copyButton.addEventListener('click', async () => {
  copyStatus.textContent = '';
  try {
    if (!navigator.clipboard?.writeText) {
      throw new Error('Clipboard API unavailable');
    }
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    copyStatus.textContent = 'Email copied successfully!';
  } catch {
    copyStatus.textContent = 'Could not copy the email. Please select and copy it manually.';
  }
});
