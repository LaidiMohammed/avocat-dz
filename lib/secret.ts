"use client";

const KEY = "avocat-unlocked";
const PASSWORD = "ldldld";

export function isAvocatUnlocked() {
  if (typeof window === "undefined") return false;
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function tryUnlockAvocat(pw: string) {
  const ok = pw === PASSWORD;
  if (ok) {
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* ignore */
    }
  }
  return ok;
}

export function lockAvocat() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}
