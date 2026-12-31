const switchEl = document.getElementById("extensionSwitch");

chrome.storage.sync.get(["enabled"], (result) => {
  switchEl.checked = result?.enabled ?? true;
});

switchEl.addEventListener("change", () => {
  chrome.storage.sync.set({ enabled: switchEl.checked });
});
