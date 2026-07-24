const Gudang = (function() {
  const ORDERS_KEY = 'triputra_orders';
  const STOCK_KEY = 'triputra_stock';

  let queueData = [
    { id: 'ORD-001', queue: 101, nama: 'Ahmad Fauzi', divisi: 'Maintenance', tujuan: 'Perawatan Berkala', status: 'processing', time: '08:15', items: [{name:'Bearing SKF 6205',qty:2,unit:'pcs'},{name:'Grease Gemuk Putih',qty:1,unit:'kg'}] },
    { id: 'ORD-002', queue: 102, nama: 'Budi Santoso', divisi: 'Produksi', tujuan: 'Operasional Mesin', status: 'waiting', time: '08:32', items: [{name:'V-Belt A-42',qty:3,unit:'pcs'},{name:'Oli Mesin SAE 40',qty:5,unit:'liter'}] },
    { id: 'ORD-003', queue: 103, nama: 'Citra Dewi', divisi: 'Administrasi', tujuan: 'Kebutuhan Kantor (ATK)', status: 'waiting', time: '08:45', items: [{name:'Kertas HVS A4 80gr',qty:5,unit:'rim'},{name:'Pulpen Ballpoint Biru',qty:2,unit:'lusin'},{name:'Tinta Printer Hitam',qty:1,unit:'botol'}] },
    { id: 'ORD-004', queue: 104, nama: 'Dian Pratama', divisi: 'QC', tujuan: 'Operasional Mesin', status: 'waiting', time: '09:01', items: [{name:'Kacamata Safety',qty:3,unit:'pcs'},{name:'Sarung Tangan Karet',qty:5,unit:'pasang'}] },
    { id: 'ORD-005', queue: 105, nama: 'Eko Wahyudi', divisi: 'Logistik', tujuan: 'Stok Cadangan', status: 'waiting', time: '09:15', items: [{name:'MCB 3 Phase 20A',qty:2,unit:'pcs'},{name:'Kabel NYY 4x6mm',qty:10,unit:'meter'}] },
  ];

  const todayStr = new Date().toISOString().slice(0, 10);
  let historyData = [
    { id: 'ORD-H001', nama: 'Lukman Hakim', divisi: 'Maintenance', subDivisi: 'Mekanik', jabatan: 'Mekanik Mesin Spinning', items: [{name:'Bearing SKF 6205',qty:2,unit:'pcs'},{name:'V-Belt A-42',qty:1,unit:'pcs'}], time: '07:30', date: todayStr, status: 'done' },
    { id: 'ORD-H002', nama: 'Maya Sari', divisi: 'Administrasi', subDivisi: 'Sekretariat', jabatan: 'Sekretaris', items: [{name:'Kertas HVS A4 80gr',qty:2,unit:'rim'},{name:'Pulpen Ballpoint Biru',qty:1,unit:'lusin'},{name:'Tinta Printer Hitam',qty:1,unit:'botol'}], time: '07:45', date: todayStr, status: 'done' },
    { id: 'ORD-H003', nama: 'Nugroho Adi', divisi: 'Produksi', subDivisi: 'Produksi', jabatan: 'Operator Mesin', items: [{name:'Oli Mesin SAE 40',qty:5,unit:'liter'},{name:'Filter Udara Kompresor',qty:1,unit:'pcs'}], time: '08:00', date: todayStr, status: 'done' },
    { id: 'ORD-H004', nama: 'Oktavia Putri', divisi: 'QC', subDivisi: 'QC', jabatan: 'Staff QC Denim', items: [{name:'Helm Safety Putih',qty:1,unit:'pcs'},{name:'Sarung Tangan Karet',qty:1,unit:'pasang'},{name:'Kacamata Safety',qty:1,unit:'pcs'}], time: '08:10', date: todayStr, status: 'revised' },
  ];
  let currentHistoryFilter = todayStr;
  let currentHistoryDetailKey = null;

  let stockData = [
    { id: 1, name: 'Bearing SKF 6205', code: 'SP-0001', category: 'Sparepart', stock: 24, unit: 'pcs', location: 'Rak A1-01', description: '' },
    { id: 2, name: 'V-Belt A-42', code: 'SP-0002', category: 'Sparepart', stock: 15, unit: 'pcs', location: 'Rak A1-02', description: '' },
    { id: 3, name: 'Seal Oil 30x50x10', code: 'SP-0003', category: 'Sparepart', stock: 8, unit: 'pcs', location: 'Rak A1-03', description: '' },
    { id: 4, name: 'Baut M10x30 SS', code: 'SP-0004', category: 'Sparepart', stock: 5, unit: 'box', location: 'Rak A1-04', description: '' },
    { id: 5, name: 'Filter Udara Kompresor', code: 'SP-0005', category: 'Sparepart', stock: 12, unit: 'pcs', location: 'Rak A1-05', description: '' },
    { id: 6, name: 'Gasket Packing Set', code: 'SP-0006', category: 'Sparepart', stock: 0, unit: 'set', location: 'Rak A1-06', description: '' },
    { id: 7, name: 'MCB 3 Phase 20A', code: 'EL-0001', category: 'Elektrikal', stock: 6, unit: 'pcs', location: 'Rak B1-01', description: '' },
    { id: 8, name: 'Kabel NYY 4x6mm', code: 'EL-0002', category: 'Elektrikal', stock: 50, unit: 'meter', location: 'Rak B1-02', description: '' },
    { id: 9, name: 'Kertas HVS A4 80gr', code: 'ATK-0001', category: 'ATK', stock: 25, unit: 'rim', location: 'Rak C1-01', description: '' },
    { id: 10, name: 'Pulpen Ballpoint Biru', code: 'ATK-0002', category: 'ATK', stock: 10, unit: 'lusin', location: 'Rak C1-02', description: '' },
    { id: 11, name: 'Helm Safety Putih', code: 'SF-0001', category: 'Safety', stock: 10, unit: 'pcs', location: 'Rak D1-01', description: '' },
    { id: 12, name: 'Sarung Tangan Karet', code: 'SF-0002', category: 'Safety', stock: 20, unit: 'pasang', location: 'Rak D1-02', description: '' },
    { id: 13, name: 'Oli Mesin SAE 40', code: 'PL-0001', category: 'Pelumas', stock: 40, unit: 'liter', location: 'Rak E1-01', description: '' },
    { id: 14, name: 'Grease Gemuk Putih', code: 'PL-0002', category: 'Pelumas', stock: 15, unit: 'kg', location: 'Rak E1-02', description: '' },
  ];
  let nextStockId = 15;
  let editingStockId = null;
  let currentStockFilter = '';
  let pendingImportFile = null;
  let pendingStockImage = '';

  let currentOrderId = null;
  let selectedOrderIds = new Set();

  function updateClock() {
    const now = new Date();
    document.getElementById('headerClock').textContent = now.toLocaleString('id-ID', { weekday:'long', year:'numeric', month:'long', day:'numeric', hour:'2-digit', minute:'2-digit' });
  }

  function updateStats() {
    document.getElementById('statWaiting').textContent = queueData.filter(q => q.status === 'waiting').length;
    document.getElementById('statProcessing').textContent = queueData.filter(q => q.status === 'processing').length;
    document.getElementById('queueBadge').textContent = queueData.filter(q => q.status !== 'done').length;
    document.getElementById('statDone').textContent = queueData.filter(q => q.status === 'done').length;
    document.getElementById('statItemsOut').textContent = historyData
      .filter(h => h.date === todayStr)
      .reduce((sum, h) => sum + h.items.reduce((s, i) => s + i.qty, 0), 0);
  }

  const QUEUE_PAGE_SIZE = 10;
  let currentQueuePage = 1;

  function renderQueueTable() {
    const tbody = document.getElementById('queueTableBody');
    const visibleIds = new Set(queueData.map(q => q.id));
    selectedOrderIds.forEach(id => { if (!visibleIds.has(id)) selectedOrderIds.delete(id); });

    const { totalPages, page } = window.renderPaginationUI({
      containerId: 'queuePagination', infoId: 'queuePageInfo',
      page: currentQueuePage, pageSize: QUEUE_PAGE_SIZE, totalItems: queueData.length,
      label: 'pesanan', onClickFn: 'Gudang.goToQueuePage',
    });
    currentQueuePage = page;
    const pageData = queueData.slice((page - 1) * QUEUE_PAGE_SIZE, page * QUEUE_PAGE_SIZE);

    tbody.innerHTML = pageData.map(q => {
      const statusMap = { waiting: ['status-waiting','Menunggu'], processing: ['status-processing','Diproses'], ready: ['status-ready','Siap Ambil'], done: ['status-done','Selesai'], revised: ['status-revised','Direvisi'] };
      const [cls, label] = statusMap[q.status] || ['status-waiting','Menunggu'];
      return `
        <tr class="table-row cursor-pointer" onclick="Gudang.openOrderModal('${q.id}')">
          <td class="px-5 py-4" onclick="event.stopPropagation()">
            <input type="checkbox" class="order-checkbox w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" data-id="${q.id}" onchange="Gudang.toggleSelectOrder('${q.id}', this.checked)" ${selectedOrderIds.has(q.id) ? 'checked' : ''} />
          </td>
          <td class="px-5 py-4">
            <div class="flex items-center gap-2.5">
              <div class="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
                <span class="text-primary font-bold text-xs">${q.nama.charAt(0)}</span>
              </div>
              <div>
                <p class="font-semibold text-gray-900 text-sm">${q.nama}</p>
                <p class="text-xs text-gray-400">${q.divisi}</p>
              </div>
            </div>
          </td>
          <td class="px-5 py-4 hidden sm:table-cell">
            <span class="text-sm text-gray-600">${q.tujuan}</span>
          </td>
          <td class="px-5 py-4 hidden md:table-cell">
            <span class="text-sm text-gray-600">${q.items.length} item</span>
          </td>
          <td class="px-5 py-4">
            <span class="status-badge ${cls}">${label}</span>
          </td>
          <td class="px-5 py-4">
            <div class="flex items-center gap-1.5" onclick="event.stopPropagation()">
              ${q.status === 'waiting' ? `<button onclick="Gudang.processOrder('${q.id}')" class="btn-primary text-white text-xs px-3 py-1.5 rounded-lg font-semibold">Proses</button>` : ''}
              ${q.status === 'processing' ? `<button onclick="Gudang.readyOrder('${q.id}')" class="btn-primary text-white text-xs px-3 py-1.5 rounded-lg font-semibold">Siap</button><button onclick="Gudang.openRevisiModal('${q.id}')" class="border border-gray-200 text-gray-600 text-xs px-3 py-1.5 rounded-lg font-semibold hover:bg-gray-50">Revisi</button>` : ''}
              ${q.status === 'ready' ? `<button onclick="Gudang.doneOrder('${q.id}')" class="btn-primary text-white text-xs px-3 py-1.5 rounded-lg font-semibold">Selesai</button>` : ''}
              ${q.status === 'done' ? `<span class="text-xs text-gray-400">✓ Selesai</span>` : ''}
            </div>
          </td>
        </tr>
      `;
    }).join('');
    document.getElementById('selectAllOrders').checked = pageData.length > 0 && pageData.every(q => selectedOrderIds.has(q.id));
    updateSelectedOrdersCount();
  }

  function goToQueuePage(p) { currentQueuePage = p; renderQueueTable(); }

  function updateSelectedOrdersCount() {
    const btn = document.getElementById('deleteSelectedOrdersBtn');
    document.getElementById('selectedOrdersCount').textContent = selectedOrderIds.size;
    btn.disabled = selectedOrderIds.size === 0;
  }

  function toggleSelectOrder(id, checked) {
    if (checked) selectedOrderIds.add(id); else selectedOrderIds.delete(id);
    const total = document.querySelectorAll('.order-checkbox').length;
    document.getElementById('selectAllOrders').checked = total > 0 && selectedOrderIds.size === total;
    updateSelectedOrdersCount();
  }

  function toggleSelectAllOrders(checked) {
    document.querySelectorAll('.order-checkbox').forEach(cb => {
      cb.checked = checked;
      if (checked) selectedOrderIds.add(cb.dataset.id); else selectedOrderIds.delete(cb.dataset.id);
    });
    updateSelectedOrdersCount();
  }

  function deleteSelectedOrders() {
    if (selectedOrderIds.size === 0) return;
    if (!confirm(`Hapus ${selectedOrderIds.size} pesanan terpilih dari Live Antrean?`)) return;
    queueData = queueData.filter(q => !selectedOrderIds.has(q.id));
    selectedOrderIds.clear();
    renderQueueTable();
    updateStats();
    saveOrders();
    showToast('Pesanan terpilih berhasil dihapus');
  }

  function resetOrdersData() {
    if (!confirm('Reset semua data pesanan? Semua antrean, riwayat, dan riwayat pesanan karyawan (termasuk yang tampil di halaman pemesanan) akan terhapus permanen. Lanjutkan?')) return;
    queueData = [];
    historyData = [];
    selectedOrderIds.clear();
    currentHistoryDetailKey = null;
    closeHistoryDetail();
    saveOrders();
    renderQueueTable();
    renderHistoryTable();
    updateStats();
    showToast('Semua data pesanan berhasil direset');
  }

  function groupHistoryByItem(list) {
    const groups = {};
    list.forEach(h => {
      (h.items || []).forEach(item => {
        const key = `${h.date}|${item.name}|${item.unit}`;
        if (!groups[key]) {
          groups[key] = { date: h.date, name: item.name, unit: item.unit, totalQty: 0, lastTime: h.time, contributors: [] };
        }
        groups[key].totalQty += item.qty;
        if (h.time > groups[key].lastTime) groups[key].lastTime = h.time;
        groups[key].contributors.push({ historyId: h.id, nama: h.nama, divisi: h.divisi, subDivisi: h.subDivisi || '-', jabatan: h.jabatan || '-', date: h.date, time: h.time, status: h.status, qty: item.qty, unit: item.unit });
      });
    });
    return Object.keys(groups).map(k => ({ key: k, ...groups[k] })).sort((a, b) => (a.date + a.lastTime < b.date + b.lastTime ? 1 : -1));
  }

  const HISTORY_PAGE_SIZE = 10;
  let currentHistoryPage = 1;

  function renderHistoryTable() {
    const tbody = document.getElementById('historyTableBody');
    const list = currentHistoryFilter ? historyData.filter(h => h.date === currentHistoryFilter) : historyData;
    const grouped = groupHistoryByItem(list);

    const { page } = window.renderPaginationUI({
      containerId: 'historyPagination', infoId: 'historyPageInfo',
      page: currentHistoryPage, pageSize: HISTORY_PAGE_SIZE, totalItems: grouped.length,
      label: 'barang', onClickFn: 'Gudang.goToHistoryPage',
    });
    currentHistoryPage = page;

    if (grouped.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" class="px-5 py-10 text-center text-sm text-gray-400">Belum ada barang keluar untuk tanggal ini</td></tr>`;
      return;
    }
    const pageData = grouped.slice((page - 1) * HISTORY_PAGE_SIZE, page * HISTORY_PAGE_SIZE);
    tbody.innerHTML = pageData.map(g => `
      <tr class="table-row cursor-pointer" onclick="Gudang.openHistoryDetail('${g.key}')">
        <td class="px-5 py-4"><span class="text-sm text-gray-600">${formatDate(g.date)}</span></td>
        <td class="px-5 py-4"><span class="text-sm text-gray-600">${g.lastTime}</span></td>
        <td class="px-5 py-4"><span class="text-sm font-semibold text-primary hover:underline">${g.name}</span></td>
        <td class="px-5 py-4"><span class="text-sm font-bold text-gray-800">${g.totalQty} ${g.unit}</span></td>
      </tr>
    `).join('');
  }

  function goToHistoryPage(p) { currentHistoryPage = p; renderHistoryTable(); }

  function formatDate(dateStr) {
    if (!dateStr) return '-';
    const [y, m, d] = dateStr.split('-');
    return `${d}/${m}/${y}`;
  }

  function filterHistory(date) {
    currentHistoryFilter = date;
    currentHistoryPage = 1;
    document.getElementById('historyDateFilter').value = date;
    renderHistoryTable();
  }

  function pickItemIcon(name) {
    const n = name.toLowerCase();
    if (n.includes('kertas') || n.includes('amplop')) return '📄';
    if (n.includes('pulpen') || n.includes('spidol')) return '✏️';
    if (n.includes('tinta')) return '🖨️';
    if (n.includes('helm') || n.includes('safety') || n.includes('masker') || n.includes('sarung') || n.includes('kacamata') || n.includes('sepatu')) return '⛑️';
    if (n.includes('oli') || n.includes('grease') || n.includes('pelumas') || n.includes('wd-40') || n.includes('cairan')) return '🛢️';
    if (n.includes('kabel') || n.includes('mcb') || n.includes('lampu') || n.includes('kontaktor') || n.includes('terminal')) return '🔌';
    if (n.includes('bearing') || n.includes('belt') || n.includes('baut') || n.includes('gasket') || n.includes('coupling') || n.includes('rantai') || n.includes('filter')) return '⚙️';
    return '📦';
  }

  function openHistoryDetail(key) {
    currentHistoryDetailKey = key;
    const list = currentHistoryFilter ? historyData.filter(h => h.date === currentHistoryFilter) : historyData;
    const grouped = groupHistoryByItem(list);
    const g = grouped.find(x => x.key === key);
    if (!g) return;
    document.getElementById('historyDetailIcon').textContent = pickItemIcon(g.name);
    document.getElementById('historyDetailTitle').textContent = g.name;
    document.getElementById('historyDetailSub').textContent = `Total ${g.totalQty} ${g.unit} keluar · ${g.contributors.length} karyawan · ${formatDate(g.date)}`;
    document.getElementById('historyDetailBody').innerHTML = g.contributors.map(c => `
      <tr class="table-row">
        <td class="px-4 py-3">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
              <span class="text-primary font-bold text-xs">${c.nama.charAt(0)}</span>
            </div>
            <span class="text-sm font-semibold text-gray-800">${c.nama}</span>
          </div>
        </td>
        <td class="px-4 py-3"><span class="text-sm text-gray-600">${c.jabatan}</span></td>
        <td class="px-4 py-3"><span class="text-sm text-gray-500">${c.divisi} / ${c.subDivisi}</span></td>
        <td class="px-4 py-3"><span class="text-sm text-gray-500">${formatDate(c.date)}</span></td>
        <td class="px-4 py-3"><span class="text-sm text-gray-500">${c.time}</span></td>
        <td class="px-4 py-3"><span class="text-sm font-bold text-gray-700">${c.qty} ${c.unit}</span></td>
        <td class="px-4 py-3"><span class="status-badge ${c.status === 'done' ? 'status-ready' : 'status-revised'}">${c.status === 'done' ? 'Selesai' : 'Direvisi'}</span></td>
        <td class="px-4 py-3">
          <button onclick="Gudang.deleteHistoryEntry('${c.historyId}')" class="text-xs border border-red-200 text-red-500 px-2.5 py-1.5 rounded-lg hover:bg-red-50 font-medium">Hapus</button>
        </td>
      </tr>
    `).join('');
    document.getElementById('historyDetailModal').classList.remove('hidden');
    document.getElementById('historyDetailModal').classList.add('flex');
  }

  function closeHistoryDetail() {
    document.getElementById('historyDetailModal').classList.add('hidden');
    document.getElementById('historyDetailModal').classList.remove('flex');
  }

  function deleteHistoryEntry(historyId) {
    if (!confirm('Hapus pesanan ini dari riwayat?')) return;
    historyData = historyData.filter(h => h.id !== historyId);
    renderHistoryTable();
    updateStats();
    showToast('Riwayat berhasil dihapus');
    if (currentHistoryDetailKey) {
      const list = currentHistoryFilter ? historyData.filter(h => h.date === currentHistoryFilter) : historyData;
      const grouped = groupHistoryByItem(list);
      const stillExists = grouped.find(x => x.key === currentHistoryDetailKey);
      if (stillExists) openHistoryDetail(currentHistoryDetailKey);
      else closeHistoryDetail();
    }
  }

  const STOCK_PAGE_SIZE = 10;
  let currentStockPage = 1;
  let currentStockView = 'list';
  let selectedStockIds = new Set();

  function stockThumb(s, sizeClass) {
    return s.image
      ? `<img src="${s.image}" class="${sizeClass} rounded-lg object-cover border border-gray-200" />`
      : `<div class="${sizeClass} rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-300"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg></div>`;
  }

  function stockStatusBadge(s) {
    return s.stock === 0 ? '<span class="status-badge status-waiting">Habis</span>' : s.stock <= 5 ? '<span class="status-badge" style="background:#fef3c7;color:#92400e;">Menipis</span>' : '<span class="status-badge status-ready">Tersedia</span>';
  }

  function setStockView(view) {
    currentStockView = view;
    document.getElementById('stockListView').classList.toggle('hidden', view !== 'list');
    document.getElementById('stockGridView').classList.toggle('hidden', view !== 'grid');
    document.getElementById('deleteSelectedStockBtn').classList.toggle('hidden', view !== 'list');
    document.getElementById('stockViewListBtn').className = `text-xs px-3 py-1.5 font-semibold ${view === 'list' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-50'}`;
    document.getElementById('stockViewGridBtn').className = `text-xs px-3 py-1.5 font-semibold ${view === 'grid' ? 'bg-primary text-white' : 'text-gray-500 hover:bg-gray-50'}`;
    renderStockTable();
  }

  function renderStockTable(filter = currentStockFilter) {
    currentStockFilter = filter;
    const q = filter.toLowerCase();
    const filtered = stockData.filter(s => s.name.toLowerCase().includes(q) || (s.code || '').toLowerCase().includes(q));

    const { page } = window.renderPaginationUI({
      containerId: 'stockPagination', infoId: 'stockPageInfo',
      page: currentStockPage, pageSize: STOCK_PAGE_SIZE, totalItems: filtered.length,
      label: 'barang', onClickFn: 'Gudang.goToStockPage',
    });
    currentStockPage = page;
    const pageData = filtered.slice((page - 1) * STOCK_PAGE_SIZE, page * STOCK_PAGE_SIZE);

    if (currentStockView === 'list') {
      const tbody = document.getElementById('stockTableBody');
      tbody.innerHTML = pageData.map(s => {
        const stockClass = s.stock === 0 ? 'text-red-600 font-bold' : s.stock <= 5 ? 'text-orange-500 font-bold' : 'text-gray-900';
        return `
        <tr class="table-row">
          <td class="px-5 py-4" onclick="event.stopPropagation()">
            <input type="checkbox" class="stock-checkbox w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" data-id="${s.id}" onchange="Gudang.toggleSelectStock(${s.id}, this.checked)" ${selectedStockIds.has(s.id) ? 'checked' : ''} />
          </td>
          <td class="px-5 py-4">${stockThumb(s, 'w-11 h-11')}</td>
          <td class="px-5 py-4"><span class="text-sm font-semibold text-gray-800">${s.name}</span></td>
          <td class="px-5 py-4 hidden md:table-cell"><span class="text-xs font-mono text-gray-500">${s.code || '-'}</span></td>
          <td class="px-5 py-4 hidden sm:table-cell"><span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">${s.category}</span></td>
          <td class="px-5 py-4"><span class="text-sm ${stockClass}">${s.stock}</span></td>
          <td class="px-5 py-4"><span class="text-sm text-gray-500">${s.unit}</span></td>
          <td class="px-5 py-4 hidden lg:table-cell"><span class="text-sm text-gray-500">${s.location || '-'}</span></td>
          <td class="px-5 py-4">${stockStatusBadge(s)}</td>
          <td class="px-5 py-4">
            <div class="flex items-center gap-1.5">
              <button onclick="Gudang.openEditStockModal(${s.id})" class="text-xs border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg hover:bg-gray-50 font-medium">Edit</button>
              <button onclick="Gudang.deleteStockItem(${s.id})" class="text-xs border border-red-200 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-50 font-medium">Hapus</button>
            </div>
          </td>
        </tr>
      `;
      }).join('');
      document.getElementById('selectAllStock').checked = pageData.length > 0 && pageData.every(s => selectedStockIds.has(s.id));
      updateSelectedStockCount();
    } else {
      const grid = document.getElementById('stockGridView');
      grid.innerHTML = pageData.map(s => `
        <div class="bg-white rounded-2xl border border-gray-100 p-4 card-hover">
          <div class="mb-3">${stockThumb(s, 'w-full h-24')}</div>
          <h3 class="font-semibold text-gray-900 text-sm leading-tight mb-1 truncate" title="${s.name}">${s.name}</h3>
          <p class="text-xs text-gray-400 mb-2 font-mono">${s.code || '-'}</p>
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">${s.category}</span>
            ${stockStatusBadge(s)}
          </div>
          <p class="text-sm font-bold text-gray-800 mb-3">${s.stock} <span class="font-normal text-gray-400 text-xs">${s.unit}</span></p>
          <button onclick="Gudang.openEditStockModal(${s.id})" class="w-full text-xs border border-gray-200 text-gray-600 py-2 rounded-xl hover:bg-gray-50 font-medium">Edit</button>
        </div>
      `).join('');
    }
  }

  function updateSelectedStockCount() {
    const btn = document.getElementById('deleteSelectedStockBtn');
    document.getElementById('selectedStockCount').textContent = selectedStockIds.size;
    btn.disabled = selectedStockIds.size === 0;
  }

  function toggleSelectStock(id, checked) {
    if (checked) selectedStockIds.add(id); else selectedStockIds.delete(id);
    const total = document.querySelectorAll('.stock-checkbox').length;
    document.getElementById('selectAllStock').checked = total > 0 && selectedStockIds.size === total;
    updateSelectedStockCount();
  }

  function toggleSelectAllStock(checked) {
    document.querySelectorAll('.stock-checkbox').forEach(cb => {
      cb.checked = checked;
      const id = parseInt(cb.dataset.id, 10);
      if (checked) selectedStockIds.add(id); else selectedStockIds.delete(id);
    });
    updateSelectedStockCount();
  }

  function deleteSelectedStock() {
    if (selectedStockIds.size === 0) return;
    if (!confirm(`Hapus ${selectedStockIds.size} barang terpilih dari stok?`)) return;
    stockData = stockData.filter(s => !selectedStockIds.has(s.id));
    selectedStockIds.clear();
    saveStockData();
    renderStockTable();
    showToast('Barang terpilih berhasil dihapus');
  }

  function filterStock(val) { currentStockPage = 1; renderStockTable(val); }
  function goToStockPage(p) { currentStockPage = p; renderStockTable(); }

  function setStockImagePreview(src) {
    const img = document.getElementById('stockFormImagePreview');
    const placeholder = document.getElementById('stockFormImagePlaceholder');
    if (src) {
      img.src = src;
      img.classList.remove('hidden');
      placeholder.classList.add('hidden');
    } else {
      img.src = '';
      img.classList.add('hidden');
      placeholder.classList.remove('hidden');
    }
  }

  function openAddStockModal() {
    editingStockId = null;
    pendingStockImage = '';
    document.getElementById('stockModalTitle').textContent = 'Tambah Barang';
    document.getElementById('stockFormNama').value = '';
    document.getElementById('stockFormKode').value = '';
    document.getElementById('stockFormKategori').value = 'Sparepart';
    document.getElementById('stockFormSatuan').value = '';
    document.getElementById('stockFormJumlah').value = '';
    document.getElementById('stockFormLokasi').value = '';
    document.getElementById('stockFormDeskripsi').value = '';
    document.getElementById('stockFormImageInput').value = '';
    setStockImagePreview('');
    const modal = document.getElementById('stockItemModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function openEditStockModal(id) {
    const item = stockData.find(s => s.id === id);
    if (!item) return;
    editingStockId = id;
    pendingStockImage = item.image || '';
    document.getElementById('stockModalTitle').textContent = 'Edit Barang';
    document.getElementById('stockFormNama').value = item.name;
    document.getElementById('stockFormKode').value = item.code || '';
    document.getElementById('stockFormKategori').value = item.category;
    document.getElementById('stockFormSatuan').value = item.unit;
    document.getElementById('stockFormJumlah').value = item.stock;
    document.getElementById('stockFormLokasi').value = item.location || '';
    document.getElementById('stockFormDeskripsi').value = item.description || '';
    document.getElementById('stockFormImageInput').value = '';
    setStockImagePreview(item.image || '');
    const modal = document.getElementById('stockItemModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeStockModal() {
    const modal = document.getElementById('stockItemModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function handleStockImageChange(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      pendingStockImage = e.target.result;
      setStockImagePreview(pendingStockImage);
    };
    reader.readAsDataURL(file);
  }

  function removeStockImage() {
    pendingStockImage = '';
    document.getElementById('stockFormImageInput').value = '';
    setStockImagePreview('');
  }

  function saveStockItem() {
    const name = document.getElementById('stockFormNama').value.trim();
    const code = document.getElementById('stockFormKode').value.trim();
    const category = document.getElementById('stockFormKategori').value;
    const unit = document.getElementById('stockFormSatuan').value.trim();
    const stock = parseInt(document.getElementById('stockFormJumlah').value, 10);
    const location = document.getElementById('stockFormLokasi').value.trim();
    const description = document.getElementById('stockFormDeskripsi').value.trim();
    if (!name || !code || !unit || isNaN(stock) || stock < 0) {
      showToast('Lengkapi semua field wajib (bertanda *) dengan benar!');
      return;
    }
    if (editingStockId) {
      const item = stockData.find(s => s.id === editingStockId);
      Object.assign(item, { name, code, category, unit, stock, location, description, image: pendingStockImage });
      showToast('Barang berhasil diperbarui!');
    } else {
      stockData.push({ id: nextStockId++, name, code, category, unit, stock, location, description, image: pendingStockImage });
      showToast('Barang baru ditambahkan!');
    }
    saveStockData();
    closeStockModal();
    renderStockTable();
  }

  function deleteStockItem(id) {
    const item = stockData.find(s => s.id === id);
    if (!item) return;
    if (confirm(`Hapus "${item.name}" dari stok gudang?`)) {
      stockData = stockData.filter(s => s.id !== id);
      selectedStockIds.delete(id);
      saveStockData();
      renderStockTable();
      showToast('Barang dihapus dari stok');
    }
  }

  const IMPORT_COLUMNS = ['nama barang', 'kode barang', 'kategori', 'stok', 'satuan', 'lokasi', 'deskripsi'];

  function downloadStockTemplate() {
    const header = ['Nama Barang', 'Kode Barang', 'Kategori', 'Stok', 'Satuan', 'Lokasi', 'Deskripsi'];
    const example = ['Kertas HVS A4 80gr', 'ATK-0003', 'ATK', 25, 'rim', 'Rak C1-03', 'Kertas putih 80gsm'];
    const ws = XLSX.utils.aoa_to_sheet([header, example]);
    ws['!cols'] = header.map(() => ({ wch: 20 }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template Stok');
    XLSX.writeFile(wb, 'template-import-stok-barang.xlsx');
  }

  function openImportModal() {
    pendingImportFile = null;
    document.getElementById('importFileInput').value = '';
    document.getElementById('importFileLabel').textContent = 'Klik untuk pilih file Excel (.xlsx / .xls)';
    document.getElementById('importError').classList.add('hidden');
    const modal = document.getElementById('importStockModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeImportModal() {
    const modal = document.getElementById('importStockModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function handleImportFileChange(input) {
    const file = input.files && input.files[0];
    pendingImportFile = file || null;
    document.getElementById('importFileLabel').textContent = file ? file.name : 'Klik untuk pilih file Excel (.xlsx / .xls)';
    document.getElementById('importError').classList.add('hidden');
  }

  function submitImport() {
    const errorEl = document.getElementById('importError');
    if (!pendingImportFile) {
      errorEl.textContent = 'Pilih file Excel terlebih dahulu.';
      errorEl.classList.remove('hidden');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(e.target.result, { type: 'array' });
        const sheet = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(sheet, { defval: '' });
        if (!rows.length) {
          errorEl.textContent = 'File kosong atau tidak berisi data.';
          errorEl.classList.remove('hidden');
          return;
        }
        const keyMap = {};
        Object.keys(rows[0]).forEach(k => { keyMap[k.trim().toLowerCase()] = k; });
        const missing = IMPORT_COLUMNS.filter(c => !(c in keyMap));
        if (missing.length) {
          errorEl.textContent = `Kolom tidak ditemukan: ${missing.join(', ')}. Gunakan template yang disediakan.`;
          errorEl.classList.remove('hidden');
          return;
        }
        const parsed = [];
        for (let i = 0; i < rows.length; i++) {
          const row = rows[i];
          const name = String(row[keyMap['nama barang']]).trim();
          const code = String(row[keyMap['kode barang']]).trim();
          const category = String(row[keyMap['kategori']]).trim();
          const stock = parseInt(row[keyMap['stok']], 10);
          const unit = String(row[keyMap['satuan']]).trim();
          const location = String(row[keyMap['lokasi']] || '').trim();
          const description = String(row[keyMap['deskripsi']] || '').trim();
          if (!name || !code || !category || !unit || isNaN(stock) || stock < 0) {
            errorEl.textContent = `Baris ${i + 2} tidak valid — pastikan nama, kode, kategori, satuan terisi dan stok berupa angka.`;
            errorEl.classList.remove('hidden');
            return;
          }
          parsed.push({ name, code, category, stock, unit, location, description });
        }
        parsed.forEach(p => {
          const existing = stockData.find(s => s.code.toLowerCase() === p.code.toLowerCase() || s.name.toLowerCase() === p.name.toLowerCase());
          if (existing) {
            Object.assign(existing, p);
          } else {
            stockData.push({ id: nextStockId++, ...p });
          }
        });
        saveStockData();
        closeImportModal();
        renderStockTable();
        showToast(`${parsed.length} barang berhasil diimport!`);
      } catch (err) {
        errorEl.textContent = 'Gagal membaca file. Pastikan formatnya .xlsx/.xls dan sesuai template.';
        errorEl.classList.remove('hidden');
      }
    };
    reader.readAsArrayBuffer(pendingImportFile);
  }

  function showTab(tab, skipUrlUpdate) {
    ['antrean','riwayat','stok'].forEach(t => {
      document.getElementById(`tab-${t}`).classList.add('hidden');
      document.getElementById(`nav-${t}`).classList.remove('active');
    });
    document.getElementById(`tab-${tab}`).classList.remove('hidden');
    document.getElementById(`nav-${tab}`).classList.add('active');
    if (!skipUrlUpdate) {
      const params = new URLSearchParams(location.search);
      params.set('tab', tab);
      history.replaceState(null, '', `${location.pathname}?${params.toString()}`);
    }
  }

  function processOrder(id) {
    const order = queueData.find(q => q.id === id);
    if (order) { order.status = 'processing'; renderQueueTable(); updateStats(); saveOrders(); showToast(`Order ${order.nama} sedang diproses`); }
  }

  function readyOrder(id) {
    const order = queueData.find(q => q.id === id);
    if (order) { order.status = 'ready'; renderQueueTable(); updateStats(); saveOrders(); showToast(`Order ${order.nama} siap diambil!`); }
  }

  function doneOrder(id) {
    const order = queueData.find(q => q.id === id);
    if (order) {
      order.status = 'done';
      historyData.unshift({ id: order.id, nama: order.nama, divisi: order.divisi, subDivisi: order.subDivisi || '-', jabatan: order.jabatan || '-', items: order.items, time: new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}), date: todayStr, status: 'done' });
      renderQueueTable(); renderHistoryTable(); updateStats(); saveOrders();
      showToast(`Order ${order.nama} selesai!`);
    }
  }

  function openOrderModal(id) {
    const order = queueData.find(q => q.id === id);
    if (!order) return;
    currentOrderId = id;
    document.getElementById('orderModalContent').innerHTML = `
      <div class="space-y-4">
        <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
          <div class="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center">
            <span class="text-primary font-bold">${order.nama.charAt(0)}</span>
          </div>
          <div>
            <p class="font-bold text-gray-900">${order.nama}</p>
            <p class="text-xs text-gray-400">${order.divisi} · ${order.tujuan}</p>
          </div>
          <div class="ml-auto text-right">
            <p class="font-bold text-primary text-sm font-mono">${order.id}</p>
            <p class="text-xs text-gray-400">${order.time}</p>
          </div>
        </div>
        <div>
          <p class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Item Dipesan</p>
          <div class="space-y-2">
            ${order.items.map(item => `
              <div class="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span class="text-sm font-medium text-gray-800">${item.name}</span>
                <span class="text-sm font-bold text-primary">${item.qty} ${item.unit}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="text-xs text-gray-400">Order ID: <span class="font-mono text-primary">${order.id}</span></div>
      </div>
    `;
    document.getElementById('orderModalActions').innerHTML = `
      ${order.status === 'waiting' ? `<button onclick="Gudang.processOrder('${id}');Gudang.closeOrderModal()" class="flex-1 btn-primary text-white font-semibold py-2.5 rounded-xl text-sm">Proses Order</button>` : ''}
      ${order.status === 'processing' ? `<button onclick="Gudang.openRevisiModal('${id}');Gudang.closeOrderModal()" class="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50">Revisi</button><button onclick="Gudang.readyOrder('${id}');Gudang.closeOrderModal()" class="flex-1 btn-primary text-white font-semibold py-2.5 rounded-xl text-sm">Tandai Siap</button>` : ''}
      ${order.status === 'ready' ? `<button onclick="Gudang.doneOrder('${id}');Gudang.closeOrderModal()" class="flex-1 btn-primary text-white font-semibold py-2.5 rounded-xl text-sm">Selesaikan</button>` : ''}
      <button onclick="Gudang.closeOrderModal()" class="flex-1 border border-gray-200 text-gray-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-gray-50">Tutup</button>
    `;
    document.getElementById('orderModal').classList.remove('hidden');
    document.getElementById('orderModal').classList.add('flex');
  }

  function closeOrderModal() {
    document.getElementById('orderModal').classList.add('hidden');
    document.getElementById('orderModal').classList.remove('flex');
  }

  function openRevisiModal(id) {
    const order = queueData.find(q => q.id === id);
    if (!order) return;
    sessionStorage.setItem('revisiTarget', JSON.stringify({
      orderId: order.id,
      items: order.items,
      nama: order.nama,
      divisi: order.divisi,
      tujuan: order.tujuan,
    }));
    window.location.href = 'index.html?mode=catalog&revisi=1';
  }

  function applyRevisiResult() {
    const raw = sessionStorage.getItem('revisiResult');
    if (!raw) return;
    sessionStorage.removeItem('revisiResult');
    let result;
    try { result = JSON.parse(raw); } catch (e) { return; }
    const order = queueData.find(q => q.id === result.orderId);
    if (!order) return;
    order.items = result.items;
    order.status = 'processing';
    renderQueueTable();
    updateStats();
    saveOrders();
    showToast(`Revisi order ${order.nama} tersimpan — status tetap Diproses`);
  }

  function refreshQueue() { renderQueueTable(); showToast('Antrean diperbarui'); }

  function loadOrders() {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (raw) {
      try {
        queueData = JSON.parse(raw);
        return;
      } catch (e) { /* fall through to seed */ }
    }
    localStorage.setItem(ORDERS_KEY, JSON.stringify(queueData));
  }

  function loadStockData() {
    const raw = localStorage.getItem(STOCK_KEY);
    if (raw) {
      try {
        stockData = JSON.parse(raw);
        nextStockId = stockData.reduce((max, s) => Math.max(max, s.id || 0), 0) + 1;
        return;
      } catch (e) { /* fall through to seed */ }
    }
    localStorage.setItem(STOCK_KEY, JSON.stringify(stockData));
  }

  function saveStockData() {
    localStorage.setItem(STOCK_KEY, JSON.stringify(stockData));
  }

  function saveOrders() {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(queueData));
  }

  function handleOrdersStorageChange(e) {
    if (e.key !== ORDERS_KEY || !e.newValue) return;
    let updated;
    try { updated = JSON.parse(e.newValue); } catch (err) { return; }
    queueData = updated;
    renderQueueTable();
    renderHistoryTable();
    updateStats();
  }

  function showToast(msg) {
    const existing = document.getElementById('toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-semibold shadow-lg bg-gray-900 text-white';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  let initialized = false;
  let clockTimer = null;
  function init() {
    if (initialized) return;
    initialized = true;
    loadOrders();
    loadStockData();
    document.getElementById('historyDateFilter').value = todayStr;
    renderQueueTable();
    renderHistoryTable();
    renderStockTable();
    applyRevisiResult();
    updateStats();
    updateClock();
    clockTimer = setInterval(updateClock, 1000);
    window.addEventListener('storage', handleOrdersStorageChange);

    const requestedTab = new URLSearchParams(location.search).get('tab');
    if (['antrean', 'riwayat', 'stok'].includes(requestedTab)) {
      showTab(requestedTab, true);
    }
  }

  return { showTab, filterStock, goToStockPage, setStockView, toggleSelectStock, toggleSelectAllStock, deleteSelectedStock, processOrder, readyOrder, doneOrder, openOrderModal, closeOrderModal, openRevisiModal, refreshQueue, toggleSelectOrder, toggleSelectAllOrders, deleteSelectedOrders, goToQueuePage, resetOrdersData, filterHistory, goToHistoryPage, openHistoryDetail, closeHistoryDetail, deleteHistoryEntry, openAddStockModal, openEditStockModal, closeStockModal, handleStockImageChange, removeStockImage, saveStockItem, deleteStockItem, downloadStockTemplate, openImportModal, closeImportModal, handleImportFileChange, submitImport, init };
})();
