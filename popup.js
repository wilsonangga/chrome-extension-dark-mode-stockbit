/* =====================================================================
   Stockbit Dark Mode - popup logic
   ===================================================================== */
(function () {
  "use strict";

  const KEY = "sbDarkEnabled";
  const toggle = document.getElementById("toggle");
  const stateLabel = document.getElementById("state");

  function render(enabled) {
    toggle.checked = enabled;
    stateLabel.textContent = enabled ? "Enabled" : "Disabled";
  }

  // Load saved preference (default: enabled).
  chrome.storage.sync.get({ [KEY]: true }, (res) => {
    render(!!res[KEY]);
  });

  toggle.addEventListener("change", () => {
    const enabled = toggle.checked;
    render(enabled);

    // Persist (syncs to all stockbit tabs via storage.onChanged).
    chrome.storage.sync.set({ [KEY]: enabled });

    // Also push an instant message to the active tab for zero-lag feedback.
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (tab && tab.id != null) {
        chrome.tabs.sendMessage(
          tab.id,
          { type: "SB_TOGGLE", enabled },
          () => void chrome.runtime.lastError, // ignore if no content script
        );
      }
    });
  });
})();
