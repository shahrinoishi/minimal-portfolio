(() => {
  // Set year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Theme
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const preferLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  if (saved === "light" || (!saved && preferLight)) root.setAttribute("data-theme", "light");

  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";
    const next = isLight ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Copy email
  document.getElementById("copy-email")?.addEventListener("click", async (e) => {
    const email = e.currentTarget.getAttribute("data-email");
    const hint = document.getElementById("copy-hint");
    try {
      await navigator.clipboard.writeText(email);
      if (hint) { hint.textContent = "Copied!"; setTimeout(() => hint.textContent = "Copy", 2000); }
    } catch { window.location.href = `mailto:${email}`; }
  });
})();
