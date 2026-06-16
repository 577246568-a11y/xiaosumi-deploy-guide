const navItems = [
  ["书城", "⌂"],
  ["书架", "▤"],
  ["福利", "▣"],
  ["分类", "◇"],
  ["我的", "☻"],
];

document.querySelectorAll(".bottom-nav").forEach((nav) => {
  const active = nav.dataset.active || "书城";
  nav.innerHTML = navItems
    .map(([label, icon]) => `<button class="${label === active ? "active" : ""}" type="button"><i>${icon}</i><span>${label}</span></button>`)
    .join("");

  nav.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    nav.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll("[data-tabs]").forEach((tabs) => {
  tabs.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    tabs.querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

document.querySelectorAll(".check-row button").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".check-row").querySelectorAll("button").forEach((item) => item.classList.remove("hot"));
    button.classList.add("hot");
  });
});

document.querySelectorAll(".plans button").forEach((button) => {
  button.addEventListener("click", () => {
    button.closest(".plans").querySelectorAll("button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});
