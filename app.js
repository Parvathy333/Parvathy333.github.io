const data = window.PORTFOLIO_DATA;
const $ = (id) => document.getElementById(id);
function node(tag, text, className) {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (className) el.className = className;
  return el;
}
function link(url, label) {
  const a = node("a", label, "external");
  a.href = url;
  return a;
}
$("lead").textContent = data.profile.lead;
document.querySelector("footer span").textContent = [
  data.profile.name,
  data.profile.location,
].join(" · ");
for (const a of document.querySelectorAll("[data-link]")) {
  const key = a.dataset.link;
  if (key === "email") {
    a.href = "mailto:" + data.profile.email;
    a.textContent = data.profile.email;
  } else a.href = data.profile[key];
}

const dialog = document.querySelector("dialog");
function projectLinks(p) {
  const links = node("div", "", "links");
  links.append(link(p.repoUrl, "GitHub"));
  if (p.secondaryUrl) links.append(link(p.secondaryUrl, p.secondaryLabel));
  if (p.liveUrl) links.append(link(p.liveUrl, "Live demo"));
  return links;
}
function openNotes(p) {
  const title = node("h2", p.name);
  title.id = "project-title";
  const body = $("notes");
  body.replaceChildren(title);
  if (p.meta) body.append(node("p", p.meta, "mono"));
  if (p.guide) body.append(node("p", p.guide));
  body.append(node("p", p.details));
  for (const item of p.highlights || [])
    body.append(node("h3", item.label), node("p", item.text));
  body.append(
    node("p", p.stack || p.tags.join(" · "), "stack"),
    projectLinks(p),
  );
  dialog.showModal();
  dialog.scrollTop = 0;
}
dialog.onclick = (e) => {
  const r = dialog.getBoundingClientRect();
  if (
    e.target === dialog &&
    (e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom)
  )
    dialog.close();
};
function project(p, featured) {
  const item = node("article");
  item.id = p.id;
  const name = p.name.split(" — ")[0];
  const button = node("button", name, "title");
  button.setAttribute("aria-label", "Read about " + name);
  button.onclick = () => openNotes(p);
  const title = node(featured ? "h3" : "h4");
  title.append(button);
  if (featured) {
    const image = node("img");
    image.alt = "";
    image.src = "assets/" + p.id + ".svg";
    image.width = 560;
    image.height = 268;
    item.append(image);
  }
  item.append(
    title,
    node("p", p.summary),
    node("p", p.stack || p.tags.slice(0, 4).join(" · "), "stack"),
  );
  const links = projectLinks(p);
  const notes = node("button", "Details", "details");
  notes.setAttribute("aria-label", name + " details");
  notes.onclick = button.onclick;
  links.prepend(notes);
  item.append(links);
  return item;
}
for (const p of data.featuredProjects) $("featured").append(project(p, true));
function filterBy(selected) {
  for (const b of $("filters").children)
    b.setAttribute("aria-pressed", b === selected);
  $("archive").replaceChildren(
    ...data.moreProjects
      .filter(
        (p) =>
          selected.dataset.filter === "all" ||
          p.category === selected.dataset.filter,
      )
      .map((p) => project(p, false)),
  );
}
for (const b of $("filters").children) b.onclick = () => filterBy(b);
filterBy($("filters").firstElementChild);

for (const job of data.experience) {
  $("jobs").append(
    node("h3", job.role),
    node("p", job.org + " · " + job.duration, "org"),
    ...job.bullets.map((s) => node("p", s)),
    node("p", job.tags.join(" · "), "stack"),
  );
}
for (const s of data.skills) {
  const row = node("div");
  row.append(node("h3", s.group), node("p", s.items.join(", ")));
  $("tools").append(row);
}
for (const e of data.education) {
  const row = node("article");
  row.append(
    node("p", e.period, "mono"),
    node("h3", e.institution),
    node("p", e.degree + " · " + e.score),
  );
  $("study").append(row);
}
const extra = node("details");
extra.append(node("summary", "Activities, certifications & languages"));
for (const [heading, list] of [
  ["Activities", data.activities],
  ["Forage simulations", data.certifications],
]) {
  extra.append(node("h3", heading));
  for (const e of list) extra.append(node("p", e.title + ". " + e.detail));
}
extra.append(
  node("h3", "Languages"),
  node("p", data.languages.join(" · ")),
  node("h3", "Collaboration"),
  node("p", data.attributes),
  node("h3", "GitHub organizations"),
);
const orgs = node("div", "", "links");
for (const o of data.organizations) orgs.append(link(o.url, o.name));
extra.append(
  orgs,
  node("h3", data.upcomingNote.label),
  node("p", data.upcomingNote.text),
);
$("study").append(extra);

const root = document.documentElement;
const isDark = () => root.dataset.theme === "dark";
$("theme").setAttribute("aria-pressed", isDark());
$("theme").onclick = () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  $("theme").setAttribute("aria-pressed", isDark());
  try {
    localStorage.setItem("portfolio-theme-v3", root.dataset.theme);
  } catch {}
};
function menu(open) {
  $("nav").classList.toggle("open", open);
  $("menu").setAttribute("aria-expanded", open);
  if (open) $("nav").querySelector("a").focus();
  $("menu").textContent = open ? "Close" : "Menu";
}
$("menu").onclick = () => menu(!$("nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("open")) {
    menu(false);
    $("menu").focus();
  }
});
let timer;
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(data.profile.email);
    $("copy").textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.querySelector("[data-link=email]"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("copy").textContent = "Select and copy";
  }
  clearTimeout(timer);
  timer = setTimeout(() => {
    $("copy").textContent = "Copy email";
  }, 2400);
};
