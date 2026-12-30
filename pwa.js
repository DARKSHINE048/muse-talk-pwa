(() => {
  let deferredPrompt = null;
  const button = () => document.getElementById("install-app");
  const hint = () => document.getElementById("install-hint");
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
  }
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    const el = button();
    if (el && !standalone) el.hidden = false;
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    const el = button(); if (el) el.hidden = true;
    const text = hint(); if (text) text.textContent = "Kantor Muse sudah terinstal di HP ini.";
  });
  document.addEventListener("DOMContentLoaded", () => {
    const el = button();
    if (!el) return;
    if (standalone) { el.hidden = true; return; }
    el.addEventListener("click", async () => {
      if (!deferredPrompt) {
        const text = hint();
        if (text) text.textContent = "Buka menu browser, lalu pilih “Instal aplikasi” atau “Tambahkan ke layar utama”.";
        return;
      }
      deferredPrompt.prompt();
      await deferredPrompt.userChoice.catch(() => null);
      deferredPrompt = null;
      el.hidden = true;
    });
  });
})();
