(() => {
  const config = window.ANALYTICS_CONFIG;
  if (!config || !config.websiteId || !Array.isArray(config.allowedHosts)) return;
  if (location.protocol !== "https:" || !config.allowedHosts.includes(location.hostname)) return;
  let scriptUrl;
  try { scriptUrl = new URL(config.scriptUrl); } catch (_) { return; }
  if (scriptUrl.protocol !== "https:") return;
  const tracker = document.createElement("script");
  tracker.defer = true;
  tracker.src = scriptUrl.href;
  tracker.dataset.websiteId = config.websiteId;
  tracker.dataset.excludeHash = "true";
  document.head.append(tracker);
})();
