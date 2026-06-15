/* =====================================================================
   Stockbit Dark Mode - content script
   Runs at document_start so the dark attribute is applied before the
   page paints (prevents a white flash). Reads the saved preference
   and listens for live toggle messages from the popup.
   ===================================================================== */
(function () {
  "use strict";

  const ATTR = "data-sb-dark";
  const KEY = "sbDarkEnabled";

  // Apply synchronously from a cached value first to minimize flash.
  // chrome.storage is async, so we optimistically enable, then correct.
  function apply(enabled) {
    const root = document.documentElement;
    if (enabled) {
      root.setAttribute(ATTR, "on");
    } else {
      root.removeAttribute(ATTR);
    }
  }

  // Optimistically enable at the earliest moment.
  apply(true);

  // Correct against the saved preference (default: enabled).
  chrome.storage.sync.get({ [KEY]: true }, (res) => {
    apply(!!res[KEY]);
  });

  // React to changes made from the popup in other tabs.
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "sync" && changes[KEY]) {
      apply(!!changes[KEY].newValue);
    }
  });

  // Direct message from the popup for the active tab (instant toggle).
  chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg && msg.type === "SB_TOGGLE") {
      apply(!!msg.enabled);
      sendResponse({ ok: true });
    }
    return true;
  });
})();
