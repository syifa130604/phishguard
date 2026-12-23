const API = "http://127.0.0.1:5000";
const post = (path, body) => fetch(API + path, {method: "POST",
  headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)}).then(r => {
  if (!r.ok) throw new Error(r.status); return r.json(); });

async function guard({tabId, url, frameId}) {
  if (frameId !== 0 || !/^https?:/.test(url)) return;
  const u = new URL(url);
  if (["127.0.0.1", "localhost", "mail.google.com"].includes(u.hostname)) return;
  // Gmail membungkus link lewat google.com/url?q=
  const target = (u.hostname === "www.google.com" && u.pathname === "/url" && u.searchParams.get("q")) || url;
  const {blocklist = [], history = []} = await chrome.storage.local.get(["blocklist", "history"]);
  let reason = blocklist.includes(target) ? "Ditandai berbahaya oleh analisis email (Gemini)" : "";
  if (!reason) {
    try {
      const r = await post("/check-url", {url: target});
      if (r.score >= 0.9) reason = `Naive Bayes: ${(r.score * 100).toFixed(1)}% phishing`;
    } catch (e) { console.warn("Server PhishGuard tidak aktif", e); }
  }
  if (!reason) return;
  await chrome.storage.local.set({history: [{url: target, reason}, ...history].slice(0, 10)});
  chrome.tabs.update(tabId, {url: chrome.runtime.getURL("blocked.html") +
    "?" + new URLSearchParams({url: target, reason})});
}
chrome.webNavigation.onBeforeNavigate.addListener(guard);
chrome.webNavigation.onCommitted.addListener(guard); // menangkap hasil redirect

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  post("/check-email", msg.email).then(async r => {
    const {blocklist = []} = await chrome.storage.local.get("blocklist");
    if (r.verdict === "phishing")
      await chrome.storage.local.set({blocklist: [...new Set([...blocklist,
        ...msg.email.links.filter(l => (r.link_berbahaya || []).includes(l))])]});
    reply(r);
  }).catch(() => reply({verdict: "error", alasan: ["Server lokal tidak aktif"]}));
  return true;
});
