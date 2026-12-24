# Catatan Keuangan Harian (Google Apps Script)

Isi paket:
- `Code.gs` — Backend Google Apps Script untuk membaca, menambah, dan menghapus transaksi di Google Sheets.
- `index.html` — Antarmuka web app (filter periode, rekap jumlah transaksi, rekap per kategori, form input, dan tabel riwayat).

## Cara Pakai
1. Buka Google Sheets baru, buat tab bernama **`Transaksi`**.
2. Isi baris 1 (header): `A1: Tanggal`, `B1: Jenis`, `C1: Kategori`, `D1: Keterangan`, `E1: Nominal`.
3. Buka **Extensions > Apps Script**.
4. Salin isi `Code.gs` ke editor Apps Script.
5. Buat file HTML baru bernama `index` dan salin isi `index.html`.
6. Klik **Deploy > New deployment > Web app** (`Execute as: Me`, `Who has access: Anyone` atau `Only myself`).
