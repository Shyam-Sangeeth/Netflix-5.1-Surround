chrome.runtime.onInstalled.addListener(({ reason }) => {
  // Open Netflix tabs only pick up the patched player after a reload. Do it on first install only: onInstalled also
  // fires for extension and browser updates, when those tabs already run the patched player and may be mid-film.
  if (reason !== chrome.runtime.OnInstalledReason.INSTALL) return;
  chrome.tabs.query({ url: "*://*.netflix.com/*" }).then((tabs) => {
    for (const tab of tabs) {
      chrome.tabs.reload(tab.id);
    }
  });
});
