const STORAGE_KEY = 'json-editor-theme';

export function getInitialTheme() {
  return localStorage.getItem(STORAGE_KEY) || 'light';
}

export function saveTheme(theme) {
  localStorage.setItem(STORAGE_KEY, theme);
}