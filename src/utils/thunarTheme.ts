import type { WallpaperTheme } from '../types/files';

export function buildThunarGtkCss(theme: WallpaperTheme): string {
  return `/* ============================================================================
 * Caelestia Files — SCI-HUD Theme untuk Thunar (GTK 3)
 * Skema Aktif : ${theme.name} (${theme.variant})
 * Seed Accent : ${theme.hex}
 * Lingkungan  : Arch Linux · Hyprland · Caelestia Shell
 *
 * Pasang ke: ~/.config/gtk-3.0/gtk.css
 * (atau ~/.themes/Caelestia-Files/gtk-3.0/gtk.css)
 * ============================================================================ */

@define-color dyn_primary         ${theme.primary};
@define-color dyn_on_primary      ${theme.onPrimary};
@define-color dyn_container       ${theme.container};
@define-color dyn_on_container    ${theme.onContainer};
@define-color dyn_secondary       ${theme.secondary};
@define-color dyn_tertiary        ${theme.tertiary};
@define-color dyn_surface         ${theme.surface};
@define-color dyn_surface_lowest  ${theme.surfaceLowest};
@define-color dyn_surface_low     ${theme.surfaceLow};
@define-color dyn_surface_mid     ${theme.surfaceMid};
@define-color dyn_surface_high    ${theme.surfaceHigh};
@define-color dyn_surface_highest ${theme.surfaceHighest};
@define-color dyn_outline         ${theme.outlineVariant};
@define-color dyn_text            #DEE3E8;
@define-color dyn_text_muted      #BDC8D1;
@define-color dyn_text_dim        #87929A;
@define-color dyn_error           #FFB4AB;
@define-color dyn_error_container #93000A;

/* ── Jendela Utama Thunar ─────────────────────────────────────────────────── */
window.thunar {
  background-color: @dyn_surface;
  color: @dyn_text;
  font-family: "Ubuntu", "Noto Sans", sans-serif;
  font-size: 13px;
}

window.thunar paned > separator {
  background-color: @dyn_outline;
  min-width: 1px;
  min-height: 1px;
}

/* ── Toolbar / Headerbar / Path Bar ───────────────────────────────────────── */
window.thunar headerbar,
window.thunar .toolbar,
window.thunar toolbar {
  background-color: @dyn_surface_low;
  border-bottom: 1px solid @dyn_outline;
  color: @dyn_text;
  padding: 4px 8px;
  box-shadow: none;
}

window.thunar .path-bar {
  background-color: @dyn_surface_mid;
  border: 1px solid @dyn_outline;
  border-radius: 6px;
  padding: 2px 4px;
}

window.thunar .path-bar button {
  background: transparent;
  border: 1px solid transparent;
  border-radius: 4px;
  color: @dyn_text_muted;
  padding: 3px 8px;
  font-family: "Space Mono", monospace;
  font-size: 12px;
  box-shadow: none;
}

window.thunar .path-bar button:hover {
  background-color: @dyn_surface_high;
  color: @dyn_text;
}

window.thunar .path-bar button:checked,
window.thunar .path-bar button.current-dir {
  background-color: @dyn_container;
  color: @dyn_on_container;
  border-color: alpha(@dyn_primary, 0.35);
}

/* ── Kolom Lokasi & Pencarian ─────────────────────────────────────────────── */
window.thunar entry,
dialog entry {
  background-color: @dyn_surface_lowest;
  color: @dyn_text;
  border: 1px solid @dyn_outline;
  border-radius: 6px;
  padding: 5px 10px;
  font-family: "Space Mono", monospace;
  font-size: 12px;
  caret-color: @dyn_primary;
  box-shadow: none;
}

window.thunar entry:focus,
dialog entry:focus {
  border-color: @dyn_primary;
  box-shadow: 0 0 0 1px alpha(@dyn_primary, 0.45);
}

window.thunar entry selection {
  background-color: @dyn_primary;
  color: @dyn_on_primary;
}

/* ── Tombol Umum ──────────────────────────────────────────────────────────── */
window.thunar button,
dialog button {
  background-color: @dyn_surface_high;
  color: @dyn_text;
  border: 1px solid @dyn_outline;
  border-radius: 6px;
  padding: 4px 10px;
  box-shadow: none;
  transition: background-color 140ms ease, border-color 140ms ease;
}

window.thunar button:hover,
dialog button:hover {
  background-color: @dyn_surface_highest;
  border-color: alpha(@dyn_primary, 0.65);
}

window.thunar button:checked,
window.thunar button:active {
  background-color: @dyn_container;
  color: @dyn_on_container;
  border-color: @dyn_primary;
}

window.thunar button.suggested-action,
dialog button.suggested-action {
  background-color: @dyn_primary;
  color: @dyn_on_primary;
  border-color: @dyn_primary;
  font-weight: 600;
}

window.thunar button.destructive-action,
dialog button.destructive-action {
  background-color: @dyn_error_container;
  color: @dyn_error;
  border-color: alpha(@dyn_error, 0.45);
}

/* ── Sidebar Rail (Shortcuts & Tree View) ─────────────────────────────────── */
window.thunar .sidebar,
window.thunar .shortcuts-pane {
  background-color: @dyn_surface_low;
  color: @dyn_text;
  border-right: 1px solid @dyn_outline;
}

window.thunar .sidebar treeview.view,
window.thunar .shortcuts-pane treeview.view {
  background-color: @dyn_surface_low;
  color: @dyn_text;
  padding: 6px 8px;
}

window.thunar .sidebar row,
window.thunar .sidebar treeview.view row {
  border-radius: 6px;
  padding: 5px 8px;
  margin: 2px 4px;
}

window.thunar .sidebar treeview.view:hover {
  background-color: @dyn_surface_high;
  color: @dyn_text;
}

window.thunar .sidebar treeview.view:selected,
window.thunar .sidebar row:selected {
  background-color: @dyn_container;
  color: @dyn_on_container;
  font-weight: 500;
}

/* ── Multi-Tab Strip (Notebook) ───────────────────────────────────────────── */
window.thunar notebook > header {
  background-color: @dyn_surface_low;
  border-bottom: 1px solid @dyn_outline;
  padding: 4px 8px 0 8px;
}

window.thunar notebook > header > tabs > tab {
  background-color: transparent;
  color: @dyn_text_muted;
  border: 1px solid transparent;
  border-radius: 6px 6px 0 0;
  padding: 6px 12px;
  margin-right: 4px;
  font-family: "Ubuntu", sans-serif;
  font-size: 13px;
}

window.thunar notebook > header > tabs > tab:hover {
  background-color: @dyn_surface_high;
  color: @dyn_text;
}

window.thunar notebook > header > tabs > tab:checked {
  background-color: @dyn_surface_highest;
  color: @dyn_primary;
  border-color: @dyn_outline;
  border-bottom-color: @dyn_surface_highest;
  font-weight: 600;
}

window.thunar notebook > header button.flat {
  background: transparent;
  border: none;
  color: @dyn_text_muted;
  padding: 2px;
  border-radius: 4px;
}

window.thunar notebook > header button.flat:hover {
  background-color: @dyn_surface_high;
  color: @dyn_text;
}

/* ── Area Utama Berkas (Icon View & Detailed List View) ───────────────────── */
window.thunar .standard-view,
window.thunar .view,
window.thunar iconview.view,
window.thunar treeview.view {
  background-color: @dyn_surface;
  color: @dyn_text;
}

window.thunar iconview.view {
  padding: 12px;
}

window.thunar iconview.view:selected,
window.thunar iconview.view:selected:focus {
  background-color: @dyn_surface_high;
  color: @dyn_text;
  border: 2px solid @dyn_primary;
  border-radius: 8px;
}

window.thunar treeview.view row {
  padding: 4px 6px;
}

window.thunar treeview.view:selected,
window.thunar treeview.view:selected:focus {
  background-color: @dyn_container;
  color: @dyn_on_container;
}

window.thunar treeview.view header button {
  background-color: @dyn_surface_mid;
  color: @dyn_text_muted;
  border: none;
  border-bottom: 1px solid @dyn_outline;
  border-radius: 0;
  padding: 6px 10px;
  font-family: "Space Mono", monospace;
  font-size: 11px;
  font-weight: 700;
}

window.thunar treeview.view header button:hover {
  background-color: @dyn_surface_high;
  color: @dyn_primary;
}

/* ── Statusbar Bawah ──────────────────────────────────────────────────────── */
window.thunar statusbar {
  background-color: @dyn_surface_low;
  color: @dyn_text_muted;
  border-top: 1px solid @dyn_outline;
  padding: 4px 12px;
  font-family: "Space Mono", monospace;
  font-size: 11px;
}

/* ── Menu Konteks Klik Kanan ──────────────────────────────────────────────── */
menu {
  background-color: @dyn_surface_mid;
  color: @dyn_text;
  border: 1px solid @dyn_outline;
  border-radius: 8px;
  padding: 4px;
  box-shadow: 0 10px 28px alpha(black, 0.55);
}

menuitem {
  border-radius: 5px;
  padding: 5px 10px;
  color: @dyn_text;
}

menuitem:hover {
  background-color: @dyn_surface_high;
  color: @dyn_primary;
}

menu separator {
  background-color: @dyn_outline;
  min-height: 1px;
  margin: 4px 6px;
}

/* ── Rubberband Selection ─────────────────────────────────────────────────── */
rubberband,
.rubberband {
  background-color: alpha(@dyn_primary, 0.18);
  border: 1px solid @dyn_primary;
  border-radius: 4px;
}

/* ── Dialog (Rename, Properti, Konfirmasi) ────────────────────────────────── */
dialog,
dialog .dialog-vbox {
  background-color: @dyn_surface_mid;
  color: @dyn_text;
}

/* ── Scrollbar Minimalis ──────────────────────────────────────────────────── */
window.thunar scrollbar {
  background-color: transparent;
}

window.thunar scrollbar slider {
  background-color: alpha(@dyn_outline, 0.8);
  border-radius: 9999px;
  min-width: 6px;
  min-height: 6px;
  margin: 2px;
}

window.thunar scrollbar slider:hover {
  background-color: alpha(@dyn_primary, 0.65);
}
`;
}

export function buildMatugenTemplateCss(): string {
  return `/* ============================================================================
 * Template Matugen / Caelestia Shell untuk Thunar (GTK 3)
 * Simpan ke: ~/.config/matugen/templates/thunar-caelestia.css
 * Output ke: ~/.config/gtk-3.0/gtk.css
 *
 * Setiap kali wallpaper diganti di Caelestia Shell, warna Thunar ikut berubah.
 * ============================================================================ */

@define-color dyn_primary         {{colors.primary.default.hex}};
@define-color dyn_on_primary      {{colors.on_primary.default.hex}};
@define-color dyn_container       {{colors.primary_container.default.hex}};
@define-color dyn_on_container    {{colors.on_primary_container.default.hex}};
@define-color dyn_secondary       {{colors.secondary.default.hex}};
@define-color dyn_tertiary        {{colors.tertiary.default.hex}};
@define-color dyn_surface         {{colors.surface.default.hex}};
@define-color dyn_surface_lowest  {{colors.surface_container_lowest.default.hex}};
@define-color dyn_surface_low     {{colors.surface_container_low.default.hex}};
@define-color dyn_surface_mid     {{colors.surface_container.default.hex}};
@define-color dyn_surface_high    {{colors.surface_container_high.default.hex}};
@define-color dyn_surface_highest {{colors.surface_container_highest.default.hex}};
@define-color dyn_outline         {{colors.outline_variant.default.hex}};
@define-color dyn_text            {{colors.on_surface.default.hex}};
@define-color dyn_text_muted      {{colors.on_surface_variant.default.hex}};
@define-color dyn_text_dim        {{colors.outline.default.hex}};
@define-color dyn_error           {{colors.error.default.hex}};
@define-color dyn_error_container {{colors.error_container.default.hex}};

/* Jendela utama */
window.thunar {
  background-color: alpha(@dyn_surface, 0.90);
  color: @dyn_text;
  font-family: "Ubuntu", "Noto Sans", sans-serif;
  font-size: 13px;
}

window.thunar headerbar,
window.thunar .toolbar,
window.thunar toolbar {
  background-color: alpha(@dyn_surface_low, 0.92);
  border-bottom: 1px solid @dyn_outline;
  color: @dyn_text;
  padding: 4px 8px;
}

window.thunar .path-bar {
  background-color: @dyn_surface_mid;
  border: 1px solid @dyn_outline;
  border-radius: 6px;
}

window.thunar .path-bar button:checked,
window.thunar .path-bar button.current-dir {
  background-color: @dyn_container;
  color: @dyn_on_container;
}

window.thunar .sidebar,
window.thunar .shortcuts-pane,
window.thunar .sidebar treeview.view {
  background-color: alpha(@dyn_surface_low, 0.88);
  color: @dyn_text;
}

window.thunar .sidebar treeview.view:selected,
window.thunar .sidebar row:selected {
  background-color: @dyn_container;
  color: @dyn_on_container;
  border-radius: 6px;
}

window.thunar notebook > header {
  background-color: alpha(@dyn_surface_low, 0.92);
  border-bottom: 1px solid @dyn_outline;
}

window.thunar notebook > header > tabs > tab:checked {
  background-color: @dyn_surface_highest;
  color: @dyn_primary;
  border-color: @dyn_outline;
}

window.thunar .standard-view,
window.thunar iconview.view,
window.thunar treeview.view {
  background-color: transparent;
  color: @dyn_text;
}

window.thunar iconview.view:selected,
window.thunar treeview.view:selected {
  background-color: @dyn_container;
  color: @dyn_on_container;
}

window.thunar statusbar {
  background-color: alpha(@dyn_surface_low, 0.92);
  color: @dyn_text_muted;
  border-top: 1px solid @dyn_outline;
  font-family: "Space Mono", monospace;
  font-size: 11px;
}

menu {
  background-color: @dyn_surface_mid;
  color: @dyn_text;
  border: 1px solid @dyn_outline;
  border-radius: 8px;
  padding: 4px;
}

menuitem:hover {
  background-color: @dyn_surface_high;
  color: @dyn_primary;
}

rubberband, .rubberband {
  background-color: alpha(@dyn_primary, 0.18);
  border: 1px solid @dyn_primary;
}

window.thunar scrollbar slider {
  background-color: alpha(@dyn_outline, 0.8);
  border-radius: 9999px;
}

window.thunar scrollbar slider:hover {
  background-color: alpha(@dyn_primary, 0.65);
}
`;
}

export function buildInstallScript(theme: WallpaperTheme): string {
  return `#!/usr/bin/env bash
set -euo pipefail

# Installer Caelestia Files GTK3 Theme untuk Thunar (Arch Linux + Hyprland)
# Skema aktif saat ekspor: ${theme.name} (${theme.hex})

GTK_DIR="$HOME/.config/gtk-3.0"
THEME_DIR="$HOME/.themes/Caelestia-Files/gtk-3.0"
SCRIPT_DIR="$(cd "$(dirname "\${BASH_SOURCE[0]}")" && pwd)"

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

echo "[2/4] Memasang Caelestia Files gtk.css (${theme.name})..."
cp "$SCRIPT_DIR/gtk.css" "$THEME_DIR/gtk.css"

# Tambahkan @import agar tidak menimpa konfigurasi GTK3 lainnya
if ! grep -q "Caelestia-Files/gtk-3.0/gtk.css" "$GTK_DIR/gtk.css" 2>/dev/null; then
  printf '\\n/* Caelestia Files Thunar Theme */\\n@import url("file://%s/gtk.css");\\n' "$THEME_DIR" >> "$GTK_DIR/gtk.css"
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
echo "Selesai! Buka kembali Thunar untuk melihat tema ${theme.name}."
echo "Tips: Pasang font Space Grotesk, Ubuntu, dan Space Mono dengan:"
echo "  sudo pacman -S --needed ttf-ubuntu-font-family ttf-space-grotesk ttf-space-mono"
`;
}

export function buildHyprlandSnippet(): string {
  return `# ~/.config/hypr/hyprland.conf  (atau aturan setara di hypr-user.lua)
# Integrasi Caelestia Files Theme untuk Thunar di Hyprland

# Opacity & blur kaca halus khusus jendela Thunar
windowrulev2 = opacity 0.94 0.88, class:^(thunar|Thunar)$
windowrulev2 = opacity 0.94 0.88, class:^(rustyfiles|thunar|Thunar)$
windowrulev2 = float, class:^(thunar|Thunar)$, title:^(File Operation Progress|Confirm|Rename).*$
windowrulev2 = center, class:^(thunar|Thunar)$, title:^(File Operation Progress|Confirm|Rename).*$

# Shortcut membuka manajer file (pilih salah satu)
bind = SUPER, E, exec, rustyfiles
# bind = SUPER, E, exec, thunar

# Efek blur (aktifkan jika belum ada)
decoration {
    rounding = 10
    blur {
        enabled = true
        size = 6
        passes = 3
        vibrancy = 0.22
    }
}

# Opsional — Integrasi ~/.config/matugen/config.toml (Sinkronisasi otomatis Caelestia)
# [templates.rustyfiles]
# input_path = "~/.config/matugen/templates/rustyfiles-theme.toml"
# output_path = "~/.config/rustyfiles/themes/caelestia-files/theme.toml"
#
# [templates.thunar]
# input_path = "~/.config/matugen/templates/thunar-caelestia.css"
# output_path = "~/.config/gtk-3.0/gtk.css"
# post_hook = "pkill -USR1 thunar || true"
`;
}

export function buildRustyFilesThemeToml(theme: WallpaperTheme): string {
  return `# ============================================================================
# RustyFiles (Rust + GPUI) — Tema Caelestia Files SCI-HUD
# Skema Aktif : ${theme.name} (${theme.variant})
# Seed Accent : ${theme.hex}
#
# Simpan ke: ~/.config/rustyfiles/themes/caelestia-files/theme.toml
# Lalu pilih di RustyFiles: Settings > Appearance > Theme folder
# (Catatan: sesuaikan kunci warna jika versi RustyFiles terbaru mengubah skema)
# ============================================================================

name = "Caelestia Files — ${theme.name}"
font = "Ubuntu"
mono_font = "Space Mono"
text_percent = 100

[dark]
background          = "${theme.surface}"
surface             = "${theme.surfaceLow}"
surface_elevated    = "${theme.surfaceMid}"
surface_hover       = "${theme.surfaceHigh}"
surface_active      = "${theme.surfaceHighest}"
border              = "${theme.outlineVariant}"
text                = "#DEE3E8"
text_muted          = "#BDC8D1"
text_dim            = "#87929A"
accent              = "${theme.primary}"
on_accent           = "${theme.onPrimary}"
selection_bg        = "${theme.container}"
selection_fg        = "${theme.onContainer}"
warning             = "${theme.tertiary}"
danger              = "#FFB4AB"
success             = "#34D399"
tab_bar             = "${theme.surfaceLow}"
tab_active          = "${theme.surfaceHighest}"
sidebar             = "${theme.surfaceLow}"
statusbar           = "${theme.surfaceLow}"
input_bg            = "${theme.surfaceLowest}"

[light]
background          = "#F5FAFF"
surface             = "#EFF4F9"
surface_elevated    = "#EAEEF3"
surface_hover       = "#E4E9EE"
surface_active      = "#DEE3E8"
border              = "#BDC8D1"
text                = "#171C20"
text_muted          = "#3E484F"
text_dim            = "#6E7980"
accent              = "#00668A"
on_accent           = "#FFFFFF"
selection_bg        = "#BDE5FF"
selection_fg        = "#004965"
warning             = "#855300"
danger              = "#BA1A1A"
success             = "#047857"
`;
}

export function buildRustyFilesMatugenTemplate(): string {
  return `# ~/.config/matugen/templates/rustyfiles-theme.toml
# Sinkronisasi otomatis wallpaper Caelestia Shell -> RustyFiles theme.toml

name = "Caelestia Dynamic"
font = "Ubuntu"
mono_font = "Space Mono"
text_percent = 100

[dark]
background          = "{{colors.surface.default.hex}}"
surface             = "{{colors.surface_container_low.default.hex}}"
surface_elevated    = "{{colors.surface_container.default.hex}}"
surface_hover       = "{{colors.surface_container_high.default.hex}}"
surface_active      = "{{colors.surface_container_highest.default.hex}}"
border              = "{{colors.outline_variant.default.hex}}"
text                = "{{colors.on_surface.default.hex}}"
text_muted          = "{{colors.on_surface_variant.default.hex}}"
text_dim            = "{{colors.outline.default.hex}}"
accent              = "{{colors.primary.default.hex}}"
on_accent           = "{{colors.on_primary.default.hex}}"
selection_bg        = "{{colors.primary_container.default.hex}}"
selection_fg        = "{{colors.on_primary_container.default.hex}}"
warning             = "{{colors.tertiary.default.hex}}"
danger              = "{{colors.error.default.hex}}"
success             = "#34D399"
`;
}

export function buildLinuxInstallScript(theme: WallpaperTheme): string {
  return `#!/usr/bin/env bash
set -euo pipefail

# ============================================================================
# Installer Linux (Arch Linux / Hyprland / Caelestia Shell)
# Pengganti Linux untuk Windows .\\scripts\\install.ps1 dari RustyFiles
# Skema tema awal: ${theme.name} (${theme.hex})
# ============================================================================

RUSTY_THEME_DIR="$HOME/.config/rustyfiles/themes/caelestia-files"
GTK_DIR="$HOME/.config/gtk-3.0"
THUNAR_THEME_DIR="$HOME/.themes/Caelestia-Files/gtk-3.0"
MATUGEN_TPL_DIR="$HOME/.config/matugen/templates"
REPO_ROOT="$(cd "$(dirname "\${BASH_SOURCE[0]}")/.." && pwd)"
CLONE_DIR="\${RUSTYFILES_SRC:-$HOME/.local/src/rustyfiles}"

echo "[1/5] Memasang dependensi sistem (Arch Linux)..."
if command -v pacman >/dev/null 2>&1; then
  sudo pacman -S --needed --noconfirm \\
    git rustup base-devel pkgconf cmake \\
    wayland libxkbcommon libxcb fontconfig freetype2 \\
    mesa vulkan-icd-loader openssl \\
    ttf-ubuntu-font-family ttf-space-grotesk ttf-space-mono || true
  if ! command -v cargo >/dev/null 2>&1 && command -v rustup >/dev/null 2>&1; then
    rustup default stable
  fi
else
  echo "[info] Distro non-Arch terdeteksi. Pastikan Rust, wayland, libxkbcommon, xcb, fontconfig, & Vulkan sudah terpasang."
fi

echo "[2/5] Memasang tema Caelestia Files untuk RustyFiles..."
mkdir -p "$RUSTY_THEME_DIR"
if [ -f "$REPO_ROOT/themes/rustyfiles-caelestia/theme.toml" ]; then
  cp "$REPO_ROOT/themes/rustyfiles-caelestia/theme.toml" "$RUSTY_THEME_DIR/theme.toml"
elif [ -f "./theme.toml" ]; then
  cp "./theme.toml" "$RUSTY_THEME_DIR/theme.toml"
fi

echo "[3/5] Memasang tema GTK 3 Thunar & template Matugen (Caelestia Shell)..."
mkdir -p "$GTK_DIR" "$THUNAR_THEME_DIR" "$MATUGEN_TPL_DIR"
if [ -f "$REPO_ROOT/themes/thunar-caelestia/gtk.css" ]; then
  cp "$REPO_ROOT/themes/thunar-caelestia/gtk.css" "$THUNAR_THEME_DIR/gtk.css"
  if ! grep -q "Caelestia-Files/gtk-3.0/gtk.css" "$GTK_DIR/gtk.css" 2>/dev/null; then
    printf '\\n@import url("file://%s/gtk.css");\\n' "$THUNAR_THEME_DIR" >> "$GTK_DIR/gtk.css"
  fi
fi
if [ -f "$REPO_ROOT/themes/thunar-caelestia/thunar-caelestia.css" ]; then
  cp "$REPO_ROOT/themes/thunar-caelestia/thunar-caelestia.css" "$MATUGEN_TPL_DIR/thunar-caelestia.css"
fi
if [ -f "$REPO_ROOT/themes/rustyfiles-caelestia/rustyfiles-matugen.toml" ]; then
  cp "$REPO_ROOT/themes/rustyfiles-caelestia/rustyfiles-matugen.toml" "$MATUGEN_TPL_DIR/rustyfiles-theme.toml"
fi

echo "[4/5] Opsi build RustyFiles dari source (eksperimental di Linux)..."
if [ "\${BUILD_RUSTYFILES:-0}" = "1" ]; then
  mkdir -p "$(dirname "$CLONE_DIR")"
  if [ ! -d "$CLONE_DIR/.git" ]; then
    git clone https://github.com/gelenmedya/rustyfiles "$CLONE_DIR"
  else
    git -C "$CLONE_DIR" pull --ff-only || true
  fi
  (cd "$CLONE_DIR" && cargo build --release)
  mkdir -p "$HOME/.local/bin"
  if [ -f "$CLONE_DIR/target/release/rustyfiles" ]; then
    ln -sf "$CLONE_DIR/target/release/rustyfiles" "$HOME/.local/bin/rustyfiles"
  fi
else
  echo "[info] Lewati build Rust. Untuk build dari source jalankan:"
  echo "       BUILD_RUSTYFILES=1 ./scripts/install.sh"
fi

echo "[5/5] Selesai!"
echo "  - Tema RustyFiles : $RUSTY_THEME_DIR/theme.toml"
echo "  - Tema Thunar GTK3: $THUNAR_THEME_DIR/gtk.css"
echo "  - Template Matugen: $MATUGEN_TPL_DIR/"
echo ""
echo "Catatan: Jika ingin langsung memakai aplikasi web Caelestia Files (Vite/React),"
echo "jalankan: npm install && npm run build && npm run preview"
`;
}

