# Caelestia Files — Manajer File SCI-HUD

**Caelestia Files** adalah aplikasi manajer file berbasis web bergaya **SCI-HUD** yang terinspirasi dari ekosistem desktop **Arch Linux + Hyprland + Caelestia Shell (Quickshell)**. Aplikasi ini menghadirkan pengalaman penjelajahan berkas modern dengan **sinkronisasi warna dinamis Material You** yang otomatis berubah mengikuti wallpaper aktif.

> **Catatan:** Aplikasi ini adalah antarmuka web berbasis *virtual filesystem* (VFS) yang disimpan secara lokal di `localStorage` browser—bukan manajer file sistem operasi native yang memodifikasi berkas di disk secara langsung.

---

## ✨ Fitur Utama

- **Sinkronisasi Warna Material You Dinamis**  
  Pilih dari 4 tema wallpaper bawaan (**Glacial Orbit**, **Crimson Nebula**, **Emerald Matrix**, dan **Amber Dune**) untuk mengubah seluruh palet aksen, permukaan, dan file `scheme.json` secara instan dengan transisi halus.
- **Navigasi Multi-Tab & Breadcrumb**  
  Buka banyak direktori sekaligus dalam tab terpisah (`Tab Baru` / `Ctrl+T`), tutup tab, naik ke direktori induk, dan lompat langsung lewat breadcrumb yang dapat diklik.
- **Sidebar Rail yang Dapat Dilipat**  
  Akses cepat ke **Direktori Sistem** (`~/.config/caelestia`, `~/Home`, `~/Downloads`, `~/Documents`), **Drive & Mount** (`NVMe Data`, `ARCH_LIVE`), serta **Tag & Riwayat** (`Hyprland Lua`, `Skema JSON`).
- **Tampilan Grid & Daftar (Sortable)**  
  Beralih antara tampilan kartu Grid (lengkap dengan thumbnail untuk berkas wallpaper) dan tampilan Daftar dengan pengurutan kolom berdasarkan **Nama**, **Izin**, **Tanggal Modifikasi**, dan **Ukuran**.
- **Pencarian Wildcard & Filter Tag**  
  Cari berkas dengan kata kunci biasa atau pola ekstensi wildcard seperti `*.lua`, `*.json`, dan `hypr*`, serta filter cepat berdasarkan tag di sidebar.
- **Ubah Nama Inline (`F2`)**  
  Tekan `F2`, klik ganda pada nama berkas, atau pilih dari menu klik kanan untuk mengubah nama langsung di tempat (`Enter` untuk simpan, `Escape` untuk batal).
- **Pratinjau & Editor Berkas**  
  Klik ganda berkas teks/konfigurasi (`.lua`, `.json`, `.sh`, `.qml`, `.md`, `.txt`) untuk membaca dan menyunting isinya langsung, atau klik ganda berkas wallpaper (`.jpg`) untuk melihat pratinjau penuh dan menerapkannya sebagai tema aktif.
- **Operasi Berkas Lengkap & Menu Konteks**  
  Buat folder baru, buat berkas baru, duplikat, salin path, dan hapus item melalui toolbar maupun menu klik kanan. Semua perubahan dan tema tersimpan otomatis di `localStorage`.

---

## ⌨️ Pintasan Keyboard

| Pintasan | Aksi |
| :--- | :--- |
| `F2` | Ubah nama berkas/folder yang sedang dipilih |
| `Ctrl + T` (atau `Cmd + T`) | Buka tab direktori baru |
| `Enter` | Masuk ke folder atau buka pratinjau berkas |
| `Delete` | Hapus berkas/folder yang sedang dipilih |
| `Escape` | Tutup pratinjau / batalkan mode ubah nama / tutup menu konteks |
| Klik Kanan | Buka menu konteks (Buka, Terapkan Wallpaper, Ubah Nama, Duplikat, Salin Path, Hapus) |

---

## 🎨 Skema Wallpaper & Palet Warna

| Nama Skema | Varian Material You | Warna Aksen (Seed) | File Wallpaper |
| :--- | :--- | :--- | :--- |
| **Glacial Orbit** | Tonal Spot | `#8ED5FF` | `wall_glacial_orbit.jpg` |
| **Crimson Nebula** | Expressive | `#FDA4AF` | `wall_crimson_nebula.jpg` |
| **Emerald Matrix** | Fidelity | `#6EE7B7` | `wall_emerald_matrix.jpg` |
| **Amber Dune** | Vibrant | `#FCD34D` | `wall_amber_dune.jpg` |

---

## 🐧 Cara Instalasi di Arch Linux

Ikuti langkah-langkah berikut untuk memasang dan menjalankan **Caelestia Files** di Arch Linux (termasuk turunannya seperti EndeavourOS, CachyOS, dan Manjaro).

### 1. Pasang Dependensi Sistem

Perbarui sistem dan pasang `git`, `nodejs`, dan `npm` menggunakan `pacman`:

```bash
sudo pacman -Syu
sudo pacman -S --needed git nodejs npm
```

Periksa versi yang terpasang:

```bash
node -v
npm -v
```

### 2. Clone Repositori GitHub

Ganti `<username>` dan `<repo>` dengan URL repositori GitHub Anda:

```bash
git clone https://github.com/<username>/<repo>.git
cd <repo>
```

### 3. Pasang Paket Proyek

```bash
npm install
```

### 4. Jalankan Mode Pengembangan (Dev Server)

```bash
npm run dev
```

Secara default, aplikasi akan berjalan di port `3000`:

```
http://localhost:3000
```

### 5. Build untuk Produksi (Opsional)

Untuk membangun versi produksi yang sudah dioptimasi:

```bash
npm run build
```

Untuk memeriksa hasil build secara lokal:

```bash
npm run preview
```

### 6. Pemeriksaan Tipe TypeScript (Opsional)

```bash
npm run lint
```

---

## 🪟 Integrasi Opsional di Hyprland (Mode Web App)

Jika Anda menggunakan **Hyprland** dan ingin membuka Caelestia Files sebagai jendela mengambang (*floating app*), tambahkan aturan jendela dan keybind berikut ke konfigurasi Hyprland Anda (`~/.config/hypr/hyprland.conf` atau `hypr-user.lua`), lalu sesuaikan browser dan URL yang digunakan:

```ini
# Aturan jendela mengambang untuk Caelestia Files (Chromium/Chrome --app mode)
windowrulev2 = float, class:^(chrome-localhost__-Default)$
windowrulev2 = size 1240 780, class:^(chrome-localhost__-Default)$
windowrulev2 = center, class:^(chrome-localhost__-Default)$

# Keybind opsional (Super + E)
bind = SUPER, E, exec, chromium --app=http://localhost:3000
```

> Pastikan server lokal (`npm run dev` atau `npm run preview`) sedang berjalan saat membuka URL tersebut, atau deploy folder `dist/` ke hosting statis favorit Anda (GitHub Pages, Cloudflare Pages, Vercel, atau Netlify).

---

## 📂 Struktur Proyek

```text
├── index.html                    # Entry point HTML & Google Fonts (Space Grotesk, Ubuntu, Space Mono)
├── metadata.json                 # Metadata aplikasi
├── package.json                  # Dependensi dan skrip npm
├── vite.config.ts                # Konfigurasi Vite & Tailwind CSS v4
└── src/
    ├── main.tsx                  # Bootstrap React
    ├── index.css                 # Token Tailwind CSS v4 & variabel dinamis Material You
    ├── App.tsx                   # State utama, VFS, localStorage, dan pintasan keyboard
    ├── assets/images/            # 4 wallpaper resolusi tinggi bawaan
    ├── types/
    │   └── files.ts              # Definisi tipe TypeScript
    ├── data/
    │   └── initialData.ts        # Data VFS awal, palet wallpaper, dan utilitas berkas
    └── components/
        ├── TopBar.tsx            # Header SCI-HUD, pencarian wildcard, dan aksi utama
        ├── WallpaperSyncBar.tsx  # Panel pemilih wallpaper & sinkronisasi Material You
        ├── Sidebar.tsx           # Rail navigasi direktori, drive, dan filter tag
        ├── TabStrip.tsx          # Bilah tab direktori terbuka
        ├── BreadcrumbBar.tsx     # Navigasi path, jumlah item, buat baru, dan toggle tampilan
        ├── FileViewport.tsx      # Tampilan Grid & List dengan inline rename dan sorting
        ├── FilePreviewModal.tsx  # Modal pratinjau/editor berkas & penerapan wallpaper
        ├── ContextMenu.tsx       # Menu konteks klik kanan
        ├── NewItemModal.tsx      # Dialog pembuatan berkas & folder baru
        ├── FileIcon.tsx          # Pemetaan ikon berkas (Lucide React)
        └── StatusFooter.tsx      # Bilah status aksi bawah
```

---

## 🛠️ Teknologi yang Digunakan

- **React 19** & **TypeScript**
- **Vite** (build tool & dev server)
- **Tailwind CSS v4** dengan variabel CSS dinamis Material You
- **Lucide React** untuk ikon antarmuka
- **Google Fonts**: `Space Grotesk`, `Ubuntu`, dan `Space Mono`
- **LocalStorage API** untuk persistensi tema dan perubahan berkas virtual

---

## 📝 Lisensi

Proyek ini dirilis dengan lisensi **Apache-2.0**. Silakan sesuaikan kembali berkas lisensi jika diperlukan untuk repositori GitHub Anda.
