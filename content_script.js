/* -------------------- LOGGING -------------------- */

const LOG_PREFIX = "[NF-5.1][CS]";

function log(level, ...args) {
  const time = new Date().toLocaleTimeString();
  console.log(`${LOG_PREFIX} ${time} ${level}`, ...args);
}

// Netflix sizes subtitles wrongly until the player page has been loaded a second time, so the first time you open a
// title the page reloads once. Moving between /watch pages (autoplay to the next episode) or a change to the query
// string doesn't reload again.
(() => {
  log("INFO", "Content script loaded at", location.href);
  const RELOAD_KEY = "nf_subtitle_fix_reloaded";
  const isWatch = (path) => /\/watch(\/|$)/.test(path);
  let lastPath = location.pathname;
  let pendingReload = null;

  function scheduleReload(reason) {
    log("NAV", `Entered /watch (${reason})`);
    clearTimeout(pendingReload);
    pendingReload = setTimeout(() => {
      pendingReload = null;
      if (!isWatch(location.pathname)) return;
      log("RELOAD", "Triggering one-time reload for subtitle sizing fix");
      // Set just before reloading, so the flag always belongs to this reload.
      sessionStorage.setItem(RELOAD_KEY, "1");
      location.reload();
    }, 300);
  }

  const observer = new MutationObserver(() => {
    const path = location.pathname;
    if (path === lastPath) return;
    const from = lastPath;
    lastPath = path;
    log("NAV", "Path changed from", from, "to", path);
    if (isWatch(path) && !isWatch(from)) {
      scheduleReload("SPA navigation");
    } else if (!isWatch(path) && pendingReload) {
      log("SKIP", "Left /watch before the reload, cancelling it");
      clearTimeout(pendingReload);
      pendingReload = null;
    }
  });
  observer.observe(document, { childList: true, subtree: true });

  // Direct load or refresh on a watch page
  if (isWatch(location.pathname)) {
    if (sessionStorage.getItem(RELOAD_KEY) === "1") {
      log("SKIP", "Reload already performed, skipping");
      sessionStorage.removeItem(RELOAD_KEY);
    } else {
      scheduleReload("direct load");
    }
  }
})();
