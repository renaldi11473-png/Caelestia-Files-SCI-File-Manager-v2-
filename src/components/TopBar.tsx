import { Box, Download, Image as ImageIcon, PanelLeft, Pencil, Search, X } from 'lucide-react';
import type { WallpaperTheme } from '../types/files';

interface TopBarProps {
  activeTheme: WallpaperTheme;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onToggleSidebar: () => void;
  onToggleWallpaperDrawer: () => void;
  wallpaperDrawerOpen: boolean;
  onOpenThunarExport: () => void;
  onQuickRename: () => void;
  canRename: boolean;
}

export function TopBar({
  activeTheme,
  searchQuery,
  onSearchChange,
  onToggleSidebar,
  onToggleWallpaperDrawer,
  wallpaperDrawerOpen,
  onOpenThunarExport,
  onQuickRename,
  canRename,
}: TopBarProps) {
  return (
    <header className="relative z-20 border-b dyn-outline-border dyn-surface-low backdrop-blur-md px-4 py-2 flex flex-wrap items-center justify-between gap-3 theme-morph">
      {/* Left: Sidebar toggle + Brand */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label="Alihkan rail sidebar"
          title="Alihkan rail sidebar"
          className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] dyn-surface-high text-[#DEE3E8] hover:brightness-115 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dyn-primary)] transition-all duration-150 cursor-pointer"
        >
          <PanelLeft className="w-4 h-4 dyn-primary-text" />
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-[6px] dyn-container flex items-center justify-center shrink-0 theme-morph">
            <Box className="w-4.5 h-4.5 dyn-primary-text" />
          </div>
          <div className="flex flex-col leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-[Space_Grotesk] text-[15px] font-semibold text-[#DEE3E8] leading-none whitespace-nowrap">
                Caelestia Files
              </span>
              <span className="font-mono text-[11px] px-1.5 py-0.5 rounded-[4px] dyn-surface-highest dyn-primary-text leading-none whitespace-nowrap">
                SCI-HUD
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#BDC8D1] mt-0.5 whitespace-nowrap">
              HYPRLAND 0.57 · SCHEME: {activeTheme.name.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Center: Wildcard Search */}
      <div className="flex-1 max-w-md min-w-[220px]">
        <label className="relative flex items-center w-full">
          <Search
            aria-hidden="true"
            className="w-4 h-4 text-[#BDC8D1] absolute left-3 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari file, ekstensi (*.lua, *.json), atau tag..."
            className="w-full pl-9 pr-8 py-1.5 rounded-[6px] dyn-surface-lowest border dyn-outline-border text-[#DEE3E8] placeholder:text-[#87929A] text-[12px] font-[Ubuntu] focus:border-[var(--dyn-primary)] focus:ring-1 focus:ring-[var(--dyn-primary)] focus:outline-none theme-morph"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 text-[#BDC8D1] hover:text-[#DEE3E8] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </label>
      </div>

      {/* Right: Toolbar Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenThunarExport}
          title="Ekspor tema RustyFiles (theme.toml), installer Linux, dan Thunar GTK 3"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[6px] dyn-surface-high border dyn-outline-border text-[#DEE3E8] text-[13px] font-medium whitespace-nowrap shrink-0 hover:brightness-115 transition-all duration-150 cursor-pointer"
        >
          <Download className="w-4 h-4 dyn-primary-text" aria-hidden="true" />
          <span>Ekspor Tema</span>
        </button>

        <button
          type="button"
          onClick={onToggleWallpaperDrawer}
          aria-pressed={wallpaperDrawerOpen}
          className={`inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-[6px] border text-[13px] font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer ${
            wallpaperDrawerOpen
              ? 'dyn-container dyn-primary-border text-[#DEE3E8]'
              : 'dyn-surface-high dyn-outline-border text-[#DEE3E8] hover:brightness-115'
          }`}
        >
          <ImageIcon className="w-4 h-4 dyn-primary-text" aria-hidden="true" />
          <span>Ganti Wallpaper</span>
        </button>

        <button
          type="button"
          onClick={onQuickRename}
          disabled={!canRename}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[6px] dyn-primary-solid text-[13px] font-medium whitespace-nowrap shrink-0 hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed transition-opacity duration-150 cursor-pointer"
        >
          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Ubah Nama (F2)</span>
        </button>
      </div>
    </header>
  );
}
