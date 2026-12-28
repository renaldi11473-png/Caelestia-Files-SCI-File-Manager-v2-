import { useEffect } from 'react';
import { Copy, FolderOpen, Image as ImageIcon, Pencil, Trash2, CopyPlus } from 'lucide-react';
import type { ContextMenuState, WallpaperId } from '../types/files';

interface ContextMenuProps {
  menu: ContextMenuState | null;
  onClose: () => void;
  onOpen: () => void;
  onRename: () => void;
  onDuplicate: () => void;
  onCopyPath: () => void;
  onDelete: () => void;
  onApplyWallpaper: (id: WallpaperId) => void;
}

export function ContextMenu({
  menu,
  onClose,
  onOpen,
  onRename,
  onDuplicate,
  onCopyPath,
  onDelete,
  onApplyWallpaper,
}: ContextMenuProps) {
  useEffect(() => {
    if (!menu) return;
    const handleClose = () => onClose();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('click', handleClose);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('click', handleClose);
      window.removeEventListener('keydown', handleKey);
    };
  }, [menu, onClose]);

  if (!menu) return null;

  const menuWidth = 200;
  const menuHeight = menu.file.wallpaperId ? 236 : 196;
  const left = Math.min(menu.x, window.innerWidth - menuWidth - 12);
  const top = Math.min(menu.y, window.innerHeight - menuHeight - 12);

  return (
    <div
      style={{ left: Math.max(8, left), top: Math.max(8, top) }}
      onClick={(e) => e.stopPropagation()}
      role="menu"
      className="fixed z-50 w-50 p-1 rounded-[8px] dyn-surface-mid-solid border dyn-outline-border shadow-2xl flex flex-col gap-0.5"
    >
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onOpen();
          onClose();
        }}
        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[5px] text-[13px] text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_100%,transparent)] text-left cursor-pointer"
      >
        <FolderOpen className="w-3.5 h-3.5 dyn-primary-text" />
        <span>{menu.file.isDir ? 'Buka Folder' : 'Pratinjau / Edit'}</span>
      </button>

      {menu.file.wallpaperId && (
        <button
          type="button"
          role="menuitem"
          onClick={() => {
            if (menu.file.wallpaperId) onApplyWallpaper(menu.file.wallpaperId);
            onClose();
          }}
          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[5px] text-[13px] text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_100%,transparent)] text-left cursor-pointer"
        >
          <ImageIcon className="w-3.5 h-3.5 dyn-primary-text" />
          <span>Terapkan Wallpaper</span>
        </button>
      )}

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onRename();
          onClose();
        }}
        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[5px] text-[13px] text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_100%,transparent)] text-left cursor-pointer"
      >
        <Pencil className="w-3.5 h-3.5 text-[#BDC8D1]" />
        <span>Ubah Nama (F2)</span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onDuplicate();
          onClose();
        }}
        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[5px] text-[13px] text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_100%,transparent)] text-left cursor-pointer"
      >
        <CopyPlus className="w-3.5 h-3.5 text-[#BDC8D1]" />
        <span>Duplikat</span>
      </button>

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onCopyPath();
          onClose();
        }}
        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[5px] text-[13px] text-[#DEE3E8] hover:bg-[color-mix(in_srgb,var(--dyn-surface-high)_100%,transparent)] text-left cursor-pointer"
      >
        <Copy className="w-3.5 h-3.5 text-[#BDC8D1]" />
        <span>Salin Path</span>
      </button>

      <div className="my-1 border-t dyn-outline-border" />

      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onDelete();
          onClose();
        }}
        className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-[5px] text-[13px] text-[#FFB4AB] hover:bg-[#93000A]/45 text-left cursor-pointer"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span>Hapus</span>
      </button>
    </div>
  );
}
