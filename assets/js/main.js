const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
let light = matchMedia("(prefers-color-scheme: light)").matches;
try {
  const stored = localStorage.getItem("theme");
  if (stored) light = stored === "light";
} catch {
  // Browsers can disable storage. The toggle still works for this page.
}

function applyTheme() {
  root.classList.toggle("light", light);
  themeToggle.setAttribute("aria-pressed", String(!light));
}

applyTheme();
themeToggle.hidden = false;
themeToggle.addEventListener("click", () => {
  light = !light;
  applyTheme();
  try {
    localStorage.setItem("theme", light ? "light" : "dark");
  } catch {
    // Keep the current theme in memory.
  }
});

const filters = document.querySelector(".filters");
if (filters) {
  const buttons = filters.querySelectorAll("[data-filter]");
  const projects = document.querySelectorAll("article[data-tags]");
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener("click", () => {
      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }
      const filter = button.dataset.filter;
      for (const card of projects) {
        card.hidden = filter !== "all" && !card.dataset.tags.split(" ").includes(filter);
        if (card.hidden) card.querySelector("video")?.pause();
      }
    });
  }
}
