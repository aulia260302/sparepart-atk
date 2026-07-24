const Catalog = (function() {
  const products = [
    { id: 1, name: 'Bearing SKF 6205', category: 'sparepart', unit: 'pcs', stock: 24, icon: '⚙️', desc: 'Bearing bola radial standar' },
    { id: 2, name: 'V-Belt A-42', category: 'sparepart', unit: 'pcs', stock: 15, icon: '🔗', desc: 'Sabuk transmisi tipe A' },
    { id: 3, name: 'Seal Oil 30x50x10', category: 'sparepart', unit: 'pcs', stock: 8, icon: '🔩', desc: 'Seal karet untuk poros' },
    { id: 4, name: 'Baut M10x30 SS', category: 'sparepart', unit: 'box', stock: 5, icon: '🔧', desc: 'Baut stainless steel M10' },
    { id: 5, name: 'Filter Udara Kompresor', category: 'sparepart', unit: 'pcs', stock: 12, icon: '🌀', desc: 'Filter udara untuk kompresor' },
    { id: 6, name: 'Coupling Fleksibel 1"', category: 'sparepart', unit: 'pcs', stock: 3, icon: '🔄', desc: 'Kopling fleksibel pipa 1 inci' },
    { id: 7, name: 'Gasket Packing Set', category: 'sparepart', unit: 'set', stock: 0, icon: '🔲', desc: 'Set gasket mesin lengkap' },
    { id: 8, name: 'Rantai Roller #40', category: 'sparepart', unit: 'meter', stock: 20, icon: '⛓️', desc: 'Rantai roller standar industri' },
    { id: 9, name: 'MCB 3 Phase 20A', category: 'elektrikal', unit: 'pcs', stock: 6, icon: '⚡', desc: 'Miniature circuit breaker 3P' },
    { id: 10, name: 'Kabel NYY 4x6mm', category: 'elektrikal', unit: 'meter', stock: 50, icon: '🔌', desc: 'Kabel daya NYY 4 core' },
    { id: 11, name: 'Kontaktor LC1-D25', category: 'elektrikal', unit: 'pcs', stock: 4, icon: '🔋', desc: 'Kontaktor magnetik 25A' },
    { id: 12, name: 'Lampu LED 20W Panel', category: 'elektrikal', unit: 'pcs', stock: 18, icon: '💡', desc: 'Lampu LED panel industri' },
    { id: 13, name: 'Terminal Block 10A', category: 'elektrikal', unit: 'pcs', stock: 30, icon: '🔗', desc: 'Terminal blok rel DIN' },
    { id: 14, name: 'Kertas HVS A4 80gr', category: 'atk', unit: 'rim', stock: 25, icon: '📄', desc: 'Kertas HVS putih 500 lembar' },
    { id: 15, name: 'Pulpen Ballpoint Biru', category: 'atk', unit: 'lusin', stock: 10, icon: '✏️', desc: 'Pulpen tinta biru standar' },
    { id: 16, name: 'Tinta Printer Hitam', category: 'atk', unit: 'botol', stock: 7, icon: '🖨️', desc: 'Tinta refill printer hitam' },
    { id: 17, name: 'Amplop Coklat A4', category: 'atk', unit: 'pack', stock: 15, icon: '📬', desc: 'Amplop coklat ukuran A4' },
    { id: 18, name: 'Stapler + Isi', category: 'atk', unit: 'set', stock: 5, icon: '📎', desc: 'Stapler lengkap dengan isi' },
    { id: 19, name: 'Spidol Whiteboard', category: 'atk', unit: 'set', stock: 8, icon: '🖊️', desc: 'Spidol papan tulis 4 warna' },
    { id: 20, name: 'Helm Safety Putih', category: 'safety', unit: 'pcs', stock: 10, icon: '⛑️', desc: 'Helm keselamatan SNI' },
    { id: 21, name: 'Sarung Tangan Karet', category: 'safety', unit: 'pasang', stock: 20, icon: '🧤', desc: 'Sarung tangan karet tebal' },
    { id: 22, name: 'Kacamata Safety', category: 'safety', unit: 'pcs', stock: 12, icon: '🥽', desc: 'Kacamata pelindung bening' },
    { id: 23, name: 'Masker N95', category: 'safety', unit: 'box', stock: 6, icon: '😷', desc: 'Masker respirator N95' },
    { id: 24, name: 'Sepatu Safety 42', category: 'safety', unit: 'pasang', stock: 3, icon: '👟', desc: 'Sepatu safety steel toe' },
    { id: 25, name: 'Oli Mesin SAE 40', category: 'pelumas', unit: 'liter', stock: 40, icon: '🛢️', desc: 'Oli mesin industri SAE 40' },
    { id: 26, name: 'Grease Gemuk Putih', category: 'pelumas', unit: 'kg', stock: 15, icon: '🧴', desc: 'Gemuk putih untuk bearing' },
    { id: 27, name: 'WD-40 Spray 400ml', category: 'pelumas', unit: 'kaleng', stock: 9, icon: '💨', desc: 'Pelumas serbaguna anti karat' },
    { id: 28, name: 'Cairan Pembersih Mesin', category: 'pelumas', unit: 'liter', stock: 22, icon: '🧪', desc: 'Degreaser industri' },
  ];

  let cart = {};
  let currentCategory = 'all';
  let currentSearch = '';
  let currentSort = 'name';
  let revisiOrderId = null;
  let isReturnMode = false;

  const ORDERS_KEY = 'triputra_orders';

  function prefillReturnCart(session) {
    let orders = [];
    try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch (e) { orders = []; }
    const mine = orders.filter(o => {
      if (session.nik && o.nik) return o.nik === session.nik;
      return (o.nama || '').toLowerCase() === (session.nama || '').toLowerCase();
    });
    if (!mine.length) return;
    const lastOrder = mine[mine.length - 1];
    (lastOrder.items || []).forEach(i => {
      const p = products.find(x => x.name === i.name);
      if (p) cart[p.id] = i.qty;
    });
  }

  function getFilteredProducts() {
    let list = [...products];
    if (currentCategory !== 'all') list = list.filter(p => p.category === currentCategory);
    if (currentSearch) list = list.filter(p => p.name.toLowerCase().includes(currentSearch.toLowerCase()) || p.desc.toLowerCase().includes(currentSearch.toLowerCase()));
    if (currentSort === 'name') list.sort((a,b) => a.name.localeCompare(b.name));
    else if (currentSort === 'stock-high') list.sort((a,b) => b.stock - a.stock);
    else if (currentSort === 'stock-low') list.sort((a,b) => a.stock - b.stock);
    return list;
  }

  const CATALOG_PAGE_SIZE = 15;
  let currentCatalogPage = 1;

  function renderProducts() {
    const list = getFilteredProducts();
    const grid = document.getElementById('productGrid');
    const empty = document.getElementById('emptyState');
    document.getElementById('resultCount').textContent = list.length;

    if (list.length === 0) {
      grid.innerHTML = '';
      empty.classList.remove('hidden');
      document.getElementById('emptyStateTitle').textContent = 'Barang tidak ditemukan';
      document.getElementById('emptyStateSub').textContent = 'Coba kata kunci lain atau ubah filter kategori';
      document.getElementById('catalogPaginationWrap').classList.add('hidden');
      return;
    }
    empty.classList.add('hidden');
    document.getElementById('catalogPaginationWrap').classList.remove('hidden');

    const { page } = window.renderPaginationUI({
      containerId: 'catalogPagination', infoId: 'catalogPageInfo',
      page: currentCatalogPage, pageSize: CATALOG_PAGE_SIZE, totalItems: list.length,
      label: 'barang', onClickFn: 'Catalog.goToCatalogPage',
    });
    currentCatalogPage = page;
    const pageList = list.slice((page - 1) * CATALOG_PAGE_SIZE, page * CATALOG_PAGE_SIZE);

    grid.innerHTML = pageList.map(p => {
      const inCart = cart[p.id] || 0;
      const stockClass = p.stock === 0 ? 'stock-out' : p.stock <= 5 ? 'stock-low' : 'stock-ok';
      const stockLabel = p.stock === 0 ? 'Habis' : p.stock <= 5 ? `Sisa ${p.stock}` : `${p.stock} ${p.unit}`;
      return `
        <div class="bg-white rounded-2xl border border-gray-100 p-4 card-hover slide-in ${p.stock === 0 ? 'opacity-60' : ''}">
          <div class="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-2xl mb-3">${p.icon}</div>
          <h3 class="font-semibold text-gray-900 text-sm leading-tight mb-1">${p.name}</h3>
          <p class="text-xs text-gray-400 mb-2 leading-tight">${p.desc}</p>
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs font-medium ${stockClass}">${stockLabel}</span>
            <span class="text-xs text-gray-400 bg-gray-50 px-2 py-0.5 rounded-full">${p.unit}</span>
          </div>
          ${p.stock === 0
            ? `<button disabled class="w-full py-2 rounded-xl text-xs font-semibold bg-gray-100 text-gray-400 cursor-not-allowed">Stok Habis</button>`
            : inCart === 0
              ? `<button onclick="Catalog.addToCart(${p.id})" class="w-full py-2 rounded-xl text-xs font-semibold btn-primary text-white">${isReturnMode ? '+ Return' : '+ Tambah'}</button>`
              : `<div class="flex items-center justify-between bg-primary-light rounded-xl px-2 py-1">
                  <button onclick="Catalog.decreaseCart(${p.id})" class="qty-btn w-7 h-7 rounded-lg flex items-center justify-center text-primary font-bold text-lg">−</button>
                  <span class="font-bold text-primary text-sm">${inCart}</span>
                  <button onclick="Catalog.increaseCart(${p.id})" class="qty-btn w-7 h-7 rounded-lg flex items-center justify-center text-primary font-bold text-lg">+</button>
                </div>`
          }
        </div>
      `;
    }).join('');
  }

  function filterCategory(cat, btn) {
    currentCategory = cat;
    currentCatalogPage = 1;
    document.querySelectorAll('#page-catalog .category-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProducts();
  }

  function filterProducts() {
    currentSearch = document.getElementById('searchInput').value;
    currentCatalogPage = 1;
    renderProducts();
  }

  function sortProducts(val) {
    currentSort = val;
    currentCatalogPage = 1;
    renderProducts();
  }

  function goToCatalogPage(p) { currentCatalogPage = p; renderProducts(); }

  function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartUI();
    renderProducts();
  }

  function increaseCart(id) {
    const p = products.find(x => x.id === id);
    if (cart[id] < p.stock) { cart[id]++; updateCartUI(); renderProducts(); }
  }

  function decreaseCart(id) {
    if (cart[id] > 1) { cart[id]--; }
    else { delete cart[id]; }
    updateCartUI();
    renderProducts();
  }

  function removeFromCart(id) {
    delete cart[id];
    updateCartUI();
    renderProducts();
    renderCartItems();
  }

  function updateCartUI() {
    const total = Object.values(cart).reduce((a,b) => a+b, 0);
    const badge = document.getElementById('cartBadge');
    if (total > 0) {
      badge.textContent = total;
      badge.classList.remove('hidden');
      badge.classList.add('badge-pulse');
      setTimeout(() => badge.classList.remove('badge-pulse'), 300);
    } else {
      badge.classList.add('hidden');
    }
    document.getElementById('cartSubtitle').textContent = `${Object.keys(cart).length} jenis barang`;
    document.getElementById('cartTotalItems').textContent = `${total} item`;
    document.getElementById('submitOrderBtn').disabled = total === 0;
    renderCartItems();
  }

  function renderCartItems() {
    const container = document.getElementById('cartItems');
    const keys = Object.keys(cart);
    if (keys.length === 0) {
      container.innerHTML = `
        <div id="cartEmpty" class="text-center py-12">
          <div class="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <svg class="w-7 h-7 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
            </svg>
          </div>
          <p class="text-gray-500 font-medium text-sm">Keranjang kosong</p>
          <p class="text-gray-400 text-xs mt-1">Tambahkan barang dari katalog</p>
        </div>
      `;
      return;
    }
    container.innerHTML = keys.map(id => {
      const p = products.find(x => x.id == id);
      return `
        <div class="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
          <div class="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-xl flex-shrink-0 border border-gray-100">${p.icon}</div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-semibold text-gray-800 truncate">${p.name}</p>
            <p class="text-xs text-gray-400">${p.unit}</p>
          </div>
          <div class="flex items-center gap-1.5 flex-shrink-0">
            <button onclick="Catalog.decreaseCart(${p.id})" class="w-7 h-7 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-all text-sm font-bold">−</button>
            <span class="w-8 text-center font-bold text-sm text-gray-900">${cart[id]}</span>
            <button onclick="Catalog.increaseCart(${p.id})" class="w-7 h-7 rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-600 hover:bg-primary hover:text-white hover:border-primary transition-all text-sm font-bold">+</button>
            <button onclick="Catalog.removeFromCart(${p.id})" class="w-7 h-7 rounded-lg flex items-center justify-center text-red-400 hover:bg-red-50 transition-all ml-1">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  }

  function toggleCart() {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');
    const isOpen = !panel.classList.contains('closed');
    if (isOpen) {
      panel.classList.remove('open'); panel.classList.add('closed');
      overlay.classList.add('hidden');
    } else {
      panel.classList.remove('closed'); panel.classList.add('open');
      overlay.classList.remove('hidden');
      renderCartItems();
    }
  }

  function submitOrder() {
    const items = Object.keys(cart).map(id => {
      const p = products.find(x => x.id == id);
      return { id: p.id, name: p.name, qty: cart[id], unit: p.unit, icon: p.icon };
    });

    if (revisiOrderId) {
      sessionStorage.setItem('revisiResult', JSON.stringify({ orderId: revisiOrderId, items }));
      sessionStorage.removeItem('revisiTarget');
      history.back();
      return;
    }

    const session = JSON.parse(sessionStorage.getItem('userSession') || '{}');
    const catatan = document.getElementById('catatanCart').value;
    const orderData = {
      ...session,
      items,
      catatan,
      orderTime: new Date().toISOString(),
      orderId: 'ORD-' + Date.now().toString().slice(-6),
    };
    sessionStorage.setItem('orderData', JSON.stringify(orderData));
    pushLiveOrder(orderData);
    window.location.href = 'index.html?mode=queue';
  }

  function pushLiveOrder(orderData) {
    let orders = [];
    try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch (e) { orders = []; }
    const nextQueue = orders.reduce((max, o) => Math.max(max, o.queue || 0), 100) + 1;
    orders.push({
      id: orderData.orderId,
      queue: nextQueue,
      nik: orderData.nik || '-',
      nama: orderData.nama || '-',
      divisi: orderData.divisi || '-',
      subDivisi: orderData.subDivisi || '-',
      jabatan: orderData.jabatan || '-',
      tujuan: orderData.tujuan || '-',
      catatan: orderData.catatan || '',
      status: 'waiting',
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      createdAt: new Date().toISOString(),
      items: (orderData.items || []).map(i => ({ name: i.name, qty: i.qty, unit: i.unit, icon: i.icon || '📦' })),
    });
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  function loadRevisiMode() {
    const params = new URLSearchParams(location.search);
    if (params.get('revisi') !== '1') return;
    const raw = sessionStorage.getItem('revisiTarget');
    if (!raw) return;
    let target;
    try { target = JSON.parse(raw); } catch (e) { return; }
    if (!target || !target.orderId) return;

    revisiOrderId = target.orderId;
    cart = {};
    (target.items || []).forEach(item => {
      const p = products.find(x => x.name === item.name);
      if (p) cart[p.id] = item.qty;
    });

    document.getElementById('revisiBanner').classList.remove('hidden');
    document.getElementById('revisiOrderIdLabel').textContent = target.orderId;
    document.getElementById('submitOrderBtnLabel').textContent = 'Simpan Revisi';
    document.getElementById('catatanCartWrap').classList.add('hidden');

    if (target.nama) {
      document.getElementById('bannerName').textContent = target.nama;
      document.getElementById('bannerDivisi').textContent = target.divisi || '-';
      document.getElementById('bannerTujuan').textContent = target.tujuan || '-';
      document.getElementById('userBadge').classList.remove('hidden');
      document.getElementById('userName').textContent = (target.nama || '').split(' ')[0];
      document.getElementById('userInitial').textContent = (target.nama || '').charAt(0);
    }
  }

  let initialized = false;
  function init() {
    const session = JSON.parse(sessionStorage.getItem('userSession') || '{}');
    if (session.nama) {
      document.getElementById('userName').textContent = session.nama.split(' ')[0];
      document.getElementById('userInitial').textContent = session.nama.charAt(0);
      document.getElementById('userBadge').classList.remove('hidden');
      document.getElementById('bannerName').textContent = session.nama;
      document.getElementById('bannerDivisi').textContent = session.divisi || '-';
      const divBadge = document.getElementById('bannerDivisi');
      const divColors = { SPINNING: {bg:'#E8F5E9',color:'#1B5E20'}, DENIM: {bg:'#E3F2FD',color:'#0D47A1'}, UMUM: {bg:'#FFF8E1',color:'#E65100'} };
      const dc = divColors[session.divisi] || {bg:'#F3F4F6',color:'#374151'};
      divBadge.style.background = dc.bg; divBadge.style.color = dc.color;
      document.getElementById('bannerTujuan').textContent = session.tujuan || '-';

      if (session.tujuan === 'Return Barang ATK') {
        isReturnMode = true;
        prefillReturnCart(session);
        document.getElementById('returnModeBanner').classList.remove('hidden');
        document.getElementById('cartTitle').textContent = 'Barang yang Direturn/Ditukar';
        document.getElementById('submitOrderBtnLabel').textContent = 'Kirim Permintaan Return';
        document.getElementById('catatanCart').placeholder = 'Alasan return/tukar barang (opsional)...';
      }
    }
    loadRevisiMode();
    renderProducts();
    updateCartUI();
    initialized = true;
  }

  return { filterCategory, filterProducts, sortProducts, addToCart, increaseCart, decreaseCart, removeFromCart, toggleCart, submitOrder, goToCatalogPage, init };
})();
