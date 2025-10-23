/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { openDB, deleteDB, wrap, unwrap } from 'https://esm.sh/idb@8';

const STATIC_CACHE_NAME = 'civic-issue-app-static-v3';
const DATA_CACHE_NAME = 'civic-issue-app-data-v2';
const urlsToCache = [
  '/',
  '/index.html',
  '/index.css',
  '/index.tsx',
  '/manifest.json',
  'https://www.gstatic.com/images/branding/product/1x/google_g_co_64dp.png',
  'https://www.gstatic.com/images/branding/product/1x/google_g_co_128dp.png',
  'https://www.gstatic.com/images/branding/product/1x/google_g_co_192dp.png',
  'https://www.gstatic.com/images/branding/product/1x/google_g_co_512dp.png',
];

const DB_NAME = 'civic-app-db';
const SUBMISSION_STORE_NAME = 'offline-submissions';

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE_NAME)
      .then((cache) => {
        console.log('Opened static cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('activate', (event) => {
  const cacheWhitelist = [STATIC_CACHE_NAME, DATA_CACHE_NAME];
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  // For now, we only cache GET requests. Let others pass through.
  if (event.request.method !== 'GET') {
    return;
  }
  
  // For app shell files, use cache-first
  if (urlsToCache.some(url => event.request.url.endsWith(url) || event.request.url === url)) {
    event.respondWith(
      caches.match(event.request).then(response => response || fetch(event.request))
    );
    return;
  }

  // For other requests (simulated API calls), use network falling back to cache
  event.respondWith(
    fetch(event.request).then((networkResponse) => {
      return caches.open(DATA_CACHE_NAME).then((cache) => {
        // Don't cache non-successful or opaque responses
        if (networkResponse.status === 200 && (networkResponse.type === 'basic' || networkResponse.type === 'cors')) {
            cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      });
    }).catch(() => {
      // If network fails, try to get it from the cache
      return caches.match(event.request);
    })
  );
});

// --- BACKGROUND SYNC ---
async function syncOfflineSubmissions() {
    try {
        const db = await openDB(DB_NAME, 1);
        const allSubmissions = await db.getAll(SUBMISSION_STORE_NAME);
        
        // This is a simulation. In a real app, you would POST to your server.
        const syncPromises = allSubmissions.map(async (submission) => {
            console.log('Syncing submission:', submission);
            // Simulate a successful API call
            await new Promise(resolve => setTimeout(resolve, 500)); 
            
            // On successful sync, remove from IndexedDB
            await db.delete(SUBMISSION_STORE_NAME, submission.queueId);
            console.log('Successfully synced and removed:', submission.queueId);
            
            // Notify clients that sync is complete
            const clients = await self.clients.matchAll();
            clients.forEach(client => {
                client.postMessage({
                    type: 'SYNC_COMPLETE',
                    payload: { queueId: submission.queueId }
                });
            });
        });

        await Promise.all(syncPromises);
        console.log('Background sync finished.');
    } catch (error) {
        console.error('Error during background sync:', error);
    }
}

self.addEventListener('sync', (event) => {
  if (event.tag === 'sync-reports') {
    console.log('Background sync event received for sync-reports');
    event.waitUntil(syncOfflineSubmissions());
  }
});