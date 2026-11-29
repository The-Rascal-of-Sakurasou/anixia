/* ANIXIA Japanese-only language policy.
 * Keep every page in Japanese and remove legacy language-switch controls.
 */
(() => {
  "use strict";
  const enforceJapanese = () => {
    document.documentElement.lang = "ja";
    document.documentElement.dataset.anixiaLanguage = "ja";
    document.querySelectorAll("#language-toggle,.anixia-language,.language-toggle").forEach(node => node.remove());
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", enforceJapanese, { once: true });
  } else {
    enforceJapanese();
  }
  const observer = new MutationObserver(() => enforceJapanese());
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.ANIXIA_LANG = () => "ja";
  window.ANIXIA_SET_LANGUAGE = () => false;
})();
