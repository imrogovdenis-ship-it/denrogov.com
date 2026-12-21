const $ = (s) => document.querySelector(s);
const toggle = (open) => {
  $("#menu").setAttribute("aria-expanded", String(open));
  $("#drawer").hidden = !open;
};
$("#menu").onclick = () => toggle($("#drawer").hidden);
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) toggle(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#drawer").hidden) {
    toggle(false);
    $("#menu").focus();
  }
});
const choices = [...document.querySelectorAll("[data-choice]")];
function choose(n) {
  choices.forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
  document
    .querySelectorAll(".demo article")
    .forEach((a, i) => (a.hidden = i !== n));
}
choose(0);
choices.forEach((b, i) => (b.onclick = () => choose(i)));
function track(event, source) {
  window.umami?.track?.(event, { source });
  if (window.mainMetrikaId)
    window.ym?.(window.mainMetrikaId, "reachGoal", event, { source });
}
document
  .querySelectorAll("[data-ai]")
  .forEach((a) =>
    a.addEventListener("click", () => track("ai_class_click", a.dataset.ai)),
  );
const seen = new IntersectionObserver(
  ([entry], obs) => {
    if (entry.isIntersecting) {
      track("ai_class_view", "projects");
      obs.disconnect();
    }
  },
  { threshold: 0.3 },
);
seen.observe($(".lab"));
$('a[href="#wechat"]').onclick = (e) => {
  e.preventDefault();
  $("#wechat").showModal();
};
$("#wechat").onclick = (e) => {
  if (e.target === $("#wechat")) e.target.close();
};
