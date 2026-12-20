export interface SavedData {
  login: string;
  remember: boolean;
}

export const storageKey = "savedLogin";

export function saveData(login: string, remember: boolean): void {
  if (remember) {
    localStorage.setItem(storageKey, login);
    sessionStorage.removeItem(storageKey);
  } else {
    sessionStorage.setItem(storageKey, login);
    localStorage.removeItem(storageKey);
  }
}

export function loadData(): SavedData | null {
  const fromLocal = localStorage.getItem(storageKey);
  if (fromLocal) {
    return { login: fromLocal, remember: true };
  }
  const fromSession = sessionStorage.getItem(storageKey);
  if (fromSession) {
    return { login: fromSession, remember: false };
  }
  return null;
}