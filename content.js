const ATTR_NAME = "data-yt-clean-fullscreen";

function applyEnabledState(enabled) {
  if (!document.documentElement) return;
  if (enabled) {
    document.documentElement.setAttribute(ATTR_NAME, "true");
  } else {
    document.documentElement.removeAttribute(ATTR_NAME);
  }
}

chrome.storage.sync.get(["enabled"], (result) => {
  applyEnabledState(result?.enabled ?? true);
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "sync" && changes.enabled) {
    applyEnabledState(changes.enabled.newValue ?? true);
  }
});
