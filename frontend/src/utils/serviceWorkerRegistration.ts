// utils/serviceWorkerRegistration.ts
// Registers the Vite PWA service worker for offline caching support

/**
 * Register the service worker.
 * Called from main.tsx on app startup.
 */
export const registerServiceWorker = async (): Promise<void> => {
  // Service workers are only supported in production builds and secure contexts
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/',
      });

      // Log registration status
      if (registration.installing) {
        console.log('[SW] Service worker installing');
      } else if (registration.waiting) {
        console.log('[SW] Service worker installed, waiting to activate');
      } else if (registration.active) {
        console.log('[SW] Service worker active');
      }

      // Listen for future updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (newWorker) {
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              console.log('[SW] New content available; please refresh.');
            }
          });
        }
      });
    } catch (error) {
      console.error('[SW] Service worker registration failed:', error);
    }
  } else {
    console.warn('[SW] Service workers are not supported in this browser.');
  }
};

/**
 * Unregister all service workers (for development/debugging)
 */
export const unregisterServiceWorker = async (): Promise<void> => {
  if ('serviceWorker' in navigator) {
    const registrations = await navigator.serviceWorker.getRegistrations();
    for (const registration of registrations) {
      await registration.unregister();
    }
  }
};
