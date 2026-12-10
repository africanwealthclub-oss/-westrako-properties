// Demo store: listings, blog posts, enquiries and site settings live in
// localStorage. Admin edits show on the public pages immediately in the
// same browser.
'use client';

import { useCallback, useEffect, useState } from 'react';
import { seedStore, type StoreData } from './data';

export const STORE_KEY = 'westrako-store-v1';

export function loadStore(): StoreData {
  if (typeof window === 'undefined') return seedStore;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return seedStore;
    const parsed = JSON.parse(raw) as StoreData;
    return {
      listings: parsed.listings?.length ? parsed.listings : seedStore.listings,
      posts: parsed.posts?.length ? parsed.posts : seedStore.posts,
      enquiries: parsed.enquiries ?? [],
      settings: { ...seedStore.settings, ...(parsed.settings ?? {}) },
    };
  } catch {
    return seedStore;
  }
}

export function saveStore(data: StoreData) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch {
    // storage full or unavailable — demo keeps in-memory state
  }
}

export function useStore(): [StoreData, (next: StoreData) => void] {
  const [data, setData] = useState<StoreData>(seedStore);
  useEffect(() => {
    setData(loadStore());
  }, []);
  const update = useCallback((next: StoreData) => {
    setData(next);
    saveStore(next);
  }, []);
  return [data, update];
}

export function addEnquiry(
  data: StoreData,
  enquiry: { name: string; phone: string; plot: string; message: string },
): StoreData {
  const item = {
    ...enquiry,
    id: `en${Date.now()}`,
    date: new Date().toISOString().slice(0, 10),
    read: false,
  };
  return { ...data, enquiries: [item, ...data.enquiries] };
}
