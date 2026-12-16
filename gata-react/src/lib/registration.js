// Remembers who just registered so the /registered page can greet them and
// pre-fill their name on the share card. Kept in sessionStorage (per tab, gone
// when the tab closes) with an in-memory fallback if storage is blocked.
const KEY = 'gata:registered-name';
let memoryName = '';

export function saveRegistration(name) {
  memoryName = name;
  try {
    sessionStorage.setItem(KEY, name);
  } catch {
    /* storage unavailable: the in-memory copy still covers this page view */
  }
}

export function loadRegistration() {
  try {
    return sessionStorage.getItem(KEY) || memoryName;
  } catch {
    return memoryName;
  }
}
