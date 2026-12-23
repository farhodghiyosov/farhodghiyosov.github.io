export const themeStorageKey = "farhod-theme";
export const languageStorageKey = "farhod-language";

export function readPreference(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current selection still works when browser storage is unavailable.
  }
}
