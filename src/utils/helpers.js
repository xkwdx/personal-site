export const openSecureEmail = (e) => {
  e.preventDefault();
  const user = import.meta.env.VITE_EMAIL_USER;
  const domain = import.meta.env.VITE_EMAIL_DOMAIN;
  window.location.href = `mailto:${user}@${domain}`;
};