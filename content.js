chrome.storage.local.get(["blocked"], (data) => {
  const sites = data.blocked || [];
  const currentUrl = window.location.href;

  sites.forEach((site) => {
    if (currentUrl.includes(site)) {
      document.body.innerHTML = `
        <div style="display:flex;justify-content:center;align-items:center;height:100vh;font-family:sans-serif;">
          <h1>🚫 Website Blocked</h1>
        </div>
      `;
    }
  });
});