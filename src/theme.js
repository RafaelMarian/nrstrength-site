const STORAGE_KEY = 'nrstrength-theme';

export function getStoredTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.body.classList.toggle('light-mode', next === 'light');
  document.body.classList.toggle('dark-mode', next === 'dark');
  document.documentElement.style.colorScheme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', next === 'light' ? '#FAF9F6' : '#09090B');
  }
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore private-mode storage failures and keep the in-memory theme.
  }
  return next;
}
