// Shared UI behavior for every page: builds the sticky "On this page" ToC
// (desktop sidebar + mobile dropdown) from any element with [data-toc],
// and highlights the section currently in view.
// Usage: call MCSS.initToc() once the page content has been rendered.
(function () {
  const esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  let bound = false;

  function initToc() {
    const targets = [...document.querySelectorAll("[data-toc]")];
    const side = document.getElementById("toc");
    const mobile = document.getElementById("toc-m-list");
    const current = document.getElementById("toc-current");
    const details = document.querySelector(".toc-m");
    if (!targets.length || !side) return;

    const html = targets
      .map((el, i) => {
        if (!el.id) el.id = "section-" + i;
        const sub = el.dataset.tocLevel === "2" ? ' class="sub"' : "";
        return `<li${sub}><a href="#${esc(el.id)}" data-id="${esc(el.id)}">${esc(el.dataset.toc)}</a></li>`;
      })
      .join("");
    side.innerHTML = html;
    if (mobile) mobile.innerHTML = html;

    const links = () => document.querySelectorAll("[data-id]");

    function setActive(el) {
      links().forEach((a) => {
        const on = a.dataset.id === el.id;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      if (current) current.textContent = el.dataset.toc;
    }

    let ticking = false;
    function update() {
      ticking = false;
      const offset = window.innerWidth <= 900 ? 120 : 100;
      let active = targets[0];
      for (const el of targets) {
        if (el.getBoundingClientRect().top <= offset) active = el;
        else break;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) active = targets[targets.length - 1];
      setActive(active);
    }

    if (!bound) {
      bound = true;
      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    }

    if (details) {
      details.addEventListener("click", (e) => {
        if (e.target.closest("a")) details.open = false;
      });
      document.addEventListener("click", (e) => {
        if (details.open && !details.contains(e.target)) details.open = false;
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") details.open = false;
      });
    }

    // Honor a #hash in the URL now that async content exists
    if (location.hash) {
      const t = document.getElementById(
        decodeURIComponent(location.hash.slice(1)),
      );
      if (t) t.scrollIntoView();
    }
    update();
  }

  // Renders one card per member capability (and a "coming soon" card for members
  // without one). `prefix` is prepended to relative URLs, e.g. "../" from a subfolder.
  // opts.toc adds ids + data-toc so each card appears in the sticky ToC.
  function capabilityCards(team, prefix = "", opts = {}) {
    const fix = (u) =>
      !prefix || /^(https?:)?\/\/|^\//.test(u) ? u : prefix + u;
    let n = 0;
    const tocAttrs = (title) =>
      opts.toc ? ` id="cap-${n}" data-toc="${esc(title)}"` : "";
    return (team.members || [])
      .flatMap((m) => {
        const badge = m.pillar || m.role || "";
        const badgeHTML = badge
          ? `<span class="badge">${esc(badge)}</span>`
          : "";
        const links = []
          .concat(m.capability || [])
          .map((c) =>
            typeof c === "string"
              ? { url: c, title: `${m.name}'s capability page` }
              : {
                  url: c && c.url,
                  title: (c && c.title) || `${m.name}'s capability page`,
                },
          )
          .filter((c) => c.url);
        if (!links.length) {
          n++;
          return [
            `<article class="card"${tocAttrs(m.name)}>${badgeHTML}<h3>${esc(m.name)}</h3><p>Capability page coming soon.</p></article>`,
          ];
        }
        return links.map((c) => {
          n++;
          return `<article class="card card-link"${tocAttrs(c.title)}>${badgeHTML}<h3><a class="stretch" href="${esc(fix(c.url))}">${esc(c.title)}</a></h3><p>By ${esc(m.name)}</p><span class="arrow" aria-hidden="true">↗</span></article>`;
        });
      })
      .join("");
  }

  window.MCSS = { initToc, capabilityCards };
})();
