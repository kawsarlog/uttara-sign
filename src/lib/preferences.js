"use client";

import { useSyncExternalStore } from "react";

export const LANGUAGE_STORAGE_KEY = "uttara-language";
export const THEME_STORAGE_KEY = "uttara-theme";
export const LANGUAGES = ["EN", "বাংলা"];

const LANGUAGE_EVENT = "uttara-language-change";
const isLanguage = (value) => LANGUAGES.includes(value);

function readLanguage() {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // Storage can be blocked (private mode); fall back to the cookie.
  }

  try {
    const match = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${LANGUAGE_STORAGE_KEY}=`));
    const value = match ? decodeURIComponent(match.split("=")[1]) : null;
    if (isLanguage(value)) return value;
  } catch {
    // Ignore cookie access errors.
  }

  return "EN";
}

function subscribeLanguage(callback) {
  const onStorage = (event) => {
    if (event.key === LANGUAGE_STORAGE_KEY) callback();
  };

  window.addEventListener(LANGUAGE_EVENT, callback);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(LANGUAGE_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

/** Current UI language ("EN" | "বাংলা"). Renders "EN" on the server. */
export function useLanguage() {
  return useSyncExternalStore(subscribeLanguage, readLanguage, () => "EN");
}

export function setLanguage(lang) {
  if (!isLanguage(lang)) return;

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors.
  }

  try {
    document.cookie = `${LANGUAGE_STORAGE_KEY}=${encodeURIComponent(
      lang
    )}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Ignore cookie access errors.
  }

  document.documentElement.lang = lang === "EN" ? "en" : "bn";
  window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: lang }));
}

function readTheme() {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function subscribeTheme(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

/** Current colour theme ("light" | "dark"), driven by the <html> class. */
export function useTheme() {
  return useSyncExternalStore(subscribeTheme, readTheme, () => "light");
}

export function setTheme(theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document.documentElement.style.colorScheme = theme;

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage access errors.
  }
}
