// The ONLY file that touches chrome.* APIs.
// For Firefox/Safari ports, change just this file.
// Works without the "storage" permission: it falls back to enabled = true.
(function (ns) {
  function hasStorage() {
    try {
      return !!(chrome && chrome.storage && chrome.storage.local);
    } catch (e) {
      return false;
    }
  }

  ns.platform = {
    // False after the extension is reloaded/disabled (context invalidated)
    isContextValid() {
      try {
        return !!(chrome && chrome.runtime && chrome.runtime.id);
      } catch (e) {
        return false;
      }
    },

    getEnabled(callback) {
      if (!hasStorage()) return callback(true);
      try {
        chrome.storage.local.get({ enabled: true }, (r) => callback(r.enabled !== false));
      } catch (e) {
        callback(true);
      }
    },

    onEnabledChange(callback) {
      if (!hasStorage()) return;
      try {
        chrome.storage.onChanged.addListener((changes, area) => {
          if (area === 'local' && changes.enabled) {
            callback(changes.enabled.newValue !== false);
          }
        });
      } catch (e) {
        /* ignore */
      }
    },

    incrementSkipCount() {
      if (!hasStorage()) return;
      try {
        chrome.storage.local.get({ skipCount: 0 }, (r) => {
          chrome.storage.local.set({ skipCount: (r.skipCount || 0) + 1 });
        });
      } catch (e) {
        /* ignore */
      }
    }
  };
})((window.YTAS = window.YTAS || {}));