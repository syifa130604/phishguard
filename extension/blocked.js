const q = new URLSearchParams(location.search);
url.textContent = q.get("url"); reason.textContent = q.get("reason");
const go = () => location.replace("https://www.google.com");
home.onclick = go;
let n = 10;
setInterval(() => { count.textContent = `Dialihkan dalam ${--n} detik`; if (n <= 0) go(); }, 1000);
