export function getCsrfToken() {
  return document.cookie
    .split("; ")
    .find(c => c.startsWith("tenant_csrf_token="))
    ?.split("=")[1];
}