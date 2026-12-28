// ===== Admin panel: users, interests =====
(async function () {
  if (!window.ALO_READY) { window.location.href = "auth.html"; return; }
  const me = await getSessionUser();
  if (!me) { window.location.href = "auth.html"; return; }
  const myProfile = await getMyProfile(me.id);
  if (!myProfile || !myProfile.is_admin) { window.location.href = "dashboard.html"; return; }
  document.getElementById("signout").addEventListener("click", e => { e.preventDefault(); signOut(); });

  const $ = id => document.getElementById(id);
  let users = [], interests = [];
  let activeId = null;
  const statuses = [["new", "New"], ["contacted", "Contacted"], ["applied", "Applied"], ["enrolled", "Enrolled"]];

  // Program filter options
  $("u-program").innerHTML += ALO_PROGRAMS.map(p => `<option value="${p.id}">${escapeHtml(p.title)}</option>`).join("");

  async function loadAll() {
    const [u, i] = await Promise.all([
      sb.from("profiles").select("*").eq("is_admin", false).order("created_at", { ascending: false }),
      sb.from("interests").select("*")
    ]);
    if (u.error) { $("user-rows").innerHTML = `<tr><td colspan="5">Couldn't load users: ${escapeHtml(u.error.message)}</td></tr>`; return; }
    users = u.data;
    const ids = new Set(users.map(x => x.id));
    interests = (i.data || []).filter(r => ids.has(r.user_id));   // leave out admin accounts
    renderStats(); renderUsers(); renderByProgram();
    if (activeId) renderDetailInfo();
  }

  function renderStats() {
    const weekAgo = Date.now() - 7 * 864e5;
    $("st-users").textContent = users.length;
    $("st-interests").textContent = interests.length;
    $("st-new").textContent = users.filter(u => new Date(u.created_at).getTime() > weekAgo).length;
  }

  function filteredUsers() {
    const q = $("u-search").value.trim().toLowerCase();
    const prog = $("u-program").value;
    return users.filter(u => {
      if (q && !`${u.full_name} ${u.phone} ${u.district} ${u.email}`.toLowerCase().includes(q)) return false;
      if (prog && !interests.some(i => i.user_id === u.id && i.program_id === prog)) return false;
      return true;
    });
  }

  function renderUsers() {
    const rows = filteredUsers();
    if (!rows.length) { $("user-rows").innerHTML = `<tr><td colspan="5" class="muted">No users match. Clear the search or filters.</td></tr>`; return; }
    $("user-rows").innerHTML = rows.map(u => {
      const count = interests.filter(i => i.user_id === u.id).length;
      return `<tr class="user-row ${u.id === activeId ? "active" : ""}" data-id="${u.id}" tabindex="0">
        <td><strong>${escapeHtml(u.full_name || "No name")}</strong><br><span class="small muted">${escapeHtml(u.phone || u.email || "")}</span></td>
        <td>${escapeHtml(u.district || "–")}</td>
        <td>${u.gpa ?? "–"}</td>
        <td>${count}</td>
        <td class="small">${new Date(u.created_at).toLocaleDateString()}</td></tr>`;
    }).join("");
  }

  function renderByProgram() {
    const rows = ALO_PROGRAMS.map(p => {
      const ids = interests.filter(i => i.program_id === p.id).map(i => i.user_id);
      const names = ids.map(id => (users.find(u => u.id === id) || {}).full_name).filter(Boolean);
      return { p, count: ids.length, names };
    }).filter(r => r.count).sort((a, b) => b.count - a.count);
    $("program-rows").innerHTML = rows.length ? rows.map(r =>
      `<tr><td><strong>${escapeHtml(r.p.title)}</strong></td><td>${escapeHtml(ALO_CATEGORIES[r.p.cat])}</td><td>${r.count}</td><td class="small">${escapeHtml(r.names.join(", "))}</td></tr>`).join("")
      : `<tr><td colspan="4" class="muted">No programs saved yet.</td></tr>`;
  }

  ["u-search", "u-program"].forEach(id => $(id).addEventListener("input", renderUsers));
  $("user-rows").addEventListener("click", e => { const r = e.target.closest(".user-row"); if (r) openUser(r.dataset.id); });
  $("user-rows").addEventListener("keydown", e => { const r = e.target.closest(".user-row"); if (r && e.key === "Enter") openUser(r.dataset.id); });

  // ---- Detail panel ----
  function renderDetailInfo() {
    const u = users.find(x => x.id === activeId);
    if (!u) return;
    $("detail-title").textContent = u.full_name || "No name";
    const yes = v => v ? "Yes" : "No";
    const info = [["Email", u.email], ["Mobile", u.phone], ["District", u.district], ["HSC year", u.hsc_year], ["HSC group", u.hsc_group],
      ["GPA", u.gpa], ["Needs income soon", yes(u.needs_income)], ["Has a computer", yes(u.has_computer)], ["Joined", new Date(u.created_at).toLocaleDateString()]];
    $("detail-info").innerHTML = info.map(([k, v]) => `<dt>${k}</dt><dd>${escapeHtml(v ?? "–")}</dd>`).join("");
    const mine = interests.filter(i => i.user_id === u.id);
    $("detail-interests").innerHTML = mine.length ? mine.map(i => {
      const p = findProgram(i.program_id);
      const opts = statuses.map(([v, l]) => `<option value="${v}" ${v === i.status ? "selected" : ""}>${l}</option>`).join("");
      return `<tr><td>${escapeHtml(p ? p.title : i.program_id)}</td><td><select class="status-select" data-interest="${i.id}" aria-label="Status">${opts}</select></td></tr>`;
    }).join("") : `<tr><td colspan="2" class="muted">No programs saved yet.</td></tr>`;
  }

  $("detail-interests").addEventListener("change", async e => {
    const s = e.target.closest("[data-interest]");
    if (!s) return;
    const { error } = await sb.from("interests").update({ status: s.value }).eq("id", s.dataset.interest);
    if (error) return toast("Couldn't update status: " + error.message);
    const row = interests.find(i => String(i.id) === s.dataset.interest); if (row) row.status = s.value;
    toast("Status updated.");
  });

  async function openUser(id) {
    activeId = id;
    $("detail-empty").hidden = true;
    $("detail-body").hidden = false;
    renderDetailInfo(); renderUsers();
    if (window.innerWidth < 980) $("detail").scrollIntoView({ behavior: "smooth" });
  }

  // ---- CSV export ----
  $("export").addEventListener("click", () => {
    const head = ["Name", "Email", "Mobile", "District", "HSC year", "HSC group", "GPA", "Needs income", "Has computer", "Saved programs", "Joined"];
    const rows = users.map(u => [u.full_name, u.email, u.phone, u.district, u.hsc_year, u.hsc_group, u.gpa, u.needs_income ? "Yes" : "No", u.has_computer ? "Yes" : "No",
      interests.filter(i => i.user_id === u.id).map(i => (findProgram(i.program_id) || {}).title || i.program_id).join("; "),
      new Date(u.created_at).toISOString().slice(0, 10)]);
    const csv = [head, ...rows].map(r => r.map(v => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
    a.download = `alo-users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  });

  loadAll();
})();
