const Queue = (function() {
  const ORDERS_KEY = 'triputra_orders';

  const STATUS_STEPS = { waiting: 1, processing: 2, ready: 3, done: 4 };
  const STATUS_LABELS = { waiting: 'Menunggu', processing: 'Diproses', ready: 'Siap Diambil', done: 'Selesai' };
  const STATUS_MESSAGES = {
    waiting: { msg: '⏳ Pesanan Anda sedang menunggu konfirmasi dari petugas gudang.', detail: 'Mohon tunggu, petugas akan segera memproses.' },
    processing: { msg: '📦 Pesanan Anda sedang diproses oleh petugas gudang.', detail: 'Barang sedang disiapkan.' },
    ready: { msg: '🎉 Pesanan Anda siap diambil! Tunjukkan tiket ini ke petugas.', detail: 'Silakan menuju loket pengambilan barang.' },
    done: { msg: '✅ Pesanan Anda sudah selesai diambil. Terima kasih!', detail: 'Sampai jumpa di pesanan berikutnya.' },
  };

  let orderData = {};
  let pollTimer = null;
  let lastStatus = null;

  function applyStatus(status) {
    if (status === lastStatus) return;
    lastStatus = status;
    const step = STATUS_STEPS[status] || 1;
    updateProgressSteps(step);
    document.getElementById('statusText').textContent = STATUS_LABELS[status] || 'Menunggu';
    const info = STATUS_MESSAGES[status] || STATUS_MESSAGES.waiting;
    document.getElementById('statusMessage').textContent = info.msg;
    document.getElementById('statusDetail').textContent = info.detail;
  }

  function updateProgressSteps(activeStep) {
    for (let i = 1; i <= 4; i++) {
      const el = document.getElementById(`step${i}`);
      const line = document.getElementById(`line${i}`);
      el.classList.remove('active', 'done');
      if (line) line.classList.remove('done');
      if (i < activeStep) { el.classList.add('done'); if (line) line.classList.add('done'); }
      else if (i === activeStep) { el.classList.add('active'); }
    }
  }

  function pollStatus() {
    if (!orderData.orderId) return;
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return;
    let orders;
    try { orders = JSON.parse(raw); } catch (e) { return; }
    const found = orders.find(o => o.id === orderData.orderId);
    if (found) applyStatus(found.status);
  }

  function loadOrderFromStorage(orderId) {
    const raw = localStorage.getItem(ORDERS_KEY);
    if (!raw) return null;
    let orders;
    try { orders = JSON.parse(raw); } catch (e) { return null; }
    const found = orders.find(o => o.id === orderId);
    if (!found) return null;
    return {
      nama: found.nama,
      divisi: found.divisi,
      tujuan: found.tujuan,
      orderId: found.id,
      orderTime: found.createdAt || null,
      items: (found.items || []).map(i => ({ ...i, icon: i.icon || '📦' })),
    };
  }

  function newOrder() {
    const divisi = orderData.divisi || JSON.parse(sessionStorage.getItem('userSession') || '{}').divisi || '';
    const target = divisi ? `index.html?mode=loket&divisi=${encodeURIComponent(divisi)}` : 'index.html';
    window.location.href = target;
  }

  let initialized = false;
  function init() {
    if (initialized) return;
    initialized = true;

    const params = new URLSearchParams(location.search);
    const orderIdParam = params.get('order');
    const isHistoryView = !!orderIdParam;
    if (isHistoryView) {
      orderData = loadOrderFromStorage(orderIdParam) || {};
    } else {
      orderData = JSON.parse(sessionStorage.getItem('orderData') || '{}');
    }

    if (isHistoryView) {
      document.getElementById('historyViewBanner').classList.remove('hidden');
      document.getElementById('ticketLabel').textContent = 'Riwayat Pesanan';
      document.getElementById('ticketCard').classList.add('ticket-card-history');
    } else {
      document.getElementById('freshOrderBanner').classList.remove('hidden');
      document.getElementById('ticketLabel').textContent = 'Tiket Antrean';
    }

    if (orderData.orderId) {
      document.getElementById('ticketNama').textContent = orderData.nama || '-';
      document.getElementById('ticketDivisi').textContent = orderData.divisi || '-';
      document.getElementById('ticketTujuan').textContent = orderData.tujuan || '-';
      document.getElementById('ticketOrderId').textContent = orderData.orderId || '-';
      document.getElementById('ticketTime').textContent = orderData.orderTime ? new Date(orderData.orderTime).toLocaleString('id-ID') : '-';

      const items = orderData.items || [];
      document.getElementById('ticketItemCount').textContent = items.length;
      document.getElementById('ticketItems').innerHTML = items.map(i =>
        `<div class="flex justify-between text-xs"><span class="text-gray-600">${i.icon} ${i.name}</span><span class="font-semibold text-gray-800">${i.qty} ${i.unit}</span></div>`
      ).join('');
    } else {
      document.getElementById('ticketNama').textContent = 'Demo User';
      document.getElementById('ticketDivisi').textContent = 'Maintenance';
      document.getElementById('ticketTujuan').textContent = 'Kebutuhan Kantor (ATK)';
      document.getElementById('ticketOrderId').textContent = 'ORD-DEMO01';
      document.getElementById('ticketTime').textContent = new Date().toLocaleString('id-ID');
      document.getElementById('ticketItemCount').textContent = '3';
      document.getElementById('ticketItems').innerHTML = `
        <div class="flex justify-between text-xs"><span class="text-gray-600">⚙️ Bearing SKF 6205</span><span class="font-semibold">2 pcs</span></div>
        <div class="flex justify-between text-xs"><span class="text-gray-600">🔗 V-Belt A-42</span><span class="font-semibold">1 pcs</span></div>
        <div class="flex justify-between text-xs"><span class="text-gray-600">🛢️ Oli Mesin SAE 40</span><span class="font-semibold">5 liter</span></div>
      `;
    }

    applyStatus('waiting');
    pollStatus();
    pollTimer = setInterval(pollStatus, 3000);
  }

  return { newOrder, init };
})();
