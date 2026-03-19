export function setLocalStorage(key: string, value: string): void {
  if (typeof window === 'undefined') return; // SSR safety
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.error('Failed to set localStorage:', e);
  }
}

export function getLocalStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(key);
  } catch (e) {
    console.error('Failed to get localStorage:', e);
    return null;
  }
}

export function removeLocalStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Failed to remove localStorage:', e);
  }
}

export function clearAllLocalStorage(): void {
  if (typeof window === 'undefined') return; // SSR safety
  try {
    localStorage.clear();
  } catch (e) {
    console.error('Failed to clear localStorage:', e);
  }
}

