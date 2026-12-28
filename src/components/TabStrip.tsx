import {
  Download,
  FileText,
  FolderOpen,
  HardDrive,
  Home,
  Plus,
  SlidersHorizontal,
  Usb,
  X,
} from 'lucide-react';
import type { FileTab } from '../types/files';

interface TabStripProps {
  tabs: FileTab[];
  activeTabId: string;
  onSelectTab: (id: string) => void;
  onCloseTab: (id: string) => void;
  onAddTab: () => void;
}

function TabIcon({ icon }: { icon: FileTab['icon'] }) {
  switch (icon) {
    case 'download':
      return <Download className="w-3.5 h-3.5 shrink-0" />;
    case 'home':
      return <Home className="w-3.5 h-3.5 shrink-0" />;
    case 'description':
      return <FileText className="w-3.5 h-3.5 shrink-0" />;
    case 'hard_drive':
      return <HardDrive className="w-3.5 h-3.5 shrink-0" />;
    case 'usb':
      return <Usb className="w-3.5 h-3.5 shrink-0" />;
    case 'tune':
      return <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />;
    case 'folder_open':
    default:
      return <FolderOpen className="w-3.5 h-3.5 shrink-0" />;
  }
}

export function TabStrip({
  tabs,
  activeTabId,
  onSelectTab,
  onCloseTab,
  onAddTab,
}: TabStripProps) {
  return (
    <div className="border-b dyn-outline-border dyn-surface-low px-3 pt-2 pb-1.5 flex items-center gap-2 overflow-x-auto theme-morph">
      <div
        role="tablist"
        aria-label="Tab Direktori Terbuka"
        className="flex items-center gap-1.5 flex-wrap"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;
          return (
            <div
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              tabIndex={0}
              onClick={() => onSelectTab(tab.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTab(tab.id);
                }
              }}
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-[6px] text-[13px] font-medium cursor-pointer transition-colors duration-150 whitespace-nowrap ${
                isActive
                  ? 'dyn-surface-highest dyn-primary-text border dyn-outline-border'
                  : 'text-[#BDC8D1] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_80%,transparent)] hover:text-[#DEE3E8]'
              }`}
            >
              <TabIcon icon={tab.icon} />
              <span>{tab.label}</span>
              {tabs.length > 1 && (
                <button
                  type="button"
                  aria-label={`Tutup tab ${tab.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onCloseTab(tab.id);
                  }}
                  className="ml-0.5 rounded-[4px] p-0.5 text-[#BDC8D1] hover:text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-outline-variant)_45%,transparent)] cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onAddTab}
        title="Buka Tab Baru (Ctrl+T)"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] dyn-surface-high border dyn-outline-border text-[#DEE3E8] font-mono text-[12px] hover:brightness-115 transition-all duration-150 shrink-0 whitespace-nowrap cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5 dyn-primary-text" aria-hidden="true" />
        <span>Tab Baru</span>
      </button>
    </div>
  );
}
