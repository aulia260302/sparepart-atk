# 📦 Sistem Pemesanan Sparepart & ATK Online

> Sistem pemesanan sparepart dan alat tulis kantor (ATK) berbasis web dengan antarmuka multi-role dan manajemen antrian real-time.

---

## 📁 Struktur Folder
```
sparepart-atk-system/
├── index.html   → SATU-SATUNYA file aplikasi. Semua halaman (login admin, portal
│                  karyawan, katalog, antrean, dashboard gudang, dashboard HR) ada
│                  di dalam file ini, dan dipilih lewat parameter URL `?mode=...`.
└── README.md    → Dokumentasi ini
```

Semua halaman digabung menjadi satu file `index.html` agar bisa di-hosting statis
di mana saja (tanpa server/routing khusus) — navigasi antar "halaman" dilakukan
murni lewat query string, bukan file terpisah.

- Buka `index.html` di root sebagai titik masuk. Membuka `index.html` tanpa
  parameter apa pun **selalu** menampilkan portal login admin (Gudang/HR) —
  tidak pernah menampilkan portal karyawan secara langsung.
- Bisa dibuka langsung dari file (`file://...`) atau lewat Live Server — tidak
  ada dependensi folder lain.

---

## 🔀 Skema URL `?mode=`

| URL | Menampilkan |
|-----|--------------|
| `index.html` (tanpa parameter) | Portal login admin (Gudang/HR) — **default** |
| `index.html?mode=admin` | Sama seperti di atas (eksplisit) |
| `index.html?mode=loket` | Portal login & form pemesanan karyawan |
| `index.html?mode=loket&divisi=SPINNING` | Portal karyawan dengan divisi otomatis terisi (`SPINNING`, `DENIM`, atau `UMUM`) |
| `index.html?mode=catalog` | Katalog produk sparepart & ATK + keranjang belanja |
| `index.html?mode=queue` | Tampilan nomor antrean & status pesanan real-time (simulasi) |
| `index.html?mode=gudang` | Dashboard Admin Gudang (hanya dituju setelah login lewat gate admin) |
| `index.html?mode=hr` | Dashboard Admin HR/Personalia (hanya dituju setelah login lewat gate admin) |

Parameter `mode` yang tidak dikenali (atau tidak ada) selalu jatuh kembali ke
portal admin (`mode=admin`).

**Teknologi:** HTML5, Tailwind CSS (CDN), JavaScript ES6+ (vanilla, tanpa build tool), Google Fonts (Inter)

---

## 🔒 Alur Akses

- **`index.html` (root, tanpa parameter)** → selalu portal login admin. Tidak
  ada tombol/link menuju halaman pemesanan karyawan langsung dari sini
  (hanya link kecil "Portal Karyawan" menuju `?mode=loket`).
- **Karyawan**: diberi link langsung ke `index.html?mode=loket` (opsional
  dengan `&divisi=SPINNING|DENIM|UMUM`) oleh admin, misalnya lewat
  WhatsApp/papan pengumuman. Alurnya: `?mode=loket` → `?mode=catalog` →
  `?mode=queue`.
- **Admin Gudang / HR**: buka `index.html` di root → login dengan password →
  diarahkan ke `?mode=gudang` atau `?mode=hr`. Tombol "Keluar" di dashboard
  admin kembali ke `index.html` (bare, tanpa parameter).

### Password demo (gate admin)
- Admin Gudang: `gudang123`
- HR: `hr2025`

---

## 🚀 Cara Penggunaan

```bash
# Buka langsung di browser (portal admin, default)
open index.html

# Untuk karyawan, bagikan link langsung:
# index.html?mode=loket
# atau dengan divisi preset:
# index.html?mode=loket&divisi=SPINNING
```

---

## 🧩 Catatan Teknis

Di dalam satu file `index.html`:
- Setiap "halaman" adalah `<section id="page-...">` tersendiri, disembunyikan
  dengan class `hidden-page` kecuali sedang aktif.
- Setiap halaman punya JavaScript-nya sendiri dibungkus dalam sebuah namespace
  (IIFE): `Admin`, `Loket`, `Catalog`, `Queue`, `Gudang`, `HR` — agar fungsi
  dengan nama sama di halaman berbeda (mis. `showTab`, `showToast`,
  `updateClock`) tidak saling bentrok.
- Sebuah router kecil di akhir `<body>` membaca `?mode=` dari URL, menampilkan
  section yang sesuai, dan memanggil `init()` dari namespace terkait — inisialisasi
  data/render tiap halaman baru berjalan saat halaman itu benar-benar aktif.
- Data karyawan yang login (`userSession`) dan data pesanan (`orderData`)
  dioper antar "halaman" lewat `sessionStorage`, sama seperti sebelumnya.

---

## 📋 Informasi Proyek

- **Framework UI:** Tailwind CSS + Vanilla JavaScript
