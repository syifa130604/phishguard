let last = "";
const box = document.createElement("div");
box.style.cssText = "position:fixed;right:16px;bottom:16px;z-index:9999;width:300px;max-height:50vh;overflow:auto;padding:12px;border-radius:6px;font:13px/1.5 sans-serif;color:#fff;white-space:pre-wrap;display:none";
box.onclick = () => box.style.display = "none";
document.body.appendChild(box);
function show(text, color) { box.textContent = text; box.style.background = color; box.style.display = "block"; }

setInterval(() => {
  const body = [...document.querySelectorAll("div.a3s")].pop();
  if (!body || !body.offsetParent) return;
  const msg = body.closest(".adn") || document;
  const sender = msg.querySelector(".gD");
  const email = {
    sender: sender ? `${sender.getAttribute("name")} <${sender.getAttribute("email")}>` : "",
    subject: document.querySelector("h2.hP")?.textContent || "",
    body: body.innerText,
    links: [...new Set([...body.querySelectorAll("a[href^='http']")].map(a => a.href))]
  };
  const key = email.sender + email.subject + email.body.slice(0, 200);
  if (key === last) return;
  last = key;
  show("PhishGuard sedang menganalisis email…", "#444");
  chrome.runtime.sendMessage({email}, r => {
    if (key !== last) return;
    const color = {aman: "#1b6e3c", mencurigakan: "#8a5a00", phishing: "#a11d1d"}[r.verdict] || "#444";
    show(`Hasil: ${r.verdict}\n${(r.alasan || []).map(a => "• " + a).join("\n")}\n\n(klik untuk menutup)`, color);
  });
}, 1500);
