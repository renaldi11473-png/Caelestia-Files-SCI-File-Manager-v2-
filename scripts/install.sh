#!/usr/bin/env bash
set -euo pipefail

# ============================================================================
# Installer Linux (Arch Linux / Hyprland / Caelestia Shell)
# Pengganti Linux untuk Windows .\scripts\install.ps1 dari RustyFiles
# ============================================================================

RUSTY_THEME_DIR="$HOME/.config/rustyfiles/themes/caelestia-files"
GTK_DIR="$HOME/.config/gtk-3.0"
THUNAR_THEME_DIR="$HOME/.themes/Caelestia-Files/gtk-3.0"
MATUGEN_TPL_DIR="$HOME/.config/matugen/templates"
REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLONE_DIR="${RUSTYFILES_SRC:-$HOME/.local/src/rustyfiles}"

echo "[1/5] Memasang dependensi sistem (Arch Linux)..."
if command -v pacman >/dev/null 2>&1; then
  sudo pacman -S --needed --noconfirm \
    git rustup base-devel pkgconf cmake \
    wayland libxkbcommon libxcb fontconfig freetype2 \
    mesa vulkan-icd-loader openssl \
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
fi

echo "[3/5] Memasang tema GTK 3 Thunar & template Matugen (Caelestia Shell)..."
mkdir -p "$GTK_DIR" "$THUNAR_THEME_DIR" "$MATUGEN_TPL_DIR"
if [ -f "$REPO_ROOT/themes/thunar-caelestia/gtk.css" ]; then
  cp "$REPO_ROOT/themes/thunar-caelestia/gtk.css" "$THUNAR_THEME_DIR/gtk.css"
  if ! grep -q "Caelestia-Files/gtk-3.0/gtk.css" "$GTK_DIR/gtk.css" 2>/dev/null; then
    printf '\n/* Caelestia Files Thunar Theme */\n@import url("file://%s/gtk.css");\n' "$THUNAR_THEME_DIR" >> "$GTK_DIR/gtk.css"
  fi
fi
if [ -f "$REPO_ROOT/themes/thunar-caelestia/thunar-caelestia.css" ]; then
  cp "$REPO_ROOT/themes/thunar-caelestia/thunar-caelestia.css" "$MATUGEN_TPL_DIR/thunar-caelestia.css"
fi
if [ -f "$REPO_ROOT/themes/rustyfiles-caelestia/rustyfiles-matugen.toml" ]; then
  cp "$REPO_ROOT/themes/rustyfiles-caelestia/rustyfiles-matugen.toml" "$MATUGEN_TPL_DIR/rustyfiles-theme.toml"
fi

echo "[4/5] Opsi build RustyFiles dari source (eksperimental di Linux)..."
if [ "${BUILD_RUSTYFILES:-0}" = "1" ]; then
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
echo "Catatan: Untuk menjalankan antarmuka web Caelestia Files (Vite/React):"
echo "  npm install && npm run build && npm run preview"
