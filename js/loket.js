const Loket = (function() {
  const divisionConfig = {
    SPINNING: {
      label: 'Divisi SPINNING', sub: 'Departemen Produksi Benang',
      badgeClass: 'badge-spinning', bannerClass: 'divisi-banner-spinning',
      iconBg: 'linear-gradient(135deg,#00C853,#00897B)', iconLetter: 'S', titleColor: '#1B5E20',
    },
    DENIM: {
      label: 'Divisi DENIM', sub: 'Departemen Produksi Kain Denim',
      badgeClass: 'badge-denim', bannerClass: 'divisi-banner-denim',
      iconBg: 'linear-gradient(135deg,#1565C0,#0D47A1)', iconLetter: 'D', titleColor: '#0D47A1',
    },
    UMUM: {
      label: 'Divisi UMUM', sub: 'Departemen Administrasi & Umum',
      badgeClass: 'badge-umum', bannerClass: 'divisi-banner-umum',
      iconBg: 'linear-gradient(135deg,#F57F17,#E65100)', iconLetter: 'U', titleColor: '#E65100',
    },
  };

  const hrData = [
    { nama: 'Ahmad Fauzi',       nik: 'TRP-S001', divisi: 'SPINNING', subDivisi: 'Spinning',   jabatan: 'Teknisi Senior Spinning',    shift: 'Pagi' },
    { nama: 'Budi Santoso',      nik: 'TRP-S002', divisi: 'SPINNING', subDivisi: 'Ring Frame', jabatan: 'Operator Ring Frame',        shift: 'Siang' },
    { nama: 'Gunawan Setiawan',  nik: 'TRP-S003', divisi: 'SPINNING', subDivisi: 'Elektrikal', jabatan: 'Teknisi Listrik Spinning',   shift: 'Malam' },
    { nama: 'Hendra Kusuma',     nik: 'TRP-S004', divisi: 'SPINNING', subDivisi: 'Produksi',   jabatan: 'Supervisor Produksi',        shift: 'Pagi' },
    { nama: 'Lukman Hakim',      nik: 'TRP-S005', divisi: 'SPINNING', subDivisi: 'Mekanik',    jabatan: 'Mekanik Mesin Spinning',     shift: 'Siang' },
    { nama: 'Nugroho Adi',       nik: 'TRP-S006', divisi: 'SPINNING', subDivisi: 'Produksi',   jabatan: 'Operator Mesin',             shift: 'Malam' },
    { nama: 'Rudi Hartono',      nik: 'TRP-S007', divisi: 'SPINNING', subDivisi: 'Produksi',   jabatan: 'Kepala Regu Spinning',       shift: 'Pagi' },
    { nama: 'Citra Dewi',        nik: 'TRP-D001', divisi: 'DENIM',    subDivisi: 'Weaving',    jabatan: 'Operator Weaving',           shift: 'Pagi' },
    { nama: 'Dian Pratama',      nik: 'TRP-D002', divisi: 'DENIM',    subDivisi: 'QC',         jabatan: 'Inspector QC Denim',         shift: 'Pagi' },
    { nama: 'Eko Wahyudi',       nik: 'TRP-D003', divisi: 'DENIM',    subDivisi: 'Dyeing',     jabatan: 'Teknisi Dyeing',             shift: 'Siang' },
    { nama: 'Kartini Rahayu',    nik: 'TRP-D004', divisi: 'DENIM',    subDivisi: 'Pengadaan',  jabatan: 'Staff Pengadaan Denim',      shift: 'Pagi' },
    { nama: 'Oktavia Putri',     nik: 'TRP-D005', divisi: 'DENIM',    subDivisi: 'QC',         jabatan: 'Staff QC Denim',             shift: 'Pagi' },
    { nama: 'Sari Wulandari',    nik: 'TRP-D006', divisi: 'DENIM',    subDivisi: 'Weaving',    jabatan: 'Supervisor Weaving',         shift: 'Pagi' },
    { nama: 'Teguh Prasetyo',    nik: 'TRP-D007', divisi: 'DENIM',    subDivisi: 'Mekanik',    jabatan: 'Mekanik Mesin Denim',        shift: 'Malam' },
    { nama: 'Fitri Handayani',   nik: 'TRP-U001', divisi: 'UMUM',     subDivisi: 'HR',         jabatan: 'HR Officer',                 shift: 'Pagi' },
    { nama: 'Indah Permata',     nik: 'TRP-U002', divisi: 'UMUM',     subDivisi: 'Finance',    jabatan: 'Akuntan',                    shift: 'Pagi' },
    { nama: 'Joko Susilo',       nik: 'TRP-U003', divisi: 'UMUM',     subDivisi: 'IT',         jabatan: 'IT Support',                 shift: 'Pagi' },
    { nama: 'Maya Sari',         nik: 'TRP-U004', divisi: 'UMUM',     subDivisi: 'Sekretariat',jabatan: 'Sekretaris',                 shift: 'Pagi' },
    { nama: 'Putri Anggraini',   nik: 'TRP-U005', divisi: 'UMUM',     subDivisi: 'Administrasi',jabatan: 'Staff Administrasi',        shift: 'Pagi' },
    { nama: 'Wahyu Nugroho',     nik: 'TRP-U006', divisi: 'UMUM',     subDivisi: 'Gudang',     jabatan: 'Kepala Gudang ATK',          shift: 'Pagi' },
    { nama: 'Yuni Astuti',       nik: 'TRP-U007', divisi: 'UMUM',     subDivisi: 'Umum',       jabatan: 'Staff Umum',                 shift: 'Pagi' },
  ];

  let selectedEmployee = null;
  let presetDivisi = null;

  function applyDivisionPreset(divisi) {
    const cfg = divisionConfig[divisi];
    if (!cfg) return;

    const banner = document.getElementById('divisionBanner');
    banner.className = `mb-4 rounded-xl px-4 py-3 flex items-center gap-3 ${cfg.bannerClass}`;
    banner.classList.remove('hidden');

    const icon = document.getElementById('divisionBannerIcon');
    icon.style.background = cfg.iconBg;
    icon.textContent = cfg.iconLetter;

    document.getElementById('divisionBannerTitle').style.color = cfg.titleColor;
    document.getElementById('divisionBannerTitle').textContent = cfg.label;
    document.getElementById('divisionBannerSub').textContent = cfg.sub;

    const divisiInput = document.getElementById('divisiInput');
    divisiInput.value = divisi;
    divisiInput.classList.add('divisi-preset');

    const badge = document.getElementById('divisiPresetBadge');
    badge.className = `ml-2 text-xs font-semibold px-2 py-0.5 rounded-full ${cfg.badgeClass}`;
    badge.textContent = 'Preset';
    badge.classList.remove('hidden');

    document.getElementById('divisiPresetNote').classList.remove('hidden');
    document.getElementById('namaInput').placeholder = `Ketik nama karyawan ${divisi}...`;
  }

  function handleNamaInput(val) {
    const dropdown = document.getElementById('namaDropdown');
    const hint = document.getElementById('namaHint');
    hint.classList.add('hidden');
    if (val.length < 2) { dropdown.classList.add('hidden'); return; }

    let filtered = hrData.filter(e => e.nama.toLowerCase().includes(val.toLowerCase()));
    if (presetDivisi) {
      filtered = filtered.filter(e => e.divisi === presetDivisi);
    }

    if (filtered.length === 0) { dropdown.classList.add('hidden'); return; }

    dropdown.innerHTML = filtered.map(e => {
      const cfg = divisionConfig[e.divisi] || {};
      return `
        <div class="autocomplete-item px-4 py-3 cursor-pointer border-b border-gray-50 last:border-0" onmousedown="event.preventDefault()" onclick="Loket.selectEmployee('${e.nik}')">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
              <span class="text-primary font-bold text-xs">${e.nama.charAt(0)}</span>
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm font-semibold text-gray-800">${e.nama}</p>
              <p class="text-xs text-gray-400 truncate">${e.jabatan}</p>
            </div>
            <span class="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${cfg.badgeClass || 'badge-other'}">${e.divisi}</span>
          </div>
        </div>
      `;
    }).join('');
    dropdown.classList.remove('hidden');
  }

  function selectEmployee(nik) {
    const emp = hrData.find(e => e.nik === nik);
    if (!emp) return;
    selectedEmployee = emp;
    document.getElementById('namaInput').value = emp.nama;
    document.getElementById('nikInput').value = emp.nik;

    const divisiInput = document.getElementById('divisiInput');
    divisiInput.value = emp.divisi;
    if (!presetDivisi) {
      divisiInput.classList.remove('divisi-preset');
    }

    document.getElementById('jabatanInput').value = emp.jabatan;
    document.getElementById('namaDropdown').classList.add('hidden');
    document.getElementById('namaHint').classList.remove('hidden');
  }

  function closeDropdown() {
    document.getElementById('namaDropdown').classList.add('hidden');
  }

  function handleLogin(e) {
    e.preventDefault();
    const nama = document.getElementById('namaInput').value.trim();
    const tujuan = document.getElementById('tujuanSelect').value;
    const catatan = document.getElementById('catatanInput').value.trim();

    if (!nama) { showToast('Masukkan nama karyawan terlebih dahulu', 'error'); return; }
    if (!tujuan) { showToast('Pilih tujuan keperluan terlebih dahulu', 'error'); return; }

    if (!selectedEmployee) {
      const found = hrData.find(e => e.nama.toLowerCase() === nama.toLowerCase());
      if (found) {
        selectEmployee(found.nik);
      } else {
        selectedEmployee = {
          nama,
          nik: 'GUEST',
          divisi: presetDivisi || document.getElementById('divisiInput').value || 'Tidak Terdaftar',
          subDivisi: '-',
          jabatan: '-',
          shift: '-'
        };
      }
    }

    const sessionData = { ...selectedEmployee, tujuan, catatan, loginTime: new Date().toISOString() };
    sessionStorage.setItem('userSession', JSON.stringify(sessionData));
    showToast('Berhasil! Mengarahkan ke katalog...', 'success');
    setTimeout(() => { window.location.href = 'index.html?mode=catalog'; }, 1200);
  }

  function showToast(msg, type) {
    const existing = document.getElementById('toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl text-sm font-semibold shadow-lg transition-all ${type === 'success' ? 'bg-primary text-white' : 'bg-red-500 text-white'}`;
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  }

  const ORDERS_KEY = 'triputra_orders';
  const STATUS_LABELS = { waiting: 'Menunggu', processing: 'Diproses', ready: 'Siap Diambil', done: 'Selesai' };
  const STATUS_BADGE = { waiting: 'background:#FFF8E1;color:#92400e;', processing: 'background:#dbeafe;color:#1e40af;', ready: 'background:#dcfce7;color:#166534;', done: 'background:#f3f4f6;color:#374151;' };
  let riwayatTimer = null;

  function renderRiwayat() {
    if (!presetDivisi) return;
    let orders = [];
    try { orders = JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]'); } catch (e) { orders = []; }
    const mine = orders.filter(o => (o.divisi || '').toUpperCase() === presetDivisi).slice().reverse();

    const card = document.getElementById('riwayatCard');
    if (mine.length === 0) { card.classList.add('hidden'); return; }
    card.classList.remove('hidden');

    document.getElementById('riwayatCount').textContent = `${mine.length} pesanan`;
    document.getElementById('riwayatList').innerHTML = mine.map(o => `
      <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-primary-light transition-colors" onclick="Loket.viewOrder('${o.id}')">
        <div class="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center flex-shrink-0">
          <span class="text-primary font-bold text-xs">${(o.nama || '?').charAt(0)}</span>
        </div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-gray-800 truncate">${o.nama || '-'}</p>
          <p class="text-xs text-gray-400 truncate">${o.tujuan || '-'} · ${(o.items || []).length} item</p>
        </div>
        <span class="text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0" style="${STATUS_BADGE[o.status] || STATUS_BADGE.waiting}">${STATUS_LABELS[o.status] || 'Menunggu'}</span>
      </div>
    `).join('');
  }

  function viewOrder(id) {
    window.location.href = `index.html?mode=queue&order=${encodeURIComponent(id)}`;
  }

  let initialized = false;
  function init() {
    if (initialized) return;
    initialized = true;
    const params = new URLSearchParams(window.location.search);
    const divisiParam = (params.get('divisi') || '').toUpperCase().trim();
    if (divisiParam && divisionConfig[divisiParam]) {
      presetDivisi = divisiParam;
      applyDivisionPreset(divisiParam);
    }
    renderRiwayat();
    riwayatTimer = setInterval(renderRiwayat, 5000);
  }

  return { handleNamaInput, selectEmployee, closeDropdown, handleLogin, viewOrder, init };
})();
