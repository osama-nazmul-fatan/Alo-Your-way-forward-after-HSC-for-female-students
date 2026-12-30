// ===== Landing page: program explorer =====
(function () {
  const programs = window.ALO_PROGRAMS;
  const cats = window.ALO_CATEGORIES;
  const state = { cat: "all", field: "", q: "", free: false, phone: false, earn: false };
  let savedIds = new Set();
  let currentUser = null;

  const listEl = document.getElementById("program-list");
  const tabsEl = document.getElementById("tabs");
  const subEl = document.getElementById("explore-sub");

  // ---- Tabs ----
  const tabDefs = [["all", "All"], ...Object.entries(cats)];
  tabsEl.innerHTML = tabDefs.map(([key, label]) =>
    `<button class="tab" role="tab" data-cat="${key}" aria-selected="${key === "all"}">${label}</button>`).join("");
  tabsEl.addEventListener("click", e => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    tabsEl.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t === btn));
    render();
  });

  // ---- Filters ----
  const fieldSel = document.getElementById("flt-field");
  if (fieldSel) {
    [...new Set(programs.map(p => p.field).filter(f => f && f !== "General"))].sort()
      .forEach(f => fieldSel.insertAdjacentHTML("beforeend", `<option>${escapeHtml(f)}</option>`));
    fieldSel.addEventListener("change", e => { state.field = e.target.value; render(); });
  }
  document.getElementById("search").addEventListener("input", e => { state.q = e.target.value.trim().toLowerCase(); render(); });
  document.getElementById("flt-free").addEventListener("change", e => { state.free = e.target.checked; render(); });
  document.getElementById("flt-phone").addEventListener("change", e => { state.phone = e.target.checked; render(); });
  document.getElementById("flt-earn").addEventListener("change", e => { state.earn = e.target.checked; render(); });

  function visible(p) {
    if (state.cat !== "all" && p.cat !== state.cat) return false;
    if (state.field && p.field !== state.field) return false;
    if (state.free && !(p.cost === "free" || p.cost === "stipend")) return false;
    if (state.phone && !(p.device === "phone" || p.device === "none" || p.device === "provided")) return false;
    if (state.earn && !p.earnSoon) return false;
    if (state.q) {
      const hay = (p.title + " " + p.provider + " " + p.summary + " " + (p.field || "")).toLowerCase();
      if (!hay.includes(state.q)) return false;
    }
    return true;
  }

  function tagsFor(p) {
    const t = [`<span class="tag">${escapeHtml(cats[p.cat])}</span>`];
    if (p.field && p.field !== "General") t.push(`<span class="tag">${escapeHtml(p.field)}</span>`);
    if (p.cost === "free" || p.cost === "stipend") t.push(`<span class="tag tag-green">${escapeHtml(p.costText)}</span>`);
    else t.push(`<span class="tag">${escapeHtml(p.costText)}</span>`);
    t.push(`<span class="tag">${escapeHtml(p.duration)}</span>`);
    if (p.device === "phone") t.push(`<span class="tag tag-pink">Phone is enough</span>`);
    if (p.device === "provided") t.push(`<span class="tag tag-pink">Device provided</span>`);
    if (p.earnSoon) t.push(`<span class="tag tag-pink">Earn sooner</span>`);
    return t.join("");
  }

  function render() {
    let items = programs.filter(visible);
    if (!items.length) {
      listEl.innerHTML = `<div class="empty"><p><strong>No programs match these filters.</strong></p><p class="muted" style="margin:0 auto">Turn off a filter or try a shorter search word.</p></div>`;
      return;
    }
    listEl.innerHTML = items.map(p => {
      const saved = savedIds.has(p.id);
      return `<article class="program">
        <h3>${escapeHtml(p.title)}</h3>
        <p class="provider">${escapeHtml(p.provider)}</p>
        <div class="tags">${tagsFor(p)}</div>
        <p class="summary">${escapeHtml(p.summary)}</p>
        <p class="small muted" style="margin:0">${escapeHtml(p.mode)}${p.minGpa ? ` · Usual minimum GPA ${p.minGpa}` : ""}</p>
        ${p.when ? `<p class="small" style="margin:0"><strong>When:</strong> ${escapeHtml(p.when)}</p>` : ""}
        <div class="program-actions">
          <button class="btn ${saved ? "btn-soft" : "btn-primary"} btn-sm" data-save="${p.id}" ${saved ? "disabled" : ""}>${saved ? "Saved" : "I'm interested"}</button>
          ${p.link ? `<a class="btn btn-outline btn-sm" href="${p.link}" target="_blank" rel="noopener">Official site</a>` : ""}
        </div>
      </article>`;
    }).join("");
  }

  // ---- Save interest ----
  listEl.addEventListener("click", async e => {
    const btn = e.target.closest("[data-save]");
    if (!btn) return;
    const id = btn.dataset.save;
    if (!window.ALO_READY) { toast("Saving needs the database set up. See README."); return; }
    if (!currentUser) {
      localStorage.setItem("alo_pending_interest", id);
      window.location.href = "auth.html?next=dashboard";
      return;
    }
    btn.disabled = true;
    const { error } = await sb.from("interests").insert({ user_id: currentUser.id, program_id: id });
    if (error && !String(error.message).includes("duplicate")) { btn.disabled = false; toast("Couldn't save. Check your connection and try again."); return; }
    savedIds.add(id);
    toast("Saved. You can find it on your dashboard.");
    render();
  });

  // ---- Load saved interests for signed-in users ----
  (async function init() {
    render();
    if (!window.ALO_READY) return;
    currentUser = await getSessionUser();
    if (!currentUser) return;
    const { data } = await sb.from("interests").select("program_id").eq("user_id", currentUser.id);
    savedIds = new Set((data || []).map(r => r.program_id));
    render();
  })();
})();
