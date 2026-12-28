import {
  ArrowUp,
  Columns2,
  FilePlus,
  FolderPlus,
  LayoutGrid,
  List,
  Terminal,
  Undo2,
} from 'lucide-react';
import type { ViewMode } from '../types/files';

interface BreadcrumbBarProps {
  currentPath: string;
  itemCount: number;
  activeTag: 'lua' | 'json' | null;
  viewMode: ViewMode;
  dualPane: boolean;
  canUndo: boolean;
  onNavigateUp: () => void;
  onNavigatePath: (path: string) => void;
  onChangeViewMode: (mode: ViewMode) => void;
  onToggleDualPane: () => void;
  onUndo: () => void;
  onClearTag: () => void;
  onNewFile: () => void;
  onNewFolder: () => void;
}

interface Crumb {
  label: string;
  targetPath: string;
}

function buildBreadcrumbs(path: string): Crumb[] {
  if (path === '~/.config/caelestia/wallpapers') {
    return [
      { label: '/home/arch', targetPath: '~/Home' },
      { label: '.config/caelestia', targetPath: '~/.config/caelestia' },
      { label: 'wallpapers', targetPath: '~/.config/caelestia/wallpapers' },
    ];
  }
  if (path === '~/.config/caelestia') {
    return [
      { label: '/home/arch', targetPath: '~/Home' },
      { label: '.config/caelestia', targetPath: '~/.config/caelestia' },
    ];
  }
  if (path === '~/Home') {
    return [{ label: '/home/arch', targetPath: '~/Home' }];
  }
  if (path.startsWith('~/')) {
    const parts = path.slice(2).split('/').filter(Boolean);
    const crumbs: Crumb[] = [{ label: '/home/arch', targetPath: '~/Home' }];
    let acc = '~';
    for (const part of parts) {
      acc = `${acc}/${part}`;
      crumbs.push({ label: part, targetPath: acc });
    }
    return crumbs;
  }
  const absParts = path.split('/').filter(Boolean);
  if (absParts.length > 2) {
    return [
      { label: `/${absParts[0]}/${absParts[1]}`, targetPath: `/${absParts[0]}/${absParts[1]}` },
      ...absParts.slice(2).map((p, idx) => ({
        label: p,
        targetPath: '/' + absParts.slice(0, idx + 3).join('/'),
      })),
    ];
  }
  return [{ label: path, targetPath: path }];
}

export function BreadcrumbBar({
  currentPath,
  itemCount,
  activeTag,
  viewMode,
  dualPane,
  canUndo,
  onNavigateUp,
  onNavigatePath,
  onChangeViewMode,
  onToggleDualPane,
  onUndo,
  onClearTag,
  onNewFile,
  onNewFolder,
}: BreadcrumbBarProps) {
  const crumbs = buildBreadcrumbs(currentPath);

  return (
    <div className="border-b dyn-outline-border dyn-surface-mid px-4 py-2 flex flex-wrap items-center justify-between gap-3 theme-morph">
      {/* Left: Up + Breadcrumb */}
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <button
          type="button"
          onClick={onNavigateUp}
          aria-label="Naik ke direktori induk"
          title="Naik ke direktori induk"
          className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] dyn-surface-high text-[#DEE3E8] hover:brightness-115 shrink-0 transition-all duration-150 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1 min-w-0 font-mono text-[12px] text-[#DEE3E8] overflow-x-auto">
          <Terminal className="w-4 h-4 dyn-primary-text shrink-0 mr-1" />
          {crumbs.map((crumb, idx) => (
            <span key={crumb.targetPath} className="inline-flex items-center shrink-0">
              {idx > 0 && <span className="text-[#87929A] mx-1">/</span>}
              <button
                type="button"
                onClick={() => onNavigatePath(crumb.targetPath)}
                className={`rounded-[4px] px-1 py-0.5 transition-colors duration-150 cursor-pointer ${
                  idx === crumbs.length - 1
                    ? 'text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)]'
                    : 'text-[#BDC8D1] hover:text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)]'
                }`}
              >
                {crumb.label}
              </button>
            </span>
          ))}

          {activeTag && (
            <button
              type="button"
              onClick={onClearTag}
              title="Hapus filter tag"
              className="ml-2 px-1.5 py-0.5 rounded-[4px] dyn-container font-mono text-[11px] hover:opacity-85 cursor-pointer shrink-0 whitespace-nowrap"
            >
              tag:{activeTag} ×
            </button>
          )}
        </div>
      </div>

      {/* Right: Item count + Quick create + View switcher */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="font-mono text-[12px] text-[#BDC8D1] tabular-nums whitespace-nowrap mr-1">
          {itemCount} item
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Urungkan aksi terakhir (Ctrl+Z)"
            aria-label="Urungkan aksi terakhir"
            className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] dyn-surface-high border dyn-outline-border text-[#BDC8D1] hover:text-[#DEE3E8] hover:brightness-115 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-150 cursor-pointer"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onToggleDualPane}
            aria-pressed={dualPane}
            title="Panel Ganda / Dual Pane (F3)"
            aria-label="Aktifkan Panel Ganda"
            className={`inline-flex items-center justify-center w-7 h-7 rounded-[6px] border transition-all duration-150 cursor-pointer ${
              dualPane
                ? 'dyn-container dyn-primary-border'
                : 'dyn-surface-high dyn-outline-border text-[#BDC8D1] hover:text-[#DEE3E8] hover:brightness-115'
            }`}
          >
            <Columns2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onNewFolder}
            title="Folder Baru"
            aria-label="Buat folder baru"
            className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] dyn-surface-high border dyn-outline-border text-[#BDC8D1] hover:text-[#DEE3E8] hover:brightness-115 transition-all duration-150 cursor-pointer"
          >
            <FolderPlus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onNewFile}
            title="Berkas Baru"
            aria-label="Buat berkas baru"
            className="inline-flex items-center justify-center w-7 h-7 rounded-[6px] dyn-surface-high border dyn-outline-border text-[#BDC8D1] hover:text-[#DEE3E8] hover:brightness-115 transition-all duration-150 cursor-pointer"
          >
            <FilePlus className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center rounded-[6px] dyn-surface-lowest border dyn-outline-border p-0.5">
          <button
            type="button"
            onClick={() => onChangeViewMode('grid')}
            aria-label="Tampilan Grid"
            aria-pressed={viewMode === 'grid'}
            title="Tampilan Grid"
            className={`p-1.5 rounded-[4px] transition-colors duration-150 cursor-pointer ${
              viewMode === 'grid'
                ? 'dyn-container'
                : 'text-[#BDC8D1] hover:text-[#DEE3E8]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeViewMode('list')}
            aria-label="Tampilan Daftar"
            aria-pressed={viewMode === 'list'}
            title="Tampilan Daftar"
            className={`p-1.5 rounded-[4px] transition-colors duration-150 cursor-pointer ${
              viewMode === 'list'
                ? 'dyn-container'
                : 'text-[#BDC8D1] hover:text-[#DEE3E8]'
            }`}
          >
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
