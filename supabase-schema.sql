-- ============================================================
-- SKEMA DATABASE — Sistem Pemesanan Sparepart & ATK
-- Untuk di-paste ke: Supabase Dashboard > SQL Editor > New Query > Run
-- ============================================================

-- ─── 0. Bersihkan tabel lama (biar aman dijalankan ulang) ─────
-- Urutan drop dibalik dari urutan create, karena pesanan_item dan
-- pesanan punya foreign key ke tabel lain (harus dihapus duluan).
drop table if exists pesanan_item cascade;
drop table if exists pesanan cascade;
drop table if exists barang cascade;
drop table if exists karyawan cascade;

-- ─── 1. Tabel KARYAWAN ───────────────────────────────────────
-- Master data karyawan (dulunya hardcode di js/loket.js & js/hr.js)
create table if not exists karyawan (
  nik          text primary key,
  nama         text not null,
  divisi       text not null check (divisi in ('SPINNING','DENIM','UMUM')),
  sub_divisi   text,
  jabatan      text,
  shift        text check (shift in ('NS','A','B','C')),
  telp         text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ─── 2. Tabel BARANG ──────────────────────────────────────────
-- Katalog + stok gudang (satu sumber data, dulunya duplikat di
-- js/catalog.js dan js/gudang.js — sekarang digabung jadi satu tabel)
create table if not exists barang (
  id           bigint generated always as identity primary key,
  kode         text unique,
  nama         text not null,
  kategori     text not null check (kategori in ('sparepart','elektrikal','atk','safety','pelumas')),
  satuan       text not null,
  stok         integer not null default 0 check (stok >= 0),
  lokasi       text,
  deskripsi    text,
  icon         text,
  image_url    text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- ─── 3. Tabel PESANAN ─────────────────────────────────────────
-- Satu baris = satu order (Live Antrean admin gudang)
create table if not exists pesanan (
  id            text primary key,                 -- contoh: 'ORD-123456'
  nik           text references karyawan(nik),
  nama          text not null,                     -- snapshot nama saat order
  divisi        text not null,
  sub_divisi    text,
  jabatan       text,
  tujuan        text not null,
  catatan       text,
  status        text not null default 'waiting' check (status in ('waiting','processing','ready','done','revised')),
  queue_number  integer,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_pesanan_status on pesanan(status);
create index if not exists idx_pesanan_divisi on pesanan(divisi);
create index if not exists idx_pesanan_created_at on pesanan(created_at desc);

-- ─── 4. Tabel PESANAN_ITEM ────────────────────────────────────
-- Barang-barang di dalam satu pesanan (relasi 1 pesanan -> banyak item)
create table if not exists pesanan_item (
  id           bigint generated always as identity primary key,
  pesanan_id   text not null references pesanan(id) on delete cascade,
  barang_id    bigint references barang(id),
  nama_barang  text not null,                      -- snapshot nama barang
  qty          integer not null check (qty > 0),
  satuan       text not null,
  icon         text
);

create index if not exists idx_pesanan_item_pesanan_id on pesanan_item(pesanan_id);

-- ─── 5. Trigger: auto-update kolom updated_at ─────────────────
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_karyawan_updated_at on karyawan;
create trigger trg_karyawan_updated_at before update on karyawan
  for each row execute function set_updated_at();

drop trigger if exists trg_barang_updated_at on barang;
create trigger trg_barang_updated_at before update on barang
  for each row execute function set_updated_at();

drop trigger if exists trg_pesanan_updated_at on pesanan;
create trigger trg_pesanan_updated_at before update on pesanan
  for each row execute function set_updated_at();

-- ─── 6. Row Level Security ────────────────────────────────────
-- Aplikasi ini belum pakai Supabase Auth (login admin masih password
-- biasa di JS), jadi policy di bawah dibuat PERMISIF (semua orang yang
-- pegang anon key bisa baca+tulis). Ini setara dengan level keamanan
-- yang sudah ada sekarang. Kalau nanti mau ditambah Supabase Auth,
-- policy ini bisa diperketat belakangan.

alter table karyawan enable row level security;
alter table barang enable row level security;
alter table pesanan enable row level security;
alter table pesanan_item enable row level security;

create policy "allow all - karyawan" on karyawan for all using (true) with check (true);
create policy "allow all - barang" on barang for all using (true) with check (true);
create policy "allow all - pesanan" on pesanan for all using (true) with check (true);
create policy "allow all - pesanan_item" on pesanan_item for all using (true) with check (true);

-- ─── 7. Aktifkan Realtime ─────────────────────────────────────
-- Supaya perubahan data (pesanan baru, status berubah) bisa
-- didengar langsung oleh semua device tanpa refresh manual.
alter publication supabase_realtime add table pesanan;
alter publication supabase_realtime add table pesanan_item;
alter publication supabase_realtime add table barang;

-- ============================================================
-- SEED DATA (opsional) — data contoh yang sudah ada di aplikasi
-- sekarang, supaya begitu disambungkan tampilannya tidak kosong.
-- Hapus bagian ini kalau mau mulai dari data kosong.
-- ============================================================

insert into karyawan (nik, nama, divisi, sub_divisi, jabatan, shift, telp) values
  ('TRP-S001','Ahmad Fauzi','SPINNING','Spinning','Teknisi Senior Spinning','A','0812-3456-7890'),
  ('TRP-S002','Budi Santoso','SPINNING','Ring Frame','Operator Ring Frame','B','0813-2345-6789'),
  ('TRP-S003','Gunawan Setiawan','SPINNING','Elektrikal','Teknisi Listrik Spinning','C','0818-7890-1234'),
  ('TRP-S004','Hendra Kusuma','SPINNING','Produksi','Supervisor Produksi','A','0819-8901-2345'),
  ('TRP-S005','Lukman Hakim','SPINNING','Mekanik','Mekanik Mesin Spinning','B','0824-2345-6789'),
  ('TRP-D001','Citra Dewi','DENIM','Weaving','Operator Weaving','A','0814-3456-7890'),
  ('TRP-D002','Dian Pratama','DENIM','QC','Inspector QC Denim','A','0815-4567-8901'),
  ('TRP-D003','Eko Wahyudi','DENIM','Dyeing','Teknisi Dyeing','B','0816-5678-9012'),
  ('TRP-U001','Fitri Handayani','UMUM','HR','HR Officer','A','0817-6789-0123'),
  ('TRP-U002','Indah Permata','UMUM','Finance','Akuntan','A','0821-9012-3456'),
  ('TRP-U003','Joko Susilo','UMUM','IT','IT Support','A','0822-0123-4567')
on conflict (nik) do nothing;

insert into barang (kode, nama, kategori, satuan, stok, lokasi, icon) values
  ('SP-0001','Bearing SKF 6205','sparepart','pcs',24,'Rak A1-01','⚙️'),
  ('SP-0002','V-Belt A-42','sparepart','pcs',15,'Rak A1-02','🔗'),
  ('SP-0003','Seal Oil 30x50x10','sparepart','pcs',8,'Rak A1-03','🔩'),
  ('SP-0004','Baut M10x30 SS','sparepart','box',5,'Rak A1-04','🔧'),
  ('SP-0005','Filter Udara Kompresor','sparepart','pcs',12,'Rak A1-05','🌀'),
  ('SP-0006','Gasket Packing Set','sparepart','set',0,'Rak A1-06','🔲'),
  ('EL-0001','MCB 3 Phase 20A','elektrikal','pcs',6,'Rak B1-01','⚡'),
  ('EL-0002','Kabel NYY 4x6mm','elektrikal','meter',50,'Rak B1-02','🔌'),
  ('ATK-0001','Kertas HVS A4 80gr','atk','rim',25,'Rak C1-01','📄'),
  ('ATK-0002','Pulpen Ballpoint Biru','atk','lusin',10,'Rak C1-02','✏️'),
  ('SF-0001','Helm Safety Putih','safety','pcs',10,'Rak D1-01','⛑️'),
  ('SF-0002','Sarung Tangan Karet','safety','pasang',20,'Rak D1-02','🧤'),
  ('PL-0001','Oli Mesin SAE 40','pelumas','liter',40,'Rak E1-01','🛢️'),
  ('PL-0002','Grease Gemuk Putih','pelumas','kg',15,'Rak E1-02','🧴')
on conflict (kode) do nothing;
