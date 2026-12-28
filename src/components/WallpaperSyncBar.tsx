import { ChevronUp, Palette } from 'lucide-react';
import { WALLPAPERS, WALLPAPER_ORDER } from '../data/initialData';
import type { WallpaperId, WallpaperTheme } from '../types/files';

interface WallpaperSyncBarProps {
  open: boolean;
  activeTheme: WallpaperTheme;
  onSelectWallpaper: (id: WallpaperId) => void;
  onClose: () => void;
}

export function WallpaperSyncBar({
  open,
  activeTheme,
  onSelectWallpaper,
  onClose,
}: WallpaperSyncBarProps) {
  if (!open) return null;

  return (
    <section
      aria-label="Pemilih Wallpaper Caelestia"
      className="relative z-20 border-b dyn-outline-border dyn-surface-mid backdrop-blur-md px-4 py-3 theme-morph"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <Palette className="w-4 h-4 dyn-primary-text shrink-0" />
          <h2 className="font-[Space_Grotesk] text-[15px] font-semibold text-[#DEE3E8]">
            Sinkronisasi Warna Caelestia (Material You)
          </h2>
          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full dyn-container theme-morph whitespace-nowrap">
            scheme.json · {activeTheme.variant}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Sembunyikan panel wallpaper"
          title="Sembunyikan panel wallpaper"
          className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] dyn-surface-high text-[#DEE3E8] hover:brightness-115 transition-all duration-150 cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-stretch">
        {WALLPAPER_ORDER.map((id) => {
          const wall = WALLPAPERS[id];
          const isSelected = wall.id === activeTheme.id;
          return (
            <button
              key={wall.id}
              type="button"
              onClick={() => onSelectWallpaper(wall.id)}
              aria-pressed={isSelected}
              className={`text-left p-2 rounded-[8px] dyn-surface-low-solid flex items-center gap-3 transition-all duration-150 cursor-pointer ${
                isSelected
                  ? 'border-2 dyn-primary-border shadow-[0_0_0_1px_color-mix(in_srgb,var(--dyn-primary)_25%,transparent)]'
                  : 'border dyn-outline-border hover:border-[var(--dyn-primary)]'
              }`}
            >
              <div className="w-20 h-12 rounded-[4px] overflow-hidden shrink-0 bg-[#1B2024] relative">
                <img
                  src={wall.img}
                  alt={wall.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-[13px] font-medium text-[#DEE3E8] truncate">
                  {wall.name}
                </span>
                <span
                  className={`font-mono text-[11px] truncate mt-0.5 ${
                    isSelected ? 'dyn-primary-text' : 'text-[#BDC8D1]'
                  }`}
                >
                  {wall.hex} · {wall.variant}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
