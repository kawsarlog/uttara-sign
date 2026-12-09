// Server-safe: no React imports, so the root layout can inline it.
const THEME_STORAGE_KEY = "uttara-theme";
const LANGUAGE_STORAGE_KEY = "uttara-language";

/**
 * Inline script for <head>: applies the saved theme and language before
 * first paint so there is no light/dark flash.
 */
export const preferencesBootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(!t){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}if(t==="dark"){d.classList.add("dark")}d.style.colorScheme=t;var l=localStorage.getItem("${LANGUAGE_STORAGE_KEY}");if(l==="বাংলা"){d.lang="bn"}}catch(e){}})();`;
