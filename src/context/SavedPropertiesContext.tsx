"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

interface SavedPropertiesContextType {
  savedIds: string[];
  isSaved: (id: string) => boolean;
  toggleSave: (id: string) => void;
  clearSaved: () => void;
  savedCount: number;
}

const STORAGE_KEY = "haven_saved_villas_v1";

const emptySnapshot: string[] = [];
let cachedRawValue: string | null = null;
let cachedSnapshot: string[] = emptySnapshot;

function getSnapshot(): string[] {
  if (typeof window === "undefined") return emptySnapshot;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawValue) {
      return cachedSnapshot;
    }
    cachedRawValue = raw;
    if (!raw) {
      cachedSnapshot = emptySnapshot;
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.every((id) => typeof id === "string")) {
      cachedSnapshot = parsed;
      return cachedSnapshot;
    }
    cachedSnapshot = emptySnapshot;
    return cachedSnapshot;
  } catch {
    cachedRawValue = null;
    cachedSnapshot = emptySnapshot;
    return cachedSnapshot;
  }
}

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorageEvent = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener("storage", handleStorageEvent);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorageEvent);
  };
}

function getServerSnapshot(): string[] {
  return emptySnapshot;
}

const SavedPropertiesContext = createContext<SavedPropertiesContextType | undefined>(
  undefined
);

export function SavedPropertiesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const savedIds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleSave = (id: string) => {
    const current = getSnapshot();
    const next = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Handle storage quota or private window limits
    }
    emitChange();
  };

  const clearSaved = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      //
    }
    emitChange();
  };

  const isSaved = (id: string) => savedIds.includes(id);

  return (
    <SavedPropertiesContext.Provider
      value={{
        savedIds,
        isSaved,
        toggleSave,
        clearSaved,
        savedCount: savedIds.length,
      }}
    >
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export function useSavedProperties() {
  const context = useContext(SavedPropertiesContext);
  if (!context) {
    throw new Error(
      "useSavedProperties must be used within a SavedPropertiesProvider"
    );
  }
  return context;
}
