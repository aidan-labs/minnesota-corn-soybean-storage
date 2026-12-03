// Renders the storefront from team.json and catalog.json
(async function () {
  const $ = (id) => document.getElementById(id);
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
  const initials = (n) =>
    String(n || "?")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();

  async function load(file) {
    const r = await fetch(file + "?v=" + Date.now());
    if (!r.ok) throw new Error(`Could not load ${file} (${r.status})`);
    try {
      return await r.json();
    } catch {
      throw new Error(
        `${file} is not valid JSON. Check for a missing comma or quote.`,
      );
    }
  }

  // "Contact us" opens a new Issue on this repo. Set first so it works even if
  // loading fails. Falls back to the registered repo when the page isn't served
  // from github.io (e.g. a local preview), so the button never disappears.
  const host = location.hostname.match(/^([^.]+)\.github\.io$/);
  const repo = location.pathname.split("/").filter(Boolean)[0];
  const repoURL =
    host && repo
      ? `https://github.com/${host[1]}/${repo}`
      : "https://github.com/aidan-labs/minnesota-corn-soybean-storage";
  [$("contact"), $("contact-hero")].forEach((a) => {
    if (a) a.href = repoURL + "/issues/new/choose";
  });

  try {
    const [team, catalog] = await Promise.all([
      load("team.json"),
      load("catalog.json"),
    ]);
    document.title = team.name || "Storefront";
    $("name").textContent = team.name || "Unnamed team";
    $("tagline").textContent = team.tagline || "";
    $("eyebrow").textContent = [
      "OPMT 375 Supply Lab",
      team.link && `${team.link} link`,
      team.chain && `Chain ${team.chain}`,
    ]
      .filter(Boolean)
      .join(" · ");
    $("about-text").textContent = team.about || "";
    $("how").textContent = team.how_to_order || "";

    const items = (catalog && catalog.items) || [];
    $("catalog").innerHTML = items.length
      ? items
          .map((it) => {
            const extra = Object.entries(it).filter(
              ([k]) => !["name", "description"].includes(k),
            );
            return `<article class="card"><h3>${esc(it.name)}</h3><p>${esc(it.description)}</p>${
              extra.length
                ? `<dl>${extra.map(([k, v]) => `<dt>${esc(String(k).replace(/_/g, " "))}</dt><dd>${esc(typeof v === "object" ? JSON.stringify(v) : v)}</dd>`).join("")}</dl>`
                : ""
            }</article>`;
          })
          .join("")
      : '<p class="muted">Nothing listed yet.</p>';

    // One card per team member's capability (same renderer as the Capabilities page)
    $("capabilities").innerHTML =
      window.MCSS.capabilityCards(team) ||
      '<p class="muted">Capability pages coming soon.</p>';

    $("members").innerHTML = (team.members || [])
      .map(
        (m) =>
          `<li><span class="avatar" aria-hidden="true">${esc(initials(m.name))}</span><div class="member-main"><b>${esc(m.name)}</b>${
            m.role ? `<span>${esc(m.role)}</span>` : ""
          }</div>${
            m.github
              ? `<a class="member-gh" href="https://github.com/${encodeURIComponent(m.github)}">@${esc(m.github)}</a>`
              : ""
          }</li>`,
      )
      .join("");
  } catch (e) {
    $("name").textContent = "Storefront not ready";
    $("err").textContent = e.message;
  }

  // Build the sticky table of contents once content exists
  if (window.MCSS) window.MCSS.initToc();
})();
