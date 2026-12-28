#!/usr/bin/env bash
set -euo pipefail

# Installer Caelestia Files GTK3 Theme untuk Thunar (Arch Linux + Hyprland)

GTK_DIR="$HOME/.config/gtk-3.0"
THEME_DIR="$HOME/.themes/Caelestia-Files/gtk-3.0"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [ ! -f "$SCRIPT_DIR/gtk.css" ]; then
  echo "[error] File gtk.css tidak ditemukan di folder yang sama dengan skrip ini."
  exit 1
fi

echo "[1/4] Membuat direktori GTK3..."
mkdir -p "$GTK_DIR" "$THEME_DIR"

if [ -f "$GTK_DIR/gtk.css" ]; then
  BACKUP="$GTK_DIR/gtk.css.bak.$(date +%Y%m%d-%H%M%S)"
  cp "$GTK_DIR/gtk.css" "$BACKUP"
  echo "[info] Backup gtk.css lama disimpan ke: $BACKUP"
fi

echo "[2/4] Memasang Caelestia Files gtk.css..."
cp "$SCRIPT_DIR/gtk.css" "$THEME_DIR/gtk.css"

if ! grep -q "Caelestia-Files/gtk-3.0/gtk.css" "$GTK_DIR/gtk.css" 2>/dev/null; then
  printf '\n/* Caelestia Files Thunar Theme */\n@import url("file://%s/gtk.css");\n' "$THEME_DIR" >> "$GTK_DIR/gtk.css"
fi

echo "[3/4] Mengaktifkan mode gelap GTK3 & font (opsional)..."
if command -v gsettings >/dev/null 2>&1; then
  gsettings set org.gnome.desktop.interface color-scheme 'prefer-dark' || true
  gsettings set org.gnome.desktop.interface font-name 'Ubuntu 10' || true
  gsettings set org.gnome.desktop.interface monospace-font-name 'Space Mono 10' || true
fi

echo "[4/4] Memuat ulang Thunar daemon..."
if command -v thunar >/dev/null 2>&1; then
  thunar -q || true
fi

echo ""
echo "Selesai! Buka kembali Thunar untuk melihat tema Caelestia Files."
echo "Tips: Pasang font Space Grotesk, Ubuntu, dan Space Mono dengan:"
echo "  sudo pacman -S --needed ttf-ubuntu-font-family ttf-space-grotesk ttf-space-mono"
