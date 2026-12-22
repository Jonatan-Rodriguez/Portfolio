import ReactGA from 'react-ga4';

const EXCLUDE_STORAGE_KEY = 'ga_exclude_self';

let gaInitialized = false;

const isLocalhost = (): boolean => {
  if (typeof window === 'undefined') return true;
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '[::1]' ||
    host.endsWith('.localhost')
  );
};

const syncSelfExclusion = (): boolean => {
  if (typeof window === 'undefined') return false;

  try {
    const params = new URLSearchParams(window.location.search);
    const yo = params.get('yo');

    if (yo === '1') {
      window.localStorage.setItem(EXCLUDE_STORAGE_KEY, '1');
      return true;
    }

    if (yo === '0') {
      window.localStorage.removeItem(EXCLUDE_STORAGE_KEY);
      return false;
    }

    return window.localStorage.getItem(EXCLUDE_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
};

export const initGA = (): void => {
  const isExcluded = syncSelfExclusion();

  if (gaInitialized || isExcluded || !import.meta.env.PROD || isLocalhost()) {
    return;
  }

  const measurementId = import.meta.env.VITE_GA_MEASUREMENT_ID;
  if (measurementId && measurementId !== 'G-XXXXXXXXXX') {
    ReactGA.initialize(measurementId);
    gaInitialized = true;
  }
};

export type EventParams = Record<string, string | number | boolean>;

export const trackEvent = (eventName: string, params?: EventParams): void => {
  if (!gaInitialized) return;
  ReactGA.event(eventName, params);
};
