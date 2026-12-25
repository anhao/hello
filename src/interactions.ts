const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>(".theme")!;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
theme.setAttribute("aria-pressed", String(root.classList.contains("night")));
theme.onclick = () => {
  const night = root.classList.toggle("night");
  theme.setAttribute("aria-pressed", String(night));
  try {
    localStorage.setItem("theme", night ? "night" : "day");
  } catch {}
};

const cat = document.querySelector<HTMLButtonElement>(".cat");
let timer: number;
cat?.addEventListener("click", () => {
  const label = cat.querySelector(".meow")!;
  label.textContent = root.lang === "en" ? "Meow!" : "喵～";
  cat.classList.add("purr");
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    cat.classList.remove("purr");
    label.textContent = "";
  }, 1500);
});
document.querySelectorAll<HTMLElement>(".cover").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduced.matches) return;
    const box = el.getBoundingClientRect();
    el.style.setProperty("--x", e.clientX - box.left + "px");
    el.style.setProperty("--y", e.clientY - box.top + "px");
  });
});
if (!reduced.matches && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries)
      if (entry.isIntersecting) {
        entry.target.classList.remove("waiting");
        observer.unobserve(entry.target);
      }
  });
  document.querySelectorAll(".reveal").forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) {
      el.classList.add("waiting");
      observer.observe(el);
    }
  });
}
