chrome.storage.local.get("history").then(({history = []}) => {
  for (const h of history.length ? history : [{url: "Belum ada", reason: ""}]) {
    const li = document.createElement("li");
    li.textContent = `${h.url} ${h.reason}`;
    list.appendChild(li);
  }
});
