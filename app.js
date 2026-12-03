const STORAGE_KEY = 'procurepulse-demo-updates-v1';
const demoDate = (offset) => { const d = new Date(); d.setDate(d.getDate() + offset); return d.toISOString().slice(0, 10); };
const seedUpdates = [
  { id: 'demo-1', centre: 'Demo Centre North', crop: 'Wheat', date: demoDate(1), time: '9:00 AM – 1:00 PM', status: 'Open', message: 'Sample window open. Please check local guidance before travelling.', updatedAt: new Date().toISOString(), sample: true },
  { id: 'demo-2', centre: 'Demo Centre East', crop: 'Mustard', date: demoDate(2), time: '10:00 AM – 2:00 PM', status: 'Scheduled', message: 'Sample procurement window scheduled for the listed date.', updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(), sample: true },
  { id: 'demo-3', centre: 'Demo Centre North', crop: 'Wheat', date: demoDate(0), time: '11:00 AM – 3:00 PM', status: 'Delayed', message: 'Sample update: the window is delayed. Check again for a revised time.', updatedAt: new Date(Date.now() - 3600000 * 2).toISOString(), sample: true },
  { id: 'demo-4', centre: 'Demo Centre South', crop: 'Paddy', date: demoDate(-1), time: '8:30 AM – 12:30 PM', status: 'Completed', message: 'Sample window marked complete for demonstration purposes.', updatedAt: new Date(Date.now() - 86400000).toISOString(), sample: true }
];
let updates = loadUpdates();
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function loadUpdates() {
  try { const stored = JSON.parse(localStorage.getItem(STORAGE_KEY)); return Array.isArray(stored) ? stored : seedUpdates; }
  catch { return seedUpdates; }
}
function saveUpdates() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(updates)); } catch { showToast('Could not save in this browser.'); } }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]); }
function prettyDate(value) { const date = new Date(`${value}T12:00:00`); return date.toLocaleDateString(undefined, { weekday:'short', month:'short', day:'numeric' }); }
function relativeTime(value) { const ms = Date.now() - new Date(value).getTime(); const h = Math.max(0, Math.floor(ms / 3600000)); if (h < 1) return 'Updated just now'; if (h < 24) return `Updated ${h}h ago`; const d = Math.floor(h / 24); return `Updated ${d}d ago`; }
function statusClass(status) { return status.toLowerCase(); }
function cardHTML(item) { return `<article class="update-card"><div class="update-main"><div class="crop-icon" aria-hidden="true">${item.crop.toLowerCase().includes('wheat') ? '✳' : item.crop.toLowerCase().includes('paddy') ? '❋' : '◌'}</div><div class="update-copy"><div class="update-title-row"><span class="update-title">${escapeHTML(item.centre)}</span><span class="status ${statusClass(item.status)}">${escapeHTML(item.status)}</span></div><p class="update-message">${escapeHTML(item.message)}</p><div class="update-meta"><span><b>Crop</b> ${escapeHTML(item.crop)}</span><span><b>Date</b> ${escapeHTML(prettyDate(item.date))}</span><span><b>Window</b> ${escapeHTML(item.time)}</span></div></div></div><div class="update-time">${escapeHTML(relativeTime(item.updatedAt))}</div></article>`; }
function getFiltered(search, status) { const query = search.trim().toLowerCase(); return [...updates].sort((a,b) => new Date(a.date) - new Date(b.date)).filter(item => (!query || `${item.centre} ${item.crop} ${item.message}`.toLowerCase().includes(query)) && (status === 'all' || item.status === status)); }
function renderList(target, empty, list) { target.innerHTML = list.map(cardHTML).join(''); empty.classList.toggle('hidden', list.length > 0); }
function renderDashboard() {
  const filtered = getFiltered($('#searchInput').value, $('#statusFilter').value);
  renderList($('#dashboardUpdates'), $('#emptyState'), filtered.slice(0, 4));
  $('#openCount').textContent = updates.filter(x => x.status === 'Open' || x.status === 'Scheduled').length;
  $('#todayCount').textContent = updates.filter(x => new Date(x.updatedAt).toDateString() === new Date().toDateString()).length;
  $('#centreCount').textContent = new Set(updates.map(x => x.centre.toLowerCase())).size;
  const crops = [...new Set(updates.map(x => x.crop))].sort();
  const cropSelect = $('#cropFilter'); const prior = cropSelect.value;
  cropSelect.innerHTML = '<option value="all">All crops</option>' + crops.map(x => `<option value="${escapeHTML(x)}">${escapeHTML(x)}</option>`).join('');
  if (crops.includes(prior)) cropSelect.value = prior;
  const crop = cropSelect.value;
  if (crop !== 'all') renderList($('#dashboardUpdates'), $('#emptyState'), filtered.filter(x => x.crop === crop).slice(0,4));
  renderAll();
}
function renderAll() { const search = $('#searchInputAll').value; const status = $('#statusFilterAll').value; renderList($('#allUpdates'), $('#emptyStateAll'), getFiltered(search,status)); }
function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); window.clearTimeout(showToast.timer); showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600); }
function setView(name) { $$('.view').forEach(view => { const active = view.id === `view-${name}`; view.classList.toggle('active-view', active); view.hidden = !active; }); $$('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === name)); if (name === 'updates') renderAll(); window.scrollTo({ top:0, behavior:'smooth' }); }

$('#todayLabel').textContent = new Date().toLocaleDateString(undefined, { weekday:'short', month:'short', day:'numeric' });
$$('.nav-item').forEach(button => button.addEventListener('click', () => setView(button.dataset.view)));
$$('[data-goto]').forEach(button => button.addEventListener('click', () => setView(button.dataset.goto)));
$('#searchInput').addEventListener('input', renderDashboard);
$('#statusFilter').addEventListener('change', renderDashboard);
$('#cropFilter').addEventListener('change', renderDashboard);
$('#searchInputAll').addEventListener('input', renderAll);
$('#statusFilterAll').addEventListener('change', renderAll);
$('#dismissNotice').addEventListener('click', () => $('.notice-banner').classList.add('hidden'));
$('#updateForm').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const item = { id:`local-${Date.now()}`, centre:String(form.get('centre')).trim(), crop:String(form.get('crop')).trim(), status:String(form.get('status')), date:String(form.get('date')), time:String(form.get('time')).trim(), message:String(form.get('message')).trim(), updatedAt:new Date().toISOString(), sample:true };
  if (!item.centre || !item.crop || !item.date || !item.time || !item.message || !item.status) return;
  updates.unshift(item); saveUpdates(); event.currentTarget.reset(); renderDashboard(); showToast('Sample update added to this browser.'); setView('dashboard');
});
$('#resetForm').addEventListener('click', () => window.setTimeout(() => $('#updateForm').reset(), 0));
const dialog = $('#aboutDialog');
$('#helpButton').addEventListener('click', () => dialog.showModal());
$('#aboutLink').addEventListener('click', event => { event.preventDefault(); dialog.showModal(); });
$('#closeDialog').addEventListener('click', () => dialog.close());
$('#gotIt').addEventListener('click', () => dialog.close());
renderDashboard();
