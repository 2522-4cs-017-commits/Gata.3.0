import { useSyncExternalStore } from 'react';

// Tiny History-API router: the site has a single extra page, so a router
// library would be overkill.
export const REGISTERED_PATH = '/registered';
export const POSTER_PATH = '/poster';

const NAV_EVENT = 'gata:navigate';

export function navigate(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new Event(NAV_EVENT));
  window.scrollTo(0, 0);
}

function subscribe(callback) {
  window.addEventListener('popstate', callback);
  window.addEventListener(NAV_EVENT, callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener(NAV_EVENT, callback);
  };
}

const getPathname = () => window.location.pathname.replace(/\/+$/, '') || '/';

export function usePathname() {
  return useSyncExternalStore(subscribe, getPathname, () => '/');
}

// On the home page "#about" works as-is; on other pages it has to become "/#about".
export function useAnchor() {
  const path = usePathname();
  const offHome = path === REGISTERED_PATH || path === POSTER_PATH;
  return (hash) => (offHome ? `/${hash}` : hash);
}
