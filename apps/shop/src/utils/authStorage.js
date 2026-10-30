const AUTH_EMAIL_KEY = 'userEmail';

export function getUserEmail() {
  const email = localStorage.getItem(AUTH_EMAIL_KEY);
  return email && email.trim() ? email.trim() : null;
}

export function setUserEmail(email) {
  localStorage.setItem(AUTH_EMAIL_KEY, email.trim());
}

export function clearAuth() {
  localStorage.removeItem(AUTH_EMAIL_KEY);
}

export function isAuthenticated() {
  return Boolean(getUserEmail());
}
