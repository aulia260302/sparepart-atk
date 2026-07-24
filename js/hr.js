const HR = (function() {
  const DIVISI_LIST = ['Divisi Spinning', 'Divisi Denim', 'Divisi Umum'];
  const SHIFT_LIST = ['NS', 'A', 'B', 'C'];
  const KARYAWAN_KEY = 'triputra_karyawan';

  let karyawanData = [
    { nik: 'TRP-001', nama: 'Ahmad Fauzi', divisi: 'Divisi Spinning', subDivisi: 'Mekanik', jabatan: 'Teknisi Senior', posKerja: 'Workshop A', shift: 'A', telp: '0812-3456-7890' },
    { nik: 'TRP-002', nama: 'Budi Santoso', divisi: 'Divisi Spinning', subDivisi: 'Ring Frame', jabatan: 'Operator Mesin', posKerja: 'Lantai Produksi', shift: 'B', telp: '0813-2345-6789' },
    { nik: 'TRP-003', nama: 'Citra Dewi', divisi: 'Divisi Denim', subDivisi: 'Weaving', jabatan: 'Operator Weaving', posKerja: 'Lantai Produksi', shift: 'A', telp: '0814-3456-7890' },
    { nik: 'TRP-004', nama: 'Dian Pratama', divisi: 'Divisi Denim', subDivisi: 'QC', jabatan: 'Inspector QC', posKerja: 'Lab QC', shift: 'A', telp: '0815-4567-8901' },
    { nik: 'TRP-005', nama: 'Eko Wahyudi', divisi: 'Divisi Umum', subDivisi: 'Gudang', jabatan: 'Kepala Gudang', posKerja: 'Gudang B', shift: 'A', telp: '0816-5678-9012' },
    { nik: 'TRP-006', nama: 'Fitri Handayani', divisi: 'Divisi Umum', subDivisi: 'HR', jabatan: 'HR Officer', posKerja: 'Kantor HR', shift: 'A', telp: '0817-6789-0123' },
    { nik: 'TRP-007', nama: 'Gunawan Setiawan', divisi: 'Divisi Spinning', subDivisi: 'Elektrikal', jabatan: 'Teknisi Listrik', posKerja: 'Panel Room', shift: 'C', telp: '0818-7890-1234' },
    { nik: 'TRP-008', nama: 'Hendra Kusuma', divisi: 'Divisi Spinning', subDivisi: 'Produksi', jabatan: 'Supervisor Produksi', posKerja: 'Lantai Produksi', shift: 'A', telp: '0819-8901-2345' },
    { nik: 'TRP-009', nama: 'Indah Permata', divisi: 'Divisi Umum', subDivisi: 'Finance', jabatan: 'Akuntan', posKerja: 'Kantor Finance', shift: 'A', telp: '0821-9012-3456' },
    { nik: 'TRP-010', nama: 'Joko Susilo', divisi: 'Divisi Umum', subDivisi: 'IT', jabatan: 'IT Support', posKerja: 'Server Room', shift: 'A', telp: '0822-0123-4567' },
    { nik: 'TRP-011', nama: 'Kartini Rahayu', divisi: 'Divisi Denim', subDivisi: 'Pengadaan', jabatan: 'Staff Pengadaan', posKerja: 'Kantor Procurement', shift: 'A', telp: '0823-1234-5678' },
    { nik: 'TRP-012', nama: 'Lukman Hakim', divisi: 'Divisi Spinning', subDivisi: 'Mekanik', jabatan: 'Mekanik', posKerja: 'Workshop B', shift: 'B', telp: '0824-2345-6789' },
    { nik: 'TRP-013', nama: 'Maya Sari', divisi: 'Divisi Umum', subDivisi: 'Sekretariat', jabatan: 'Sekretaris', posKerja: 'Kantor Direksi', shift: 'A', telp: '0825-3456-7890' },
    { nik: 'TRP-014', nama: 'Nugroho Adi', divisi: 'Divisi Spinning', subDivisi: 'Produksi', jabatan: 'Operator Mesin', posKerja: 'Lantai Produksi', shift: 'C', telp: '0826-4567-8901' },
    { nik: 'TRP-015', nama: 'Oktavia Putri', divisi: 'Divisi Denim', subDivisi: 'QC', jabatan: 'Staff QC', posKerja: 'Lab QC', shift: 'A', telp: '0827-5678-9012' },
  ];

  const shiftData = [
    { name: 'Shift NS', code: 'NS', time: 'Non-Shift (Kantor)', days: 'Senin – Jumat', color: 'bg-yellow-50 border-yellow-200', icon: '🌅', badge: 'shift-ns' },
    { name: 'Shift A', code: 'A', time: '07:00 – 15:00', days: 'Senin – Sabtu', color: 'bg-blue-50 border-blue-200', icon: '🌤️', badge: 'shift-a' },
    { name: 'Shift B', code: 'B', time: '15:00 – 23:00', days: 'Senin – Sabtu', color: 'bg-indigo-50 border-indigo-200', icon: '🌙', badge: 'shift-b' },
    { name: 'Shift C', code: 'C', time: '23:00 – 07:00', days: 'Senin – Sabtu', color: 'bg-green-50 border-green-200', icon: '🌃', badge: 'shift-c' },
  ];

  let editingNIK = null;
  let pendingImportFile = null;
  let selectedNiks = new Set();

  function loadKaryawanData() {
    const raw = localStorage.getItem(KARYAWAN_KEY);
    if (raw) {
      try {
        karyawanData = JSON.parse(raw);
        return;
      } catch (e) { /* fall through to seed */ }
    }
    localStorage.setItem(KARYAWAN_KEY, JSON.stringify(karyawanData));
  }

  function saveKaryawanData() {
    localStorage.setItem(KARYAWAN_KEY, JSON.stringify(karyawanData));
  }

  const KARYAWAN_PAGE_SIZE = 10;
  let currentKaryawanPage = 1;
  let currentKaryawanSearch = '';
  let currentKaryawanDivisi = '';

  function renderKaryawanTable(filter = currentKaryawanSearch, divisiFilter = currentKaryawanDivisi) {
    currentKaryawanSearch = filter;
    currentKaryawanDivisi = divisiFilter;
    const tbody = document.getElementById('karyawanTableBody');
    let data = karyawanData;
    if (filter) data = data.filter(k => k.nama.toLowerCase().includes(filter.toLowerCase()) || k.nik.toLowerCase().includes(filter.toLowerCase()));
    if (divisiFilter) data = data.filter(k => k.divisi === divisiFilter);

    const totalPages = Math.max(1, Math.ceil(data.length / KARYAWAN_PAGE_SIZE));
    if (currentKaryawanPage > totalPages) currentKaryawanPage = totalPages;
    if (currentKaryawanPage < 1) currentKaryawanPage = 1;
    const startIdx = (currentKaryawanPage - 1) * KARYAWAN_PAGE_SIZE;
    const pageData = data.slice(startIdx, startIdx + KARYAWAN_PAGE_SIZE);

    const visibleNiks = new Set(pageData.map(k => k.nik));
    selectedNiks.forEach(nik => { if (!karyawanData.some(k => k.nik === nik)) selectedNiks.delete(nik); });
    tbody.innerHTML = pageData.map(k => `
      <tr class="table-row">
        <td class="px-5 py-4"><input type="checkbox" class="karyawan-checkbox w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500" data-nik="${k.nik}" onchange="HR.toggleSelectKaryawan('${k.nik}', this.checked)" ${selectedNiks.has(k.nik) ? 'checked' : ''} /></td>
        <td class="px-5 py-4"><span class="font-mono text-xs text-indigo-600 font-semibold">${k.nik}</span></td>
        <td class="px-5 py-4">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center flex-shrink-0">
              <span class="text-indigo-600 font-bold text-xs">${k.nama.charAt(0)}</span>
            </div>
            <div>
              <p class="font-semibold text-gray-900 text-sm">${k.nama}</p>
              <p class="text-xs text-gray-400 md:hidden">${k.jabatan}</p>
            </div>
          </div>
        </td>
        <td class="px-5 py-4 hidden sm:table-cell"><span class="text-sm text-gray-600">${k.divisi}</span></td>
        <td class="px-5 py-4 hidden md:table-cell"><span class="text-sm text-gray-600">${k.jabatan}</span></td>
        <td class="px-5 py-4 hidden lg:table-cell"><span class="shift-badge shift-${k.shift.toLowerCase()}">${k.shift}</span></td>
        <td class="px-5 py-4">
          <div class="flex items-center gap-1.5">
            <button onclick="HR.editKaryawan('${k.nik}')" class="text-xs border border-gray-200 text-gray-600 px-2.5 py-1.5 rounded-lg hover:bg-gray-50 font-medium">Edit</button>
            <button onclick="HR.deleteKaryawan('${k.nik}')" class="text-xs border border-red-100 text-red-500 px-2.5 py-1.5 rounded-lg hover:bg-red-50 font-medium">Hapus</button>
          </div>
        </td>
      </tr>
    `).join('');
    document.getElementById('statTotal').textContent = karyawanData.length;
    document.getElementById('statDivisiAktif').textContent = new Set(karyawanData.map(k => k.divisi)).size;
    document.getElementById('statJabatanTerdaftar').textContent = new Set(karyawanData.map(k => k.jabatan).filter(Boolean)).size;
    document.getElementById('selectAllKaryawan').checked = pageData.length > 0 && pageData.every(k => selectedNiks.has(k.nik));
    updateSelectedCount();
    renderKaryawanPagination(data.length, totalPages);
  }

  function renderKaryawanPagination(totalRows, totalPages) {
    const start = totalRows === 0 ? 0 : (currentKaryawanPage - 1) * KARYAWAN_PAGE_SIZE + 1;
    const end = Math.min(currentKaryawanPage * KARYAWAN_PAGE_SIZE, totalRows);
    document.getElementById('karyawanPageInfo').textContent = `Menampilkan ${start}-${end} dari ${totalRows} karyawan`;

    const btnClass = (active) => `text-xs px-3 py-1.5 rounded-lg font-medium ${active ? 'bg-indigo-600 text-white' : 'border border-gray-200 text-gray-600 hover:bg-gray-50'}`;
    let html = `<button onclick="HR.goToKaryawanPage(${currentKaryawanPage - 1})" ${currentKaryawanPage <= 1 ? 'disabled' : ''} class="${btnClass(false)} disabled:opacity-40 disabled:cursor-not-allowed">← Prev</button>`;
    for (let p = 1; p <= totalPages; p++) {
      if (totalPages > 7 && p !== 1 && p !== totalPages && Math.abs(p - currentKaryawanPage) > 1) {
        if (p === 2 || p === totalPages - 1) html += `<span class="text-xs text-gray-400 px-1">…</span>`;
        continue;
      }
      html += `<button onclick="HR.goToKaryawanPage(${p})" class="${btnClass(p === currentKaryawanPage)}">${p}</button>`;
    }
    html += `<button onclick="HR.goToKaryawanPage(${currentKaryawanPage + 1})" ${currentKaryawanPage >= totalPages ? 'disabled' : ''} class="${btnClass(false)} disabled:opacity-40 disabled:cursor-not-allowed">Next →</button>`;
    document.getElementById('karyawanPagination').innerHTML = html;
  }

  function goToKaryawanPage(page) {
    currentKaryawanPage = page;
    renderKaryawanTable();
  }

  function updateSelectedCount() {
    const btn = document.getElementById('deleteSelectedBtn');
    document.getElementById('selectedCount').textContent = selectedNiks.size;
    btn.disabled = selectedNiks.size === 0;
  }

  function toggleSelectKaryawan(nik, checked) {
    if (checked) selectedNiks.add(nik); else selectedNiks.delete(nik);
    const total = document.querySelectorAll('.karyawan-checkbox').length;
    document.getElementById('selectAllKaryawan').checked = total > 0 && selectedNiks.size === total;
    updateSelectedCount();
  }

  function toggleSelectAll(checked) {
    document.querySelectorAll('.karyawan-checkbox').forEach(cb => {
      cb.checked = checked;
      if (checked) selectedNiks.add(cb.dataset.nik); else selectedNiks.delete(cb.dataset.nik);
    });
    updateSelectedCount();
  }

  function deleteSelectedKaryawan() {
    if (selectedNiks.size === 0) return;
    if (!confirm(`Hapus ${selectedNiks.size} karyawan terpilih?`)) return;
    karyawanData = karyawanData.filter(k => !selectedNiks.has(k.nik));
    selectedNiks.clear();
    saveKaryawanData();
    renderKaryawanTable(document.getElementById('searchKaryawan').value, document.getElementById('filterDivisi').value);
    renderShiftGrid();
    showToast('Karyawan terpilih berhasil dihapus');
  }

  function filterKaryawan(search) {
    const divisi = document.getElementById('filterDivisi').value;
    currentKaryawanPage = 1;
    renderKaryawanTable(search, divisi);
  }

  function renderShiftGrid() {
    document.getElementById('shiftGrid').innerHTML = shiftData.map(s => {
      const count = karyawanData.filter(k => k.shift === s.code).length;
      return `
      <div class="bg-white rounded-2xl border ${s.color} p-6 shadow-sm">
        <div class="text-3xl mb-3">${s.icon}</div>
        <h3 class="font-bold text-gray-900 text-lg mb-1">${s.name}</h3>
        <p class="text-2xl font-black text-gray-800 mb-1">${s.time}</p>
        <p class="text-sm text-gray-500 mb-4">${s.days}</p>
        <span class="shift-badge ${s.badge}">${count} Karyawan</span>
      </div>
    `;
    }).join('');
  }

  function showTab(tab, skipUrlUpdate) {
    ['karyawan','shift'].forEach(t => {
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

  function openAddModal() {
    editingNIK = null;
    document.getElementById('hrModalTitle').textContent = 'Tambah Karyawan';
    ['formNama','formNIK','formSubDivisi','formJabatan','formPosKerja','formTelp'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('karyawanModal').classList.remove('hidden');
    document.getElementById('karyawanModal').classList.add('flex');
  }

  function editKaryawan(nik) {
    const k = karyawanData.find(x => x.nik === nik);
    if (!k) return;
    editingNIK = nik;
    document.getElementById('hrModalTitle').textContent = 'Edit Karyawan';
    document.getElementById('formNama').value = k.nama;
    document.getElementById('formNIK').value = k.nik;
    document.getElementById('formShift').value = k.shift;
    document.getElementById('formDivisi').value = k.divisi;
    document.getElementById('formSubDivisi').value = k.subDivisi || '';
    document.getElementById('formJabatan').value = k.jabatan;
    document.getElementById('formPosKerja').value = k.posKerja || '';
    document.getElementById('formTelp').value = k.telp || '';
    document.getElementById('karyawanModal').classList.remove('hidden');
    document.getElementById('karyawanModal').classList.add('flex');
  }

  function saveKaryawan() {
    const data = {
      nik: document.getElementById('formNIK').value.trim(),
      nama: document.getElementById('formNama').value.trim(),
      divisi: document.getElementById('formDivisi').value,
      subDivisi: document.getElementById('formSubDivisi').value.trim(),
      jabatan: document.getElementById('formJabatan').value.trim(),
      posKerja: document.getElementById('formPosKerja').value.trim(),
      shift: document.getElementById('formShift').value,
      telp: document.getElementById('formTelp').value.trim(),
    };
    if (!data.nama || !data.nik) { showToast('Nama dan NIK wajib diisi!'); return; }
    if (editingNIK) {
      const idx = karyawanData.findIndex(k => k.nik === editingNIK);
      if (idx !== -1) karyawanData[idx] = data;
    } else {
      karyawanData.push(data);
    }
    saveKaryawanData();
    renderKaryawanTable();
    renderShiftGrid();
    closeKaryawanModal();
    showToast(editingNIK ? 'Data karyawan diperbarui!' : 'Karyawan baru ditambahkan!');
  }

  function deleteKaryawan(nik) {
    if (confirm('Hapus data karyawan ini?')) {
      karyawanData = karyawanData.filter(k => k.nik !== nik);
      selectedNiks.delete(nik);
      saveKaryawanData();
      renderKaryawanTable();
      renderShiftGrid();
      showToast('Data karyawan dihapus');
    }
  }

  function closeKaryawanModal() {
    document.getElementById('karyawanModal').classList.add('hidden');
    document.getElementById('karyawanModal').classList.remove('flex');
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

  const IMPORT_COLUMNS = ['nik', 'nama', 'divisi', 'sub divisi', 'jabatan', 'pos kerja', 'shift', 'telepon'];

  function downloadKaryawanTemplate() {
    const header = ['NIK', 'Nama', 'Divisi', 'Sub Divisi', 'Jabatan', 'Pos Kerja', 'Shift', 'Telepon'];
    const example = ['TRP-1001', 'Contoh Nama', 'Divisi Spinning', 'Ring Frame', 'Operator Mesin', 'Lantai Produksi', 'A', '0812-0000-0000'];
    const ws = XLSX.utils.aoa_to_sheet([header, example]);
    ws['!cols'] = header.map(() => ({ wch: 20 }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template Karyawan');
    XLSX.writeFile(wb, 'template-import-karyawan.xlsx');
  }

  function openImportModal() {
    pendingImportFile = null;
    document.getElementById('importKaryawanFileInput').value = '';
    document.getElementById('importKaryawanFileLabel').textContent = 'Klik untuk pilih file Excel (.xlsx / .xls)';
    document.getElementById('importKaryawanError').classList.add('hidden');
    const modal = document.getElementById('importKaryawanModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeImportModal() {
    const modal = document.getElementById('importKaryawanModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function handleImportFileChange(input) {
    const file = input.files && input.files[0];
    pendingImportFile = file || null;
    document.getElementById('importKaryawanFileLabel').textContent = file ? file.name : 'Klik untuk pilih file Excel (.xlsx / .xls)';
    document.getElementById('importKaryawanError').classList.add('hidden');
  }

  function submitImport() {
    const errorEl = document.getElementById('importKaryawanError');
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
          const nik = String(row[keyMap['nik']]).trim();
          const nama = String(row[keyMap['nama']]).trim();
          const divisi = String(row[keyMap['divisi']]).trim();
          const subDivisi = String(row[keyMap['sub divisi']] || '').trim();
          const jabatan = String(row[keyMap['jabatan']]).trim();
          const posKerja = String(row[keyMap['pos kerja']] || '').trim();
          const shift = String(row[keyMap['shift']]).trim().toUpperCase();
          const telp = String(row[keyMap['telepon']] || '').trim();
          if (!nik || !nama) {
            errorEl.textContent = `Baris ${i + 2} tidak valid — NIK dan Nama wajib diisi.`;
            errorEl.classList.remove('hidden');
            return;
          }
          if (!DIVISI_LIST.includes(divisi)) {
            errorEl.textContent = `Baris ${i + 2} tidak valid — divisi "${divisi}" harus salah satu dari: ${DIVISI_LIST.join(', ')}.`;
            errorEl.classList.remove('hidden');
            return;
          }
          if (!SHIFT_LIST.includes(shift)) {
            errorEl.textContent = `Baris ${i + 2} tidak valid — shift "${shift}" harus salah satu dari: ${SHIFT_LIST.join(', ')}.`;
            errorEl.classList.remove('hidden');
            return;
          }
          parsed.push({ nik, nama, divisi, subDivisi, jabatan, posKerja, shift, telp });
        }
        parsed.forEach(p => {
          const existing = karyawanData.find(k => k.nik.toLowerCase() === p.nik.toLowerCase());
          if (existing) {
            Object.assign(existing, p);
          } else {
            karyawanData.push(p);
          }
        });
        saveKaryawanData();
        closeImportModal();
        renderKaryawanTable();
        renderShiftGrid();
        showToast(`${parsed.length} karyawan berhasil diimport!`);
      } catch (err) {
        errorEl.textContent = 'Gagal membaca file. Pastikan formatnya .xlsx/.xls dan sesuai template.';
        errorEl.classList.remove('hidden');
      }
    };
    reader.readAsArrayBuffer(pendingImportFile);
  }

  let initialized = false;
  function init() {
    if (initialized) return;
    initialized = true;
    loadKaryawanData();
    renderKaryawanTable();
    renderShiftGrid();

    const requestedTab = new URLSearchParams(location.search).get('tab');
    if (['karyawan', 'shift'].includes(requestedTab)) {
      showTab(requestedTab, true);
    }
  }

  return { showTab, openAddModal, editKaryawan, saveKaryawan, deleteKaryawan, closeKaryawanModal, filterKaryawan, toggleSelectKaryawan, toggleSelectAll, deleteSelectedKaryawan, goToKaryawanPage, showToast, downloadKaryawanTemplate, openImportModal, closeImportModal, handleImportFileChange, submitImport, init };
})();
