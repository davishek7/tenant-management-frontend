export let isLoggingOut = false;

export function startLogout() {
  isLoggingOut = true;
}

export function resetAuthState() {
  isLoggingOut = false;
}