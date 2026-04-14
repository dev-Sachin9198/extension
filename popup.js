const input = document.getElementById("site");
const addBtn = document.getElementById("add");
const list = document.getElementById("list");

// Load saved sites
function loadSites() {
  chrome.storage.local.get(["blocked"], (data) => {
    list.innerHTML = "";
    const sites = data.blocked || [];

    sites.forEach((site, index) => {
      const li = document.createElement("li");
      li.textContent = site;

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "X";
      removeBtn.onclick = () => removeSite(index);

      li.appendChild(removeBtn);
      list.appendChild(li);
    });
  });
}

// Add site
addBtn.onclick = () => {
  const site = input.value.trim();
  if (!site) return;

  chrome.storage.local.get(["blocked"], (data) => {
    const sites = data.blocked || [];
    sites.push(site);

    chrome.storage.local.set({ blocked: sites }, () => {
      input.value = "";
      loadSites();
    });
  });
};

// Remove site
function removeSite(index) {
  chrome.storage.local.get(["blocked"], (data) => {
    const sites = data.blocked || [];
    sites.splice(index, 1);

    chrome.storage.local.set({ blocked: sites }, loadSites);
  });
}

loadSites();