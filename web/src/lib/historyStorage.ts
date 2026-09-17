/**
 * IndexedDB storage utility for preserving processed images for 3 hours.
 * Uses native IndexedDB to safely store Blobs without the 5MB quota limit of localStorage.
 */

export interface HistoryItem {
  id: string;
  createdAt: number;
  expiresAt: number;
  thumbnailUrl: string; // Small data URL for quick rendering in UI
  originalBlob: Blob;
  cutoutBlob: Blob;
  aspectRatio: number;
  selectedBg?: string;
  blurAmount?: number;
  hasShadow?: boolean;
}

const DB_NAME = "RemovBGG_Studio_DB";
const STORE_NAME = "recent_cutouts";
const DB_VERSION = 1;
export const RETENTION_TIME_MS = 3 * 60 * 60 * 1000; // 3 hours in milliseconds

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB is not available in this environment"));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
        store.createIndex("expiresAt", "expiresAt", { unique: false });
      }
    };

    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };

    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
}

/**
 * Creates a lightweight base64 thumbnail for fast rendering in history list
 */
export async function createThumbnail(blob: Blob, maxSize = 120): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(blob);
    img.src = url;

    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement("canvas");
      let width = img.naturalWidth || 100;
      let height = img.naturalHeight || 100;

      if (width > height) {
        if (width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        }
      } else {
        if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
      }

      canvas.width = Math.max(1, width);
      canvas.height = Math.max(1, height);
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve("");
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/webp", 0.8));
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve("");
    };
  });
}

/**
 * Save a new processed cutout into IndexedDB with 3-hour expiration
 */
export async function saveCutoutToHistory(data: {
  originalBlob: Blob;
  cutoutBlob: Blob;
  aspectRatio: number;
  selectedBg?: string;
  blurAmount?: number;
  hasShadow?: boolean;
}): Promise<HistoryItem | null> {
  try {
    const db = await openDatabase();
    const now = Date.now();
    const thumbnail = await createThumbnail(data.cutoutBlob, 120);

    const item: HistoryItem = {
      id: `cutout_${now}_${Math.random().toString(36).substring(2, 7)}`,
      createdAt: now,
      expiresAt: now + RETENTION_TIME_MS,
      thumbnailUrl: thumbnail,
      originalBlob: data.originalBlob,
      cutoutBlob: data.cutoutBlob,
      aspectRatio: data.aspectRatio,
      selectedBg: data.selectedBg || "transparent",
      blurAmount: data.blurAmount || 0,
      hasShadow: data.hasShadow || false,
    };

    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const request = store.put(item);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });

    // Prune items older than 3 hours
    cleanupExpiredCutouts().catch(console.error);

    return item;
  } catch (err) {
    console.warn("Could not save cutout to history DB:", err);
    return null;
  }
}

/**
 * Retrieve all valid (non-expired) cutouts, newest first
 */
export async function getCutoutHistory(): Promise<HistoryItem[]> {
  try {
    const db = await openDatabase();
    const now = Date.now();

    const items = await new Promise<HistoryItem[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });

    // Filter out expired items (older than 3 hours)
    const validItems = items
      .filter((item) => item.expiresAt > now)
      .sort((a, b) => b.createdAt - a.createdAt);

    return validItems;
  } catch (err) {
    console.warn("Could not retrieve cutout history:", err);
    return [];
  }
}

/**
 * Delete a single item by id
 */
export async function deleteCutoutFromHistory(id: string): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.warn("Could not delete cutout:", err);
  }
}

/**
 * Clear all history
 */
export async function clearCutoutHistory(): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch (err) {
    console.warn("Could not clear cutout history:", err);
  }
}

/**
 * Prune items older than 3 hours
 */
export async function cleanupExpiredCutouts(): Promise<void> {
  try {
    const db = await openDatabase();
    const now = Date.now();

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onsuccess = () => {
      const items = request.result as HistoryItem[];
      for (const item of items) {
        if (item.expiresAt <= now) {
          store.delete(item.id);
        }
      }
    };
  } catch {
    // Ignore cleanup errors
  }
}
