(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function extLink(href, className, text) {
    const a = el("a", className, text);
    a.href = href;
    if (/^https?:/.test(href)) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  // Hero
  document.getElementById("introMeta").textContent = data.profile.metaLine;
  document.getElementById("introLead").textContent = data.profile.lead;

  const introLinks = document.getElementById("introLinks");
  [
    { label: "GitHub ↗", href: data.profile.github },
    { label: "LinkedIn ↗", href: data.profile.linkedin },
    { label: data.profile.email, href: `mailto:${data.profile.email}` },
  ].forEach((item) => {
    introLinks.appendChild(extLink(item.href, "inline-link", item.label));
  });

  // Snapshot card
  const snapshotList = document.getElementById("snapshotList");
  data.snapshot.forEach((s) => {
    const row = el("div", "snapshot-row");
    row.appendChild(el("dt", "", s.label));
    row.appendChild(el("dd", "", s.value));
    snapshotList.appendChild(row);
  });

  // Experience
  const expList = document.getElementById("experienceList");
  data.experience.forEach((exp) => {
    const card = el("article", "exp-card");

    const side = el("div", "exp-side");
    side.appendChild(el("span", "exp-duration", exp.duration));
    side.appendChild(el("p", "exp-org", exp.org));
    side.appendChild(el("p", "exp-domain", exp.domain));
    card.appendChild(side);

    const main = el("div", "exp-main");
    main.appendChild(el("h3", "exp-role", exp.role));

    const ul = el("ul", "bullets");
    exp.bullets.forEach((b) => {
      const li = el("li");
      if (b.label) li.appendChild(el("strong", "", `${b.label}: `));
      li.appendChild(document.createTextNode(b.text));
      ul.appendChild(li);
    });
    main.appendChild(ul);

    const tagRow = el("div", "tag-row");
    exp.tags.forEach((t) => tagRow.appendChild(el("span", "tag", t)));
    main.appendChild(tagRow);

    card.appendChild(main);
    expList.appendChild(card);
  });

  // Featured Projects (alternating media cards using real repo SVG banners)
  const featuredList = document.getElementById("featuredList");
  data.featuredProjects.forEach((proj, idx) => {
    const card = el("article", idx % 2 === 1 ? "featured-card flip" : "featured-card");

    const media = el("div", "featured-media");
    const img = document.createElement("img");
    img.src = proj.bannerUrl;
    img.alt = `${proj.name} banner`;
    img.loading = "lazy";
    img.addEventListener("error", () => media.classList.add("broken"));
    media.appendChild(img);
    media.appendChild(el("div", "media-fallback", proj.name.split("—")[0].trim()));

    const body = el("div", "featured-body");
    body.appendChild(el("p", "featured-meta", proj.meta));
    body.appendChild(el("h3", "featured-title", proj.name));
    if (proj.guide) body.appendChild(el("p", "featured-guide", proj.guide));
    body.appendChild(el("p", "featured-summary", proj.summary));

    const ul = el("ul", "bullets");
    proj.highlights.forEach((h) => {
      const li = el("li");
      if (h.label) li.appendChild(el("strong", "", `${h.label}: `));
      li.appendChild(document.createTextNode(h.text));
      ul.appendChild(li);
    });
    body.appendChild(ul);

    const tagRow = el("div", "tag-row");
    proj.tags.slice(0, 6).forEach((t) => tagRow.appendChild(el("span", "tag", t)));
    body.appendChild(tagRow);

    const actions = el("div", "featured-actions");
    actions.appendChild(extLink(proj.repoUrl, "action-link", "GitHub ↗"));
    if (proj.liveUrl) {
      actions.appendChild(extLink(proj.liveUrl, "action-link", "Live demo ↗"));
    }
    if (proj.secondaryUrl) {
      actions.appendChild(extLink(proj.secondaryUrl, "action-link", `${proj.secondaryLabel} ↗`));
    }
    const moreBtn = el("button", "action-btn", "Read notes →");
    moreBtn.type = "button";
    moreBtn.addEventListener("click", () => openModal(proj));
    actions.appendChild(moreBtn);
    body.appendChild(actions);

    card.appendChild(media);
    card.appendChild(body);
    featuredList.appendChild(card);
  });

  // Archive grid + filter
  const archiveList = document.getElementById("archiveList");

  function renderArchive(filter = "all") {
    archiveList.innerHTML = "";
    const items =
      filter === "all"
        ? data.moreProjects
        : data.moreProjects.filter((p) => p.category === filter);

    items.forEach((proj) => {
      const card = el("article", "archive-card");
      card.appendChild(el("h4", "archive-card-name", proj.name));
      card.appendChild(el("p", "archive-card-desc", proj.summary));
      card.appendChild(el("div", "archive-card-stack", proj.stack));

      const foot = el("div", "archive-card-foot");
      const links = el("div", "archive-links");
      links.appendChild(extLink(proj.repoUrl, "action-link", "Repo ↗"));
      if (proj.liveUrl) {
        links.appendChild(extLink(proj.liveUrl, "action-link", "Live ↗"));
      }
      foot.appendChild(links);

      const noteBtn = el("button", "action-btn", "Notes");
      noteBtn.type = "button";
      noteBtn.addEventListener("click", () => openModal(proj));
      foot.appendChild(noteBtn);

      card.appendChild(foot);
      archiveList.appendChild(card);
    });
  }

  renderArchive("all");

  document.getElementById("filterBar").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderArchive(btn.dataset.filter);
  });

  // Upcoming strip
  const upcomingNote = document.getElementById("upcomingNote");
  const upText = el("div");
  upText.appendChild(el("strong", "", `${data.upcomingNote.lead} `));
  upText.appendChild(document.createTextNode(data.upcomingNote.text));
  upcomingNote.appendChild(upText);
  upcomingNote.appendChild(el("span", "upcoming-pill", data.upcomingNote.label));

  // Skills
  const skillsList = document.getElementById("skillsList");
  data.skills.forEach((group) => {
    const card = el("div", "skill-card");
    card.appendChild(el("h3", "", group.group));
    const tags = el("div", "skill-tags");
    group.items.forEach((item) => tags.appendChild(el("span", "skill-tag", item)));
    card.appendChild(tags);
    skillsList.appendChild(card);
  });

  // Education timeline
  const eduList = document.getElementById("educationList");
  data.education.forEach((ed) => {
    const item = el("div", "edu-item");
    item.appendChild(el("span", "edu-period", ed.period));
    item.appendChild(el("h4", "edu-school", ed.institution));
    item.appendChild(el("p", "edu-degree", ed.degree));
    item.appendChild(el("span", "edu-score", ed.score));
    eduList.appendChild(item);
  });

  // Activities, Certs, Languages, Orgs
  const activitiesList = document.getElementById("activitiesList");
  data.activities.forEach((a) => {
    const li = el("li");
    li.appendChild(el("strong", "", a.title));
    li.appendChild(el("span", "list-meta", a.detail));
    activitiesList.appendChild(li);
  });

  const certsList = document.getElementById("certsList");
  data.certifications.forEach((c) => {
    const li = el("li");
    li.appendChild(el("strong", "", c.title));
    li.appendChild(el("span", "list-meta", c.detail));
    certsList.appendChild(li);
  });

  const languagesList = document.getElementById("languagesList");
  data.languages.forEach((l) => languagesList.appendChild(el("li", "", l)));

  const orgList = document.getElementById("orgList");
  data.organizations.forEach((org) => {
    const li = el("li");
    li.appendChild(extLink(org.url, "inline-link", `${org.name} ↗`));
    orgList.appendChild(li);
  });

  document.getElementById("attributesLine").textContent = data.attributes;

  // Contact
  const contactGrid = document.getElementById("contactGrid");
  [
    { label: "Email", text: data.profile.email, href: `mailto:${data.profile.email}` },
    { label: "Phone", text: data.profile.phone, href: `tel:${data.profile.phone.replace(/\s+/g, "")}` },
    { label: "LinkedIn", text: "linkedin.com/in/parvathy-unnikrishnan-020a75279", href: data.profile.linkedin },
    { label: "GitHub", text: "github.com/Parvathy333", href: data.profile.github },
  ].forEach((c) => {
    const row = el("div");
    row.appendChild(el("span", "contact-row-label", c.label));
    row.appendChild(extLink(c.href, "contact-row-value", c.text));
    contactGrid.appendChild(row);
  });

  document.getElementById("mailtoBtn").href = `mailto:${data.profile.email}`;
  document.getElementById("footerLeft").textContent = `${data.profile.name} — ${data.profile.location}`;

  // Modal
  const modal = document.getElementById("projectModal");
  const modalKicker = document.getElementById("modalKicker");
  const modalTitle = document.getElementById("modalTitle");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");

  function openModal(proj) {
    modalKicker.textContent = proj.meta || proj.stack;
    modalTitle.textContent = proj.name;
    modalContent.innerHTML = "";
    modalContent.appendChild(el("p", "", proj.summary));
    if (proj.details) modalContent.appendChild(el("p", "", proj.details));

    const links = el("div", "modal-links");
    links.appendChild(extLink(proj.repoUrl, "btn btn-primary", "View on GitHub ↗"));
    if (proj.liveUrl) {
      links.appendChild(extLink(proj.liveUrl, "btn btn-outline", "Open live demo ↗"));
    }
    if (proj.secondaryUrl) {
      links.appendChild(extLink(proj.secondaryUrl, "btn btn-outline", `${proj.secondaryLabel} ↗`));
    }
    modalContent.appendChild(links);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // Theme Toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");

  function applyTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
      themeBtn.textContent = "Light";
    } else {
      root.removeAttribute("data-theme");
      themeBtn.textContent = "Dark";
    }
  }

  applyTheme(localStorage.getItem("portfolio-theme-v3") || "light");

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("portfolio-theme-v3", next);
  });

  // Mobile Menu
  const menuBtn = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  menuBtn.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  siteNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Copy Email
  const toast = document.getElementById("toast");
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
  }

  document.getElementById("copyEmailBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(data.profile.email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(data.profile.email);
    }
  });
})();
