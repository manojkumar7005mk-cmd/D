let currentSection = "barter";
const $ = (id) => document.getElementById(id);

function init() {
  const cats = new Set();
  Object.values(SECTIONS).forEach(s => s.items.forEach(i => cats.add(i.category)));
  [...cats].sort().forEach(c => {
    const o = document.createElement("option");
    o.value = c; o.textContent = c;
    $("category").appendChild(o);
  });
  $("tabs").addEventListener("click", e => {
    const btn = e.target.closest("button[data-section]");
    if (!btn) return;
    document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentSection = btn.dataset.section;
    $("search").value = ""; $("category").value = "";
    render();
  });
  $("search").addEventListener("input", render);
  $("category").addEventListener("change", render);
  $("grid").addEventListener("click", e => {
    const card = e.target.closest(".card");
    if (card) openItem(Number(card.dataset.id));
  });
  $("grid").addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.classList.contains("card")) openItem(Number(e.target.dataset.id));
  });
  $("closeModal").addEventListener("click", closeModal);
  $("modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  $("themeBtn").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark";
    document.documentElement.dataset.theme = dark ? "light" : "dark";
    $("themeBtn").textContent = dark ? "🌙" : "☀️";
  });
  $("loginBtn").addEventListener("click", () => toast("Demo only: login is not connected to a real account system."));
  renderMatches();
  render();
}

function render() {
  const sec = SECTIONS[currentSection];
  $("sectionTitle").textContent = sec.title;
  $("sectionDesc").textContent = sec.desc;
  const q = $("search").value.trim().toLowerCase();
  const cat = $("category").value;
  const items = sec.items.filter(i =>
    (!cat || i.category === cat) &&
    (!q || i.title.toLowerCase().includes(q) || i.category.toLowerCase().includes(q))
  );
  $("grid").innerHTML = items.map(i => `
    <article class="card" tabindex="0" data-id="${i.id}" aria-label="${escapeHtml(i.title)}">
      <div class="thumb" aria-hidden="true">${i.emoji}</div>
      <h3>${escapeHtml(i.title)}</h3>
      <span class="tag">${escapeHtml(i.category)}</span>
      <span class="meta">${escapeHtml(i.owner)} · ${escapeHtml(i.condition)}</span>
      <span class="price">${priceLabel(i, currentSection)}</span>
    </article>`).join("");
  $("empty").hidden = items.length > 0;
}

function priceLabel(i, section) {
  if (section === "barter") return i.wants ? `Wants: ${escapeHtml(i.wants)}` : "Swap";
  if (section === "donations") return "Free donation";
  if (section === "repair") return `Repair offer ₹${i.price}`;
  return `₹${i.price.toLocaleString("en-IN")}`;
}

function findItem(id) {
  for (const s of Object.values(SECTIONS)) {
    const found = s.items.find(i => i.id === id);
    if (found) return found;
  }
  return null;
}

function openItem(id) {
  const i = findItem(id);
  if (!i) return;
  const actionLabel = { barter: "Propose swap", affordable: "Buy (demo)", handmade: "Buy (demo)", donations: "Request pickup (demo)", repair: "Offer repair (demo)" }[currentSection];
  $("modalBody").innerHTML = `
    <div class="thumb" aria-hidden="true">${i.emoji}</div>
    <h2 id="modalTitle">${escapeHtml(i.title)}</h2>
    <p class="meta">Listed by ${escapeHtml(i.owner)} · ${escapeHtml(i.category)} · ${escapeHtml(i.condition)}</p>
    <p class="price">${priceLabel(i, currentSection)}</p>
    <div class="row"><button class="primary" id="actionBtn">${actionLabel}</button></div>
    <h3>Private chat (demo)</h3>
    <div class="chat" id="chat"><p><em>Chat is a demo. Messages stay on this page only.</em></p></div>
    <textarea id="msg" placeholder="Write a message…" aria-label="Message"></textarea>
    <div class="row"><button class="ghost" id="sendMsg">Send</button></div>`;
  $("modal").hidden = false;
  $("actionBtn").addEventListener("click", () => toast(`${actionLabel}: demo only, nothing was sent.`));
  $("sendMsg").addEventListener("click", () => {
    const text = $("msg").value.trim();
    if (!text) return toast("Type a message first.");
    $("chat").insertAdjacentHTML("beforeend", `<p>You: ${escapeHtml(text)}</p>`);
    $("msg").value = "";
  });
  $("closeModal").focus();
}

function renderMatches() {
  $("matchList").innerHTML = MATCHES.map(m => `
    <div class="match">
      <span><strong>${escapeHtml(m.a)}</strong> ⇄ <strong>${escapeHtml(m.b)}</strong><br><span class="meta">${escapeHtml(m.note)}</span></span>
      <span class="score">${m.score}% match</span>
    </div>`).join("");
}

function closeModal() { $("modal").hidden = true; }

function toast(text) {
  const t = $("toast");
  t.textContent = text; t.hidden = false;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => { t.hidden = true; }, 2500);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

document.addEventListener("DOMContentLoaded", init);
