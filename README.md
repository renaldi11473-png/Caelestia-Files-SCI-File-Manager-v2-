# Caelestia Files — Manajer File SCI-HUD

**Caelestia Files** adalah antarmuka manajer file bergaya **SCI-HUD** yang terinspirasi dari ekosistem desktop **Arch Linux + Hyprland + Caelestia Shell (Quickshell)** serta alur kerja **RustyFiles** (*Dual Pane, Quick Look, Undo,* dan *jelajahi arsip sebagai folder*). Aplikasi ini dilengkapi **sinkronisasi warna dinamis Material You** yang berubah mengikuti wallpaper aktif, serta **generator tema native** untuk **Thunar (GTK 3)** dan **RustyFiles (`theme.toml`)**.

> **⚠️ Penting (Status Aplikasi):**  
> Proyek ini berjalan sebagai **aplikasi web (React + Vite)** di browser menggunakan *virtual filesystem* (VFS) yang disimpan di `localStorage`—**bukan** manajer file sistem operasi native yang langsung membaca atau memodifikasi berkas asli di hard disk Anda. Lihat bagian **[Cara Menggunakannya Secara Native di Arch Linux](#-web-app-vs-manajer-file-native)** di bawah jika Anda ingin integrasi dengan berkas sistem asli.

---

## 🖼️ Pratinjau Tampilan

> *Catatan: Dua gambar di bawah adalah **ilustrasi konsep tampilan** untuk menggambarkan tema Glacial Orbit dan mode Panel Ganda Crimson Nebula.*

| Mode Utama — Glacial Orbit (`#8ED5FF`) | Mode Panel Ganda — Crimson Nebula (`#FDA4AF`) |
| :---: | :---: |
| ![Ilustrasi konsep tampilan Caelestia Files Glacial Orbit](./src/assets/images/readme_preview_glacial_1798466807858.jpg) | ![Ilustrasi konsep tampilan Caelestia Files Dual Pane Crimson Nebula](./src/assets/images/readme_preview_crimson_1798466809166.jpg) |

### 4 Wallpaper Bawaan (Material You)

| Glacial Orbit (`#8ED5FF` · Tonal Spot) | Crimson Nebula (`#FDA4AF` · Expressive) |
| :---: | :---: |
| ![Glacial Orbit](./src/assets/images/wall_glacial_orbit_1798444549779.jpg) | ![Crimson Nebula](./src/assets/images/wall_crimson_nebula_1798444550155.jpg) |
| **Emerald Matrix (`#6EE7B7` · Fidelity)** | **Amber Dune (`#FCD34D` · Vibrant)** |
| ![Emerald Matrix](./src/assets/images/wall_emerald_matrix_1798444549527.jpg) | ![Amber Dune](./src/assets/images/wall_amber_dune_1798444549923.jpg) |

---

## 💡 Web App vs Manajer File Native

Agar tidak membingungkan bagi yang mengunduh repositori ini:

| Aspek | Caelestia Files (Saat Ini) | File Manager Native (Thunar / RustyFiles) |
| :--- | :--- | :--- |
| **Basis Teknologi** | React 19 + TypeScript + Vite + Tailwind CSS v4 | GTK 3 (Thunar) atau Rust + GPUI (RustyFiles) |
| **Akses Berkas** | Simulasi *Virtual Filesystem* di `localStorage` | Langsung membaca/menulis berkas asli di disk |
| **Tempat Berjalan** | Browser / jendela web app (`--app`) | Aplikasi desktop native Linux |
| **Kegunaan Utama** | Prototipe UI, demo tema, editor `scheme.json` virtual, & **generator tema** | Pengelolaan berkas harian di Arch Linux |

### 3 Cara Menggunakannya Secara Native di Arch Linux

1. **Pakai Thunar (paling stabil di Linux)**  
   Pasang tema GTK 3 dari `themes/thunar-caelestia/gtk.css` dan template dinamis **Matugen** (`themes/thunar-caelestia/thunar-caelestia.css`) agar Thunar mengikuti warna Caelestia Shell.
2. **Pakai RustyFiles (`gelenmedya/rustyfiles`)**  
   RustyFiles ditulis dengan Rust + GPUI (skrip bawaan resminya `.\scripts\install.ps1` khusus Windows; build Linux masih eksperimental). Repositori ini menyediakan `themes/rustyfiles-caelestia/theme.toml` dan skrip `scripts/install.sh` untuk mempermudah percobaan di Linux.
3. **Bungkus Web App ini Menjadi Aplikasi Desktop (Untuk Developer)**  
   Jika Anda ingin tampilan React ini benar-benar mengakses berkas asli komputer, Anda dapat memodifikasi proyek ini dengan membungkusnya ke dalam **Tauri** (Rust backend + webview ringan) atau **Electron** lalu mengganti operasi VFS di `src/App.tsx` dengan API filesystem native (`@tauri-apps/plugin-fs` atau `fs` Node.js).

### Keterbatasan Saat Ini (Untuk Dijadikan Aplikasi Native)

Proyek ini **belum** menyertakan tiga komponen inti berikut sehingga berguna sebagai acuan bagi pengembang yang ingin membangun versi native Linux:

- **Backend Sistem Operasi (Filesystem API):** Tidak ada kode yang berinteraksi dengan kernel Linux untuk membaca, menulis, memindahkan, atau menghapus file asli.
  - *Yang perlu ditambahkan:* Backend Rust (`std::fs`, `tokio::fs`, dan `notify` untuk *file watcher* real-time di Tauri), atau modul `fs` Node.js (Electron), serta dukungan *Trash* (`trash` crate / spesifikasi FreeDesktop Trash) dan penanganan izin POSIX (`chmod`/`chown`).
- **Integrasi Native (Desktop API):** Tidak menggunakan framework aplikasi desktop native (seperti Qt/PyQt, GTK, atau Tauri/Rust) yang diperlukan untuk aplikasi file manager Linux yang stabil.
  - *Yang perlu ditambahkan:* Layer desktop native (misalnya **Tauri + Rust** untuk mempertahankan UI React ini, atau porting ke **GTK 4 / Libadwaita**, **Qt 6 / QML**, maupun **GPUI**), ditambah integrasi XDG (`xdg-open`, `xdg-mime`, drag-and-drop antar jendela, clipboard sistem, thumbnailer `tumbler`/`ffmpegthumbnailer`, dan *desktop portal*).
- **Manajemen Proses & Mount:** Tidak memiliki logika untuk mendeteksi mount points sistem, zram, atau partisi secara real-time.
  - *Yang perlu ditambahkan:* Pembacaan `/proc/mounts` (atau `findmnt -J` / `lsblk -J`), pemantauan `zram` melalui `zramctl` / `/sys/block/zram*`, serta deteksi *hotplug* perangkat USB/NVMe lewat `udisks2` (D-Bus) atau `udev` agar sidebar **Drive & Mount** selalu akurat dan mendukung mount/unmount langsung.

---

## ✨ Fitur Utama

- **Sinkronisasi Warna Material You Dinamis**  
  Pilih salah satu dari 4 wallpaper (**Glacial Orbit**, **Crimson Nebula**, **Emerald Matrix**, **Amber Dune**) untuk mengubah seluruh warna aksen, permukaan, dan isi `scheme.json` secara instan.
- **Panel Ganda / Dual Pane (`F3`)** *(terinspirasi RustyFiles)*  
  Tampilkan dua panel direktori secara berdampingan untuk navigasi cepat antar folder dan arsip.
- **Quick Look Instan (`Space`)** *(terinspirasi RustyFiles)*  
  Tekan `Space` pada berkas terpilih untuk langsung membuka pratinjau/editor tanpa klik ganda.
- **Riwayat Undo (`Ctrl + Z`)** *(terinspirasi RustyFiles)*  
  Urungkan aksi ubah nama, hapus, buat baru, duplikat, dan penyimpanan suntingan (hingga 20 langkah terakhir).
- **Jelajahi Arsip sebagai Folder** *(terinspirasi RustyFiles)*  
  Klik ganda berkas `.tar.zst` atau `.tar.gz` (contoh: `caelestia-shell-2.5.0.tar.zst` dan `dotfiles-backup-2026.tar.gz`) untuk melihat isinya langsung seperti direktori.
- **Navigasi Multi-Tab & Breadcrumb**  
  Buka banyak tab (`Ctrl + T`), tutup tab, naik ke folder induk, dan lompat lewat breadcrumb yang dapat diklik.
- **Sidebar Rail yang Dapat Dilipat**  
  Akses cepat ke **Direktori Sistem**, **Drive & Mount**, serta filter **Tag & Riwayat** (`lua`, `json`).
- **Tampilan Grid & Daftar (Sortable)**  
  Beralih antara kartu Grid (dengan thumbnail wallpaper) dan tampilan Daftar yang dapat diurutkan berdasarkan **Nama**, **Izin**, **Dimodifikasi**, dan **Ukuran**.
- **Pencarian Wildcard & Inline Rename (`F2`)**  
  Mendukung pencarian ekstensi seperti `*.lua`, `*.json`, dan `hypr*`, serta ubah nama langsung di tempat (`F2` atau klik ganda nama berkas).
- **Ekspor Tema Terintegrasi**  
  Klik tombol **Ekspor Tema** di header untuk menyalin atau mengunduh `theme.toml` (RustyFiles), `install.sh` (Linux/Arch), `gtk.css` (Thunar), template **Matugen**, dan konfigurasi **Hyprland**.

---

## ⌨️ Pintasan Keyboard

| Pintasan | Aksi |
| :--- | :--- |
| `Space` | Quick Look — pratinjau cepat berkas terpilih |
| `F2` | Ubah nama berkas/folder terpilih |
| `F3` | Aktifkan / tutup Panel Ganda (Dual Pane) |
| `Ctrl + Z` / `Cmd + Z` | Urungkan (Undo) aksi terakhir |
| `Ctrl + T` / `Cmd + T` | Buka tab direktori baru |
| `Enter` | Masuk ke folder / arsip atau buka pratinjau berkas |
| `Delete` | Hapus berkas/folder terpilih |
| `Escape` | Tutup modal / batalkan ubah nama / tutup menu konteks |
| Klik Kanan | Menu konteks (Buka, Terapkan Wallpaper, Ubah Nama, Duplikat, Salin Path, Hapus) |

---

## 🐧 Cara Instalasi & Menjalankan di Arch Linux

### A. Menjalankan Aplikasi Web (Lokal)

1. Pasang dependensi sistem dengan `pacman`:

   ```bash
   sudo pacman -Syu
   sudo pacman -S --needed git nodejs npm
   ```

2. Clone repositori dan pasang paket:

   ```bash
   git clone https://github.com/<username>/<repo>.git
   cd <repo>
   npm install
   ```

3. Jalankan dev server:

   ```bash
   npm run dev
   ```

   Buka di browser: `http://localhost:3000`

4. Perintah tambahan:

   ```bash
   npm run build    # Build produksi ke folder dist/
   npm run preview  # Pratinjau hasil build produksi
   npm run lint     # Pemeriksaan tipe TypeScript
   ```

### B. Memasang Tema ke Thunar (GTK 3) & RustyFiles

Skrip `scripts/install.sh` disediakan sebagai padanan Linux/Arch dari skrip Windows `.\scripts\install.ps1` milik RustyFiles:

```bash
chmod +x scripts/install.sh
./scripts/install.sh
```

Skrip ini akan:
- Memasang font (`Ubuntu`, `Space Grotesk`, `Space Mono`) dan dependensi build Wayland/Rust di Arch Linux.
- Menyalin tema **RustyFiles** ke `~/.config/rustyfiles/themes/caelestia-files/theme.toml`.
- Menyalin tema **Thunar GTK 3** ke `~/.themes/Caelestia-Files/gtk-3.0/gtk.css` dan menambahkan `@import` ke `~/.config/gtk-3.0/gtk.css`.
- Menyalin template dinamis **Matugen** ke `~/.config/matugen/templates/`.

Untuk ikut mencoba meng-clone dan membangun **`gelenmedya/rustyfiles`** dari source (eksperimental di Linux):

```bash
BUILD_RUSTYFILES=1 ./scripts/install.sh
```

Jika hanya ingin memasang tema **Thunar GTK 3** saja:

```bash
cd themes/thunar-caelestia
chmod +x install-thunar-theme.sh
./install-thunar-theme.sh
```

### C. Sinkronisasi Otomatis Wallpaper Caelestia Shell (Matugen)

Tambahkan ke `~/.config/matugen/config.toml`:

```toml
# Sinkronisasi otomatis ke RustyFiles
[templates.rustyfiles]
input_path = "~/.config/matugen/templates/rustyfiles-theme.toml"
output_path = "~/.config/rustyfiles/themes/caelestia-files/theme.toml"

# Sinkronisasi otomatis ke Thunar (GTK 3)
[templates.thunar]
input_path = "~/.config/matugen/templates/thunar-caelestia.css"
output_path = "~/.config/gtk-3.0/gtk.css"
post_hook = "pkill -USR1 thunar || true"
```

### D. Aturan Hyprland (Opsional)

Lihat file `themes/thunar-caelestia/thunar-hyprland.conf` untuk efek opacity kaca, blur, dan keybind `SUPER + E` di `~/.config/hypr/hyprland.conf` atau `hypr-user.lua`.

---

## 🔧 Panduan Memodifikasi Sendiri

Jika Anda ingin mengkustomisasi atau mengembangkan proyek ini lebih lanjut:

- **Menambah atau mengubah wallpaper & palet warna** → edit `WALLPAPERS` dan `WALLPAPER_ORDER` di `src/data/initialData.ts`. Simpan gambar baru di `src/assets/images/`.
- **Menambah folder/berkas contoh atau isi arsip** → edit `INITIAL_VFS` dan `PARENT_PATH_MAP` di `src/data/initialData.ts`.
- **Menyesuaikan token warna & font** → edit variabel CSS `--dyn-*` di `src/index.css` dan import font di `index.html`.
- **Mengubah output tema RustyFiles, Thunar GTK 3, Matugen, atau `install.sh`** → edit fungsi generator di `src/utils/thunarTheme.ts` (dan berkas statis padanannya di `themes/` dan `scripts/`).
- **Menambah fitur filesystem asli (Tauri / Electron)** → ganti pembacaan/penulisan `vfs` dan `localStorage` di `src/App.tsx` dengan *command* Rust/IPC Electron untuk membaca direktori nyata, menyalin, memindahkan, dan menghapus berkas.

---

## 📂 Struktur Proyek

```text
├── index.html                          # Entry point HTML & Google Fonts
├── metadata.json                       # Metadata aplikasi
├── package.json                        # Dependensi & skrip npm
├── vite.config.ts                      # Konfigurasi Vite & Tailwind CSS v4
├── scripts/
│   └── install.sh                      # Installer Arch Linux (tema RustyFiles, Thunar, & Matugen)
├── themes/
│   ├── rustyfiles-caelestia/
│   │   ├── theme.toml                  # Tema RustyFiles (Glacial Orbit)
│   │   └── rustyfiles-matugen.toml     # Template dinamis Matugen untuk RustyFiles
│   └── thunar-caelestia/
│       ├── gtk.css                     # Tema GTK 3 Thunar (Glacial Orbit)
│       ├── thunar-caelestia.css        # Template dinamis Matugen untuk Thunar
│       ├── install-thunar-theme.sh     # Installer khusus Thunar GTK 3
│       └── thunar-hyprland.conf        # Snippet blur, opacity, & keybind Hyprland
└── src/
    ├── main.tsx                        # Bootstrap React
    ├── index.css                       # Token Tailwind v4 & variabel Material You
    ├── App.tsx                         # State utama, Dual Pane, Undo, Quick Look, & VFS
    ├── assets/images/                  # 4 wallpaper bawaan & gambar pratinjau README
    ├── types/files.ts                  # Tipe TypeScript
    ├── data/initialData.ts             # Data VFS awal, arsip, & palet wallpaper
    ├── utils/thunarTheme.ts            # Generator gtk.css, theme.toml, Matugen, & install.sh
    └── components/
        ├── TopBar.tsx                  # Header SCI-HUD, pencarian wildcard, & Ekspor Tema
        ├── WallpaperSyncBar.tsx        # Pemilih wallpaper & sinkronisasi Material You
        ├── Sidebar.tsx                 # Rail direktori, drive, & filter tag
        ├── TabStrip.tsx                # Bilah tab direktori terbuka
        ├── BreadcrumbBar.tsx           # Breadcrumb, Undo, Dual Pane, buat baru, & toggle view
        ├── FileViewport.tsx            # Tampilan Grid & Daftar (inline rename & sorting)
        ├── FilePreviewModal.tsx        # Quick Look / editor berkas & pratinjau wallpaper
        ├── ThunarThemeModal.tsx        # Modal ekspor tema RustyFiles, Thunar, & Linux
        ├── ContextMenu.tsx             # Menu konteks klik kanan
        ├── NewItemModal.tsx            # Dialog buat berkas/folder baru
        ├── FileIcon.tsx                # Pemetaan ikon berkas (Lucide React)
        └── StatusFooter.tsx            # Bilah status aksi bawah
```

---

## 🛠️ Teknologi yang Digunakan

- **React 19** & **TypeScript**
- **Vite** (build tool & dev server)
- **Tailwind CSS v4** dengan variabel CSS dinamis Material You
- **Lucide React** untuk ikon antarmuka
- **Google Fonts**: `Space Grotesk`, `Ubuntu`, dan `Space Mono`
- **LocalStorage API** untuk persistensi tema dan perubahan VFS

---

## 📝 Lisensi

Proyek ini dirilis dengan lisensi **Apache-2.0**. Silakan sesuaikan kembali berkas lisensi jika diperlukan untuk repositori GitHub Anda.
