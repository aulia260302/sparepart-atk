  window.addEventListener('pageshow', function(event) {
    if (event.persisted) location.reload();
  });

  // ═══ Shared pagination UI helper (used by Gudang & Catalog) ═══
  window.renderPaginationUI = function(opts) {
    const totalPages = Math.max(1, Math.ceil(opts.totalItems / opts.pageSize));
    const page = Math.min(Math.max(1, opts.page), totalPages);
    const start = opts.totalItems === 0 ? 0 : (page - 1) * opts.pageSize + 1;
    const end = Math.min(page * opts.pageSize, opts.totalItems);
    const infoEl = document.getElementById(opts.infoId);
    if (infoEl) infoEl.textContent = `Menampilkan ${start}-${end} dari ${opts.totalItems} ${opts.label}`;

    const btnClass = (active) => `text-xs px-3 py-1.5 rounded-lg font-medium ${active ? 'bg-primary text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`;
    let html = `<button onclick="${opts.onClickFn}(${page - 1})" ${page <= 1 ? 'disabled' : ''} class="${btnClass(false)} disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>`;
    for (let p = 1; p <= totalPages; p++) {
      if (totalPages > 7 && p !== 1 && p !== totalPages && Math.abs(p - page) > 1) {
        if (p === 2 || p === totalPages - 1) html += `<span class="text-xs text-gray-400 px-1">…</span>`;
        continue;
      }
      html += `<button onclick="${opts.onClickFn}(${p})" class="${btnClass(p === page)}">${p}</button>`;
    }
    html += `<button onclick="${opts.onClickFn}(${page + 1})" ${page >= totalPages ? 'disabled' : ''} class="${btnClass(false)} disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>`;
    const containerEl = document.getElementById(opts.containerId);
    if (containerEl) containerEl.innerHTML = html;
    return { totalPages, page };
  };

  // ═══ Global order notifications (works on any admin page: gate, Gudang, or HR) ═══
  const NOTIFY_ORDERS_KEY = 'triputra_orders';
  let knownOrderIds = new Set();
  function primeKnownOrders() {
    try {
      const raw = localStorage.getItem(NOTIFY_ORDERS_KEY);
      if (raw) knownOrderIds = new Set(JSON.parse(raw).map(o => o.id));
    } catch (e) { /* ignore */ }
  }

  function playNotifySound() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination);
      o.type = 'sine';
      o.frequency.setValueAtTime(880, ctx.currentTime);
      o.frequency.setValueAtTime(660, ctx.currentTime + 0.15);
      g.gain.setValueAtTime(0.2, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      o.start();
      o.stop(ctx.currentTime + 0.4);
    } catch (e) { /* audio not available, ignore */ }
  }

  function speakNewOrder(order) {
    if (!('speechSynthesis' in window)) return;
    const itemCount = (order.items || []).length;
    const text = `Pesanan baru masuk dari ${order.nama}, divisi ${order.divisi}, keperluan ${order.tujuan}, sebanyak ${itemCount} jenis barang.`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'id-ID';
    utter.rate = 1;
    speechSynthesis.speak(utter);
  }

  function showGlobalToast(msg) {
    const existing = document.getElementById('globalOrderToast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'globalOrderToast';
    toast.className = 'fixed bottom-6 right-6 z-[9999] px-5 py-3 rounded-xl text-sm font-semibold shadow-lg bg-gray-900 text-white max-w-sm';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 4000);
  }

  const NOTIFY_MODES = ['admin', 'gudang', 'hr'];

  function handleGlobalOrdersNotify(e) {
    if (e.key !== NOTIFY_ORDERS_KEY || !e.newValue) return;
    let orders;
    try { orders = JSON.parse(e.newValue); } catch (err) { return; }
    const newOnes = orders.filter(o => !knownOrderIds.has(o.id));
    knownOrderIds = new Set(orders.map(o => o.id));
    if (!NOTIFY_MODES.includes(currentMode())) return;
    newOnes.forEach(order => {
      playNotifySound();
      speakNewOrder(order);
      showGlobalToast(`🔔 Pesanan baru dari ${order.nama} (${order.divisi}) — ${order.tujuan}, ${(order.items || []).length} item`);
    });
  }

  window.addEventListener('storage', handleGlobalOrdersNotify);

  const PAGES = { admin: 'page-admin', loket: 'page-loket', catalog: 'page-catalog', queue: 'page-queue', gudang: 'page-gudang', hr: 'page-hr' };
  const INITS = { admin: () => Admin.init(), loket: () => Loket.init(), catalog: () => Catalog.init(), queue: () => Queue.init(), gudang: () => Gudang.init(), hr: () => HR.init() };

  const VALID_DIVISI = ['SPINNING', 'DENIM', 'UMUM'];

  function currentMode() {
    const params = new URLSearchParams(location.search);
    const m = params.get('mode');
    const divisi = (params.get('divisi') || '').toUpperCase().trim();
    const hasValidDivisi = VALID_DIVISI.includes(divisi);

    if (m === 'loket') return hasValidDivisi ? 'loket' : 'admin';
    if (PAGES[m]) return m;
    if (hasValidDivisi) return 'loket';
    return 'admin';
  }

  function route() {
    const mode = currentMode();
    Object.values(PAGES).forEach(id => document.getElementById(id).classList.add('hidden-page'));
    document.getElementById(PAGES[mode]).classList.remove('hidden-page');
    INITS[mode]();
  }

  route();
  primeKnownOrders();
