import type { FileEntry, FileTab, VirtualFileSystem, WallpaperId, WallpaperTheme } from '../types/files';

export const WALLPAPERS: Record<WallpaperId, WallpaperTheme> = {
  glacial: {
    id: 'glacial',
    name: 'Glacial Orbit',
    fileName: 'wall_glacial_orbit.jpg',
    img: '/src/assets/images/wall_glacial_orbit_1798444549779.jpg',
    variant: 'Tonal Spot',
    hex: '#8ED5FF',
    primary: '#8ED5FF',
    onPrimary: '#00354A',
    container: '#214B61',
    onContainer: '#D6F0FF',
    secondary: '#A4CCE6',
    tertiary: '#FFC176',
    surface: '#0F1418',
    surfaceLowest: '#0A0F12',
    surfaceLow: '#171C20',
    surfaceMid: '#1B2024',
    surfaceHigh: '#252B2E',
    surfaceHighest: '#303539',
    outlineVariant: '#3E484F',
  },
  crimson: {
    id: 'crimson',
    name: 'Crimson Nebula',
    fileName: 'wall_crimson_nebula.jpg',
    img: '/src/assets/images/wall_crimson_nebula_1798444550155.jpg',
    variant: 'Expressive',
    hex: '#FDA4AF',
    primary: '#FDA4AF',
    onPrimary: '#4C0519',
    container: '#5C1D2E',
    onContainer: '#FFE4E8',
    secondary: '#F5B7C1',
    tertiary: '#FCD34D',
    surface: '#160E12',
    surfaceLowest: '#100A0D',
    surfaceLow: '#1F1419',
    surfaceMid: '#26191F',
    surfaceHigh: '#322129',
    surfaceHighest: '#3E2A33',
    outlineVariant: '#533A45',
  },
  emerald: {
    id: 'emerald',
    name: 'Emerald Matrix',
    fileName: 'wall_emerald_matrix.jpg',
    img: '/src/assets/images/wall_emerald_matrix_1798444549527.jpg',
    variant: 'Fidelity',
    hex: '#6EE7B7',
    primary: '#6EE7B7',
    onPrimary: '#022C22',
    container: '#134E3A',
    onContainer: '#D1FAE5',
    secondary: '#9ED8C1',
    tertiary: '#FCD34D',
    surface: '#0C1512',
    surfaceLowest: '#080F0C',
    surfaceLow: '#131F1B',
    surfaceMid: '#182621',
    surfaceHigh: '#20332C',
    surfaceHighest: '#2A4038',
    outlineVariant: '#364F46',
  },
  amber: {
    id: 'amber',
    name: 'Amber Dune',
    fileName: 'wall_amber_dune.jpg',
    img: '/src/assets/images/wall_amber_dune_1798444549923.jpg',
    variant: 'Vibrant',
    hex: '#FCD34D',
    primary: '#FCD34D',
    onPrimary: '#451A03',
    container: '#5C3A0B',
    onContainer: '#FEF3C7',
    secondary: '#E6CC80',
    tertiary: '#FDBA74',
    surface: '#16130D',
    surfaceLowest: '#100D08',
    surfaceLow: '#1F1B13',
    surfaceMid: '#262118',
    surfaceHigh: '#332C20',
    surfaceHighest: '#3F3729',
    outlineVariant: '#524735',
  },
};

export const WALLPAPER_ORDER: WallpaperId[] = ['glacial', 'crimson', 'emerald', 'amber'];

export const INITIAL_VFS: VirtualFileSystem = {
  '~/.config/caelestia': [
    {
      id: 'f1',
      name: 'hypr-vars.lua',
      type: 'Skrip Konfigurasi Lua',
      icon: 'code',
      size: '4.2 KB',
      sizeBytes: 4301,
      perms: '-rw-r--r--',
      modified: '27 Des 21:04',
      modifiedSort: 1798405440,
      tag: 'lua',
      preview: `-- Hyprland Variables · Caelestia Shell
local terminal = "foot"
local browser = "zen-browser"
local fileManager = "caelestia-files"
local shell = "caelestia"

-- Dynamic Material You border sync
return {
  terminal = terminal,
  browser = browser,
  fileManager = fileManager,
  gaps_in = 6,
  gaps_out = 12,
  border_size = 2,
  rounding = 10,
  active_border = "rgba(8ed5ffee) rgba(214b61ee) 45deg",
  inactive_border = "rgba(3e484f66)",
  blur = {
    enabled = true,
    size = 6,
    passes = 3,
    vibrancy = 0.22,
  },
}`,
    },
    {
      id: 'f2',
      name: 'hypr-user.lua',
      type: 'Aturan Jendela Hyprland',
      icon: 'code',
      size: '2.8 KB',
      sizeBytes: 2867,
      perms: '-rw-r--r--',
      modified: '27 Des 20:41',
      modifiedSort: 1798404060,
      tag: 'lua',
      preview: `-- Aturan Jendela & Monitor Kustom
hl.monitor("DP-1", "2560x1440@165", "0x0", 1)
hl.monitor("HDMI-A-1", "1920x1080@60", "2560x0", 1)

-- Jendela mengambang untuk Caelestia Files
hl.windowrule("float", "caelestia-files")
hl.windowrule("size 1200 760", "caelestia-files")
hl.windowrule("center", "caelestia-files")
hl.windowrule("opacity 0.94 0.88", "caelestia-files")

-- Shortcut utama
hl.bind("SUPER + E", "exec", "caelestia-files")
hl.bind("SUPER + W", "exec", "caelestia wallpaper next")`,
    },
    {
      id: 'f3',
      name: 'shell.json',
      type: 'Konfigurasi Quickshell',
      icon: 'data_object',
      size: '6.1 KB',
      sizeBytes: 6246,
      perms: '-rw-r--r--',
      modified: '27 Des 19:55',
      modifiedSort: 1798401300,
      tag: 'json',
      preview: `{
  "bar": {
    "persistent": true,
    "position": "left",
    "workspaces": {
      "shown": 5,
      "activeIndicator": true
    }
  },
  "appearance": {
    "blur": true,
    "transparency": 0.86,
    "fontFamily": "Space Grotesk",
    "monoFamily": "Space Mono"
  },
  "launcher": {
    "fuzzy": true,
    "maxShown": 8
  },
  "notifications": {
    "timeout": 4500,
    "compact": false
  }
}`,
    },
    {
      id: 'f4',
      name: 'scheme.json',
      type: 'Palet Material You Aktif',
      icon: 'palette',
      size: '3.4 KB',
      sizeBytes: 3482,
      perms: '-rw-r--r--',
      modified: '27 Des 21:10',
      modifiedSort: 1798405800,
      tag: 'json',
      preview: `{
  "scheme": "dynamic",
  "source": "wall_glacial_orbit.jpg",
  "variant": "tonal_spot",
  "mode": "dark",
  "palette": {
    "primary": "#8ED5FF",
    "onPrimary": "#00354A",
    "primaryContainer": "#214B61",
    "surface": "#0F1418",
    "surfaceLow": "#171C20",
    "surfaceMid": "#1B2024",
    "surfaceHigh": "#252B2E"
  }
}`,
    },
    {
      id: 'f5',
      name: 'cli.json',
      type: 'Pengaturan caelestia-cli',
      icon: 'terminal',
      size: '1.5 KB',
      sizeBytes: 1536,
      perms: '-rw-r--r--',
      modified: '26 Des 14:20',
      modifiedSort: 1798294800,
      tag: 'json',
      preview: `{
  "wallpaperDir": "~/Pictures/Wallpapers",
  "schemeOutput": "~/.config/caelestia/scheme.json",
  "theme": {
    "enableHypr": true,
    "enableTerm": true,
    "enableGtk": true,
    "enableQt": true,
    "enableDiscord": false
  },
  "screenshot": {
    "saveDir": "~/Pictures/Screenshots",
    "format": "png"
  }
}`,
    },
    {
      id: 'f6',
      name: 'wallpapers',
      type: 'Direktori · 4 berkas',
      icon: 'folder',
      size: '48.4 MB',
      sizeBytes: 50751078,
      perms: 'drwxr-xr-x',
      modified: '27 Des 18:30',
      modifiedSort: 1798396200,
      isDir: true,
      targetPath: '~/.config/caelestia/wallpapers',
      preview: 'Direktori berisi 4 wallpaper aktif Caelestia.',
    },
    {
      id: 'f7',
      name: 'theme-sync.sh',
      type: 'Skrip Otomasi Fish/Bash',
      icon: 'terminal',
      size: '1.1 KB',
      sizeBytes: 1126,
      perms: '-rwxr-xr-x',
      modified: '25 Des 09:12',
      modifiedSort: 1798189920,
      preview: `#!/usr/bin/env bash
set -euo pipefail

# Sinkronisasi skema warna Material You ke seluruh komponen
echo "[caelestia] Membaca wallpaper aktif..."
caelestia scheme dyn --notify

# Muat ulang konfigurasi Hyprland & Quickshell
hyprctl reload
pkill -USR1 quickshell || true

echo "[caelestia] Tema berhasil disinkronkan."`,
    },
    {
      id: 'f8',
      name: 'quickshell-hud.qml',
      type: 'Komponen Antarmuka QML',
      icon: 'deployed_code',
      size: '9.7 KB',
      sizeBytes: 9933,
      perms: '-rw-r--r--',
      modified: '27 Des 17:02',
      modifiedSort: 1798390920,
      preview: `import QtQuick
import Quickshell
import Quickshell.Wayland

PanelWindow {
  id: hudRoot
  color: Colors.surface
  anchors {
    top: true
    left: true
    right: true
  }
  implicitHeight: 48

  Rectangle {
    anchors.fill: parent
    color: Qt.alpha(Colors.surfaceContainerLow, 0.88)
    border.color: Colors.outlineVariant
    border.width: 1
  }
}`,
    },
  ],
  '~/.config/caelestia/wallpapers': [
    {
      id: 'w1',
      name: 'wall_glacial_orbit.jpg',
      type: 'Wallpaper · Tonal Spot',
      icon: 'image',
      size: '12.1 MB',
      sizeBytes: 12687769,
      perms: '-rw-r--r--',
      modified: '27 Des 18:30',
      modifiedSort: 1798396200,
      wallpaperId: 'glacial',
      preview: 'Resolusi 3840x2160 · Seed #8ED5FF · Tonal Spot\nCincin orbital glasial di atas cakrawala eksoplanet beku.',
    },
    {
      id: 'w2',
      name: 'wall_crimson_nebula.jpg',
      type: 'Wallpaper · Expressive',
      icon: 'image',
      size: '11.8 MB',
      sizeBytes: 12373196,
      perms: '-rw-r--r--',
      modified: '27 Des 18:28',
      modifiedSort: 1798396080,
      wallpaperId: 'crimson',
      preview: 'Resolusi 3840x2160 · Seed #FDA4AF · Expressive\nAwan nebula merah mawar lembut di ruang angkasa obsidian.',
    },
    {
      id: 'w3',
      name: 'wall_emerald_matrix.jpg',
      type: 'Wallpaper · Fidelity',
      icon: 'image',
      size: '12.4 MB',
      sizeBytes: 13002342,
      perms: '-rw-r--r--',
      modified: '27 Des 18:25',
      modifiedSort: 1798395900,
      wallpaperId: 'emerald',
      preview: 'Resolusi 3840x2160 · Seed #6EE7B7 · Fidelity\nMonolit kristal zamrud di tengah hutan berkabut senja.',
    },
    {
      id: 'w4',
      name: 'wall_amber_dune.jpg',
      type: 'Wallpaper · Vibrant',
      icon: 'image',
      size: '12.1 MB',
      sizeBytes: 12687769,
      perms: '-rw-r--r--',
      modified: '27 Des 18:20',
      modifiedSort: 1798395600,
      wallpaperId: 'amber',
      preview: 'Resolusi 3840x2160 · Seed #FCD34D · Vibrant\nHamparan bukit pasir senja keemasan di bawah langit malam.',
    },
  ],
  '~/Home': [
    {
      id: 'h1',
      name: '.config',
      type: 'Direktori · Caelestia',
      icon: 'folder',
      size: '124 MB',
      sizeBytes: 130023424,
      perms: 'drwxr-xr-x',
      modified: '27 Des 21:00',
      modifiedSort: 1798405200,
      isDir: true,
      targetPath: '~/.config/caelestia',
      preview: 'Konfigurasi desktop & dotfiles Arch Linux.',
    },
    {
      id: 'h2',
      name: 'Downloads',
      type: 'Direktori · 3 berkas',
      icon: 'folder',
      size: '3.4 GB',
      sizeBytes: 3650722201,
      perms: 'drwxr-xr-x',
      modified: '27 Des 15:40',
      modifiedSort: 1798386000,
      isDir: true,
      targetPath: '~/Downloads',
      preview: 'Unduhan paket AUR & citra ISO.',
    },
    {
      id: 'h3',
      name: 'Documents',
      type: 'Direktori · 2 berkas',
      icon: 'folder',
      size: '18.5 MB',
      sizeBytes: 19398656,
      perms: 'drwxr-xr-x',
      modified: '24 Des 10:15',
      modifiedSort: 1798107300,
      isDir: true,
      targetPath: '~/Documents',
      preview: 'Catatan konfigurasi Hyprland.',
    },
    {
      id: 'h4',
      name: '.zshrc',
      type: 'Konfigurasi Shell',
      icon: 'terminal',
      size: '3.1 KB',
      sizeBytes: 3174,
      perms: '-rw-r--r--',
      modified: '20 Des 11:05',
      modifiedSort: 1797764700,
      preview: `export PATH="$HOME/.local/bin:$PATH"
export EDITOR="nvim"
export QT_QPA_PLATFORM="wayland"

alias ll="eza -la --icons --group-directories-first"
alias cael="caelestia"
alias reload="hyprctl reload"

eval "$(starship init zsh)"`,
    },
  ],
  '~/Downloads': [
    {
      id: 'd1',
      name: 'archlinux-2026.12.01-x86_64.iso',
      type: 'Citra Disk ISO',
      icon: 'album',
      size: '1.18 GB',
      sizeBytes: 1267015352,
      perms: '-rw-r--r--',
      modified: '27 Des 15:40',
      modifiedSort: 1798386000,
      preview: 'Arch Linux Official ISO · x86_64\nSHA256: 9f4c8b1d...7e20aa18 (Terverifikasi)\nKernel: Linux 6.12 LTS',
    },
    {
      id: 'd2',
      name: 'caelestia-shell-2.5.0.tar.zst',
      type: 'Arsip Paket AUR (bisa dibuka)',
      icon: 'folder_zip',
      size: '24.6 MB',
      sizeBytes: 25794969,
      perms: '-rw-r--r--',
      modified: '27 Des 12:18',
      modifiedSort: 1798373880,
      isArchive: true,
      targetPath: '~/Downloads/caelestia-shell-2.5.0.tar.zst',
      preview: 'Paket AUR caelestia-shell 2.5.0\nKompresi: zstd level 19\nDependensi: quickshell-git, hyprland, matugen',
    },
    {
      id: 'd3',
      name: 'quickshell-git.pkg.tar.zst',
      type: 'Paket Pacman (bisa dibuka)',
      icon: 'folder_zip',
      size: '18.2 MB',
      sizeBytes: 19084083,
      perms: '-rw-r--r--',
      modified: '25 Des 16:30',
      modifiedSort: 1798216200,
      isArchive: true,
      targetPath: '~/Downloads/quickshell-git.pkg.tar.zst',
      preview: 'Build Quickshell Wayland Qt6\nTarget: /usr/bin/quickshell\nStatus tanda tangan: Valid',
    },
  ],
  '~/Downloads/caelestia-shell-2.5.0.tar.zst': [
    {
      id: 'arch-c1',
      name: 'PKGBUILD',
      type: 'Skrip Build Arch',
      icon: 'terminal',
      size: '1.8 KB',
      sizeBytes: 1843,
      perms: '-rw-r--r--',
      modified: '27 Des 12:18',
      modifiedSort: 1798373880,
      preview: `pkgname=caelestia-shell
pkgver=2.5.0
pkgrel=1
pkgdesc="Desktop shell Material You berbasis Quickshell untuk Hyprland"
arch=('x86_64' 'aarch64')
depends=('quickshell-git' 'hyprland' 'matugen' 'ttf-space-grotesk')`,
    },
    {
      id: 'arch-c2',
      name: 'shell.qml',
      type: 'Komponen Antarmuka QML',
      icon: 'deployed_code',
      size: '14.2 KB',
      sizeBytes: 14541,
      perms: '-rw-r--r--',
      modified: '27 Des 12:18',
      modifiedSort: 1798373880,
      preview: `import Quickshell
import Quickshell.Hyprland

ShellRoot {
  // Sinkronisasi warna Material You otomatis
  Component.onCompleted: console.log("Caelestia Shell aktif")
}`,
    },
    {
      id: 'arch-c3',
      name: 'theme.toml',
      type: 'Manifest Tema RustyFiles',
      icon: 'palette',
      size: '2.4 KB',
      sizeBytes: 2457,
      perms: '-rw-r--r--',
      modified: '27 Des 12:18',
      modifiedSort: 1798373880,
      preview: `[meta]
name = "Caelestia Files"
font = "Ubuntu"
mono_font = "Space Mono"
text_percent = 100

[dark]
bg = "#0F1418"
panel = "#171C20"
accent = "#8ED5FF"`,
    },
  ],
  '~/Downloads/quickshell-git.pkg.tar.zst': [
    {
      id: 'arch-q1',
      name: '.PKGINFO',
      type: 'Metadata Paket Pacman',
      icon: 'description',
      size: '642 B',
      sizeBytes: 642,
      perms: '-rw-r--r--',
      modified: '25 Des 16:30',
      modifiedSort: 1798216200,
      preview: `pkgname = quickshell-git
pkgver = 0.2.0.r412-1
pkgdesc = Flexible toolkit for making desktop shells with QtQuick
arch = x86_64
depend = qt6-base
depend = wayland`,
    },
    {
      id: 'arch-q2',
      name: 'quickshell',
      type: 'Biner ELF x86_64',
      icon: 'terminal',
      size: '16.4 MB',
      sizeBytes: 17196646,
      perms: '-rwxr-xr-x',
      modified: '25 Des 16:30',
      modifiedSort: 1798216200,
      preview: 'Biner executable Wayland Qt6 (/usr/bin/quickshell)\nUkuran terkompresi: 16.4 MB',
    },
  ],
  '~/Documents': [
    {
      id: 'doc1',
      name: 'catatan-hyprland.md',
      type: 'Dokumen Markdown',
      icon: 'description',
      size: '8.4 KB',
      sizeBytes: 8601,
      perms: '-rw-r--r--',
      modified: '24 Des 10:15',
      modifiedSort: 1798107300,
      preview: `# Keybinds Caelestia + Hyprland

- \`Super + T\` → Buka terminal (foot)
- \`Super + E\` → Buka Caelestia Files
- \`Super + W\` → Ganti wallpaper & sinkronisasi Material You
- \`Super + Space\` → Buka launcher aplikasi
- \`Super + Q\` → Tutup jendela aktif

## Catatan Tema
Pastikan \`caelestia scheme dyn\` dijalankan setelah menambah wallpaper baru di \`~/.config/caelestia/wallpapers\`.`,
    },
    {
      id: 'doc2',
      name: 'keymap-arch.txt',
      type: 'Berkas Teks',
      icon: 'description',
      size: '2.1 KB',
      sizeBytes: 2150,
      perms: '-rw-r--r--',
      modified: '22 Des 08:45',
      modifiedSort: 1797929100,
      preview: `Daftar Pintasan Caelestia Files
--------------------------------
F2        : Ubah nama item terpilih
Ctrl+T    : Buka tab direktori baru
Enter     : Buka folder / pratinjau file
Delete    : Hapus item terpilih
Escape    : Tutup pratinjau / batal ubah nama
Klik Kanan: Menu konteks lengkap`,
    },
  ],
  '/mnt/nvme-data': [
    {
      id: 'n1',
      name: 'dotfiles-backup-2026.tar.gz',
      type: 'Arsip Terkompresi (bisa dibuka)',
      icon: 'folder_zip',
      size: '312 MB',
      sizeBytes: 327155712,
      perms: '-rw-r--r--',
      modified: '27 Des 08:00',
      modifiedSort: 1798358400,
      isArchive: true,
      targetPath: '/mnt/nvme-data/dotfiles-backup-2026.tar.gz',
      preview: 'Cadangan lengkap ~/.config (Hyprland, Caelestia, Foot, Neovim, Zsh)\nTotal berkas: 1,428 item\nRasio kompresi: 41.2%',
    },
  ],
  '/mnt/nvme-data/dotfiles-backup-2026.tar.gz': [
    {
      id: 'arch-b1',
      name: 'hyprland.conf',
      type: 'Konfigurasi Hyprland',
      icon: 'code',
      size: '5.3 KB',
      sizeBytes: 5427,
      perms: '-rw-r--r--',
      modified: '27 Des 07:55',
      modifiedSort: 1798358100,
      preview: `# Cadangan hyprland.conf (2026)
bind = SUPER, E, exec, rustyfiles
windowrulev2 = opacity 0.94 0.88, class:^(rustyfiles|thunar)$`,
    },
    {
      id: 'arch-b2',
      name: 'config.toml',
      type: 'Konfigurasi Matugen',
      icon: 'data_object',
      size: '1.2 KB',
      sizeBytes: 1228,
      perms: '-rw-r--r--',
      modified: '27 Des 07:55',
      modifiedSort: 1798358100,
      preview: `[templates.rustyfiles]
input_path = "~/.config/matugen/templates/rustyfiles-theme.toml"
output_path = "~/.config/rustyfiles/themes/caelestia-files/theme.toml"`,
    },
  ],
  '/run/media/arch-usb': [
    {
      id: 'u1',
      name: 'install-caelestia.sh',
      type: 'Skrip Instalasi',
      icon: 'terminal',
      size: '3.9 KB',
      sizeBytes: 3993,
      perms: '-rwxr-xr-x',
      modified: '15 Des 14:22',
      modifiedSort: 1797344520,
      preview: `#!/usr/bin/env bash
set -euo pipefail

# Instalasi cepat dotfiles Caelestia di Arch Linux
paru -S --needed caelestia-shell hyprland quickshell-git foot
mkdir -p ~/.config/caelestia/wallpapers
cp -r ./config/* ~/.config/caelestia/

echo "Selesai! Jalankan ulang sesi Hyprland."`,
    },
  ],
};

export const INITIAL_TABS: FileTab[] = [
  { id: 't1', path: '~/.config/caelestia', label: 'caelestia', icon: 'folder_open' },
  { id: 't2', path: '~/Downloads', label: 'Downloads', icon: 'download' },
];

export interface SidebarPlace {
  path: string;
  label: string;
  icon: 'tune' | 'home' | 'download' | 'description';
}

export const SYSTEM_PLACES: SidebarPlace[] = [
  { path: '~/.config/caelestia', label: 'Caelestia Config', icon: 'tune' },
  { path: '~/Home', label: 'Home (/home/arch)', icon: 'home' },
  { path: '~/Downloads', label: 'Downloads', icon: 'download' },
  { path: '~/Documents', label: 'Documents', icon: 'description' },
];

export interface DriveMount {
  path: string;
  label: string;
  icon: 'hard_drive' | 'usb';
  meta: string;
}

export const DRIVE_MOUNTS: DriveMount[] = [
  { path: '/mnt/nvme-data', label: 'NVMe Data', icon: 'hard_drive', meta: '72%' },
  { path: '/run/media/arch-usb', label: 'ARCH_LIVE', icon: 'usb', meta: 'EXT4' },
];

export const PARENT_PATH_MAP: Record<string, string> = {
  '~/.config/caelestia/wallpapers': '~/.config/caelestia',
  '~/.config/caelestia': '~/Home',
  '~/Downloads': '~/Home',
  '~/Downloads/caelestia-shell-2.5.0.tar.zst': '~/Downloads',
  '~/Downloads/quickshell-git.pkg.tar.zst': '~/Downloads',
  '~/Documents': '~/Home',
  '/mnt/nvme-data': '~/Home',
  '/mnt/nvme-data/dotfiles-backup-2026.tar.gz': '/mnt/nvme-data',
  '/run/media/arch-usb': '~/Home',
  '~/Home': '~/Home',
};

export function getParentPath(path: string): string {
  if (PARENT_PATH_MAP[path]) return PARENT_PATH_MAP[path];
  const parts = path.split('/').filter(Boolean);
  if (parts.length <= 1) return '~/Home';
  parts.pop();
  const joined = path.startsWith('~') ? parts.join('/') : '/' + parts.join('/');
  return joined || '~/Home';
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb.toFixed(1)} MB`;
  return `${(mb / 1024).toFixed(2)} GB`;
}

export function formatNowIndonesian(): string {
  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const day = String(now.getDate()).padStart(2, '0');
  const month = months[now.getMonth()];
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${day} ${month} ${hh}:${mm}`;
}

export function getTabIconForPath(path: string): FileTab['icon'] {
  if (path.includes('Downloads')) return 'download';
  if (path.includes('Documents')) return 'description';
  if (path.includes('nvme')) return 'hard_drive';
  if (path.includes('usb')) return 'usb';
  if (path === '~/Home') return 'home';
  return 'folder_open';
}

export function inferFileMeta(name: string): Pick<FileEntry, 'type' | 'icon'> & { tag?: 'lua' | 'json' } {
  const lower = name.toLowerCase();
  if (lower.endsWith('.lua')) return { type: 'Skrip Konfigurasi Lua', icon: 'code', tag: 'lua' };
  if (lower.endsWith('.json')) return { type: 'Berkas Konfigurasi JSON', icon: 'data_object', tag: 'json' };
  if (lower.endsWith('.sh') || lower.endsWith('.zsh')) return { type: 'Skrip Shell', icon: 'terminal' };
  if (lower.endsWith('.qml')) return { type: 'Komponen Antarmuka QML', icon: 'deployed_code' };
  if (lower.endsWith('.jpg') || lower.endsWith('.png') || lower.endsWith('.webp')) {
    return { type: 'Berkas Gambar', icon: 'image' };
  }
  if (lower.endsWith('.zip') || lower.endsWith('.zst') || lower.endsWith('.gz')) {
    return { type: 'Arsip Terkompresi', icon: 'folder_zip' };
  }
  if (lower.endsWith('.iso')) return { type: 'Citra Disk ISO', icon: 'album' };
  return { type: 'Berkas Teks', icon: 'description' };
}
