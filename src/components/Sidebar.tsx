import {
  Download,
  FileText,
  HardDrive,
  History,
  Home,
  SlidersHorizontal,
  Usb,
} from 'lucide-react';
import { DRIVE_MOUNTS, SYSTEM_PLACES } from '../data/initialData';

interface SidebarProps {
  collapsed: boolean;
  activePath: string;
  activeTag: 'lua' | 'json' | null;
  onNavigate: (path: string) => void;
  onToggleTag: (tag: 'lua' | 'json') => void;
}

function PlaceIcon({ icon }: { icon: 'tune' | 'home' | 'download' | 'description' }) {
  switch (icon) {
    case 'tune':
      return <SlidersHorizontal className="w-4 h-4 shrink-0 dyn-primary-text" />;
    case 'home':
      return <Home className="w-4 h-4 shrink-0 dyn-primary-text" />;
    case 'download':
      return <Download className="w-4 h-4 shrink-0 dyn-primary-text" />;
    case 'description':
      return <FileText className="w-4 h-4 shrink-0 dyn-primary-text" />;
  }
}

export function Sidebar({
  collapsed,
  activePath,
  activeTag,
  onNavigate,
  onToggleTag,
}: SidebarProps) {
  return (
    <aside
      className={`w-full border-b lg:border-b-0 lg:border-r dyn-outline-border dyn-surface-low backdrop-blur-md p-3 flex flex-col gap-5 shrink-0 theme-morph transition-[width] duration-200 ${
        collapsed ? 'lg:w-16' : 'lg:w-60'
      }`}
    >
      {/* Direktori Sistem */}
      <div className="flex flex-col gap-1">
        {!collapsed && (
          <span className="font-mono text-[11px] text-[#BDC8D1] uppercase tracking-wider px-2 pb-1 whitespace-nowrap">
            Direktori Sistem
          </span>
        )}
        <nav aria-label="Direktori Sistem" className="flex flex-col gap-1">
          {SYSTEM_PLACES.map((place) => {
            const isActive = activePath === place.path && !activeTag;
            return (
              <button
                key={place.path}
                type="button"
                onClick={() => onNavigate(place.path)}
                title={place.label}
                className={`flex items-center gap-2.5 px-2 py-1.5 rounded-[6px] text-left text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  collapsed ? 'lg:justify-center' : ''
                } ${
                  isActive
                    ? 'dyn-container'
                    : 'text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)]'
                }`}
              >
                <PlaceIcon icon={place.icon} />
                {!collapsed && <span className="truncate whitespace-nowrap">{place.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Drive & Mount */}
      <div className="flex flex-col gap-1">
        {!collapsed && (
          <span className="font-mono text-[11px] text-[#BDC8D1] uppercase tracking-wider px-2 pb-1 whitespace-nowrap">
            Drive &amp; Mount
          </span>
        )}
        <div className="flex flex-col gap-1">
          {DRIVE_MOUNTS.map((drive) => {
            const isActive = activePath === drive.path && !activeTag;
            return (
              <button
                key={drive.path}
                type="button"
                onClick={() => onNavigate(drive.path)}
                title={`${drive.label} (${drive.meta})`}
                className={`flex items-center gap-2.5 px-2 py-1.5 rounded-[6px] text-left text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  collapsed ? 'lg:justify-center' : 'justify-between'
                } ${
                  isActive
                    ? 'dyn-container'
                    : 'text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {drive.icon === 'hard_drive' ? (
                    <HardDrive className="w-4 h-4 shrink-0 text-[#FFC176]" />
                  ) : (
                    <Usb className="w-4 h-4 shrink-0 text-[#FFC176]" />
                  )}
                  {!collapsed && <span className="truncate whitespace-nowrap">{drive.label}</span>}
                </div>
                {!collapsed && (
                  <span className="font-mono text-[11px] text-[#BDC8D1] tabular-nums shrink-0">
                    {drive.meta}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tag & Riwayat */}
      <div className="flex flex-col gap-1">
        {!collapsed && (
          <span className="font-mono text-[11px] text-[#BDC8D1] uppercase tracking-wider px-2 pb-1 whitespace-nowrap">
            Tag &amp; Riwayat
          </span>
        )}
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => onToggleTag('lua')}
            title="Filter tag Hyprland Lua"
            className={`flex items-center gap-2.5 px-2 py-1.5 rounded-[6px] text-left text-[12px] transition-colors duration-150 cursor-pointer ${
              collapsed ? 'lg:justify-center' : ''
            } ${
              activeTag === 'lua'
                ? 'dyn-container font-medium'
                : 'text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)]'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full dyn-primary-solid shrink-0" />
            {!collapsed && <span className="truncate whitespace-nowrap">Hyprland Lua</span>}
          </button>

          <button
            type="button"
            onClick={() => onToggleTag('json')}
            title="Filter tag Skema JSON"
            className={`flex items-center gap-2.5 px-2 py-1.5 rounded-[6px] text-left text-[12px] transition-colors duration-150 cursor-pointer ${
              collapsed ? 'lg:justify-center' : ''
            } ${
              activeTag === 'json'
                ? 'dyn-container font-medium'
                : 'text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)]'
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFC176] shrink-0" />
            {!collapsed && <span className="truncate whitespace-nowrap">Skema JSON</span>}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('~/.config/caelestia')}
            title="Baru: caelestia"
            className={`flex items-center gap-2.5 px-2 py-1.5 rounded-[6px] text-left text-[12px] text-[#BDC8D1] hover:text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)] transition-colors duration-150 cursor-pointer ${
              collapsed ? 'lg:justify-center' : ''
            }`}
          >
            <History className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="truncate whitespace-nowrap">Baru: caelestia</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
