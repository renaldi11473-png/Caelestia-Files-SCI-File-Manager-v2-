import { useEffect, useRef, useState } from 'react';
import { FilePlus, FolderPlus, X } from 'lucide-react';
import type { NewItemModalState } from '../types/files';

interface NewItemModalProps {
  modal: NewItemModalState;
  currentPath: string;
  onClose: () => void;
  onCreate: (name: string, kind: 'file' | 'folder') => void;
}

export function NewItemModal({
  modal,
  currentPath,
  onClose,
  onCreate,
}: NewItemModalProps) {
  const [name, setName] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!modal.open) return;
    setName(modal.kind === 'folder' ? 'folder-baru' : 'catatan.lua');
    const id = setTimeout(() => {
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.select();
      }
    }, 20);
    return () => clearTimeout(id);
  }, [modal.open, modal.kind]);

  if (!modal.open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onCreate(trimmed, modal.kind);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={modal.kind === 'folder' ? 'Buat Folder Baru' : 'Buat Berkas Baru'}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-[12px] dyn-surface-mid-solid border dyn-outline-border shadow-2xl overflow-hidden"
      >
        <div className="px-4 py-3 border-b dyn-outline-border dyn-surface-low-solid flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {modal.kind === 'folder' ? (
              <FolderPlus className="w-4 h-4 dyn-primary-text" />
            ) : (
              <FilePlus className="w-4 h-4 dyn-primary-text" />
            )}
            <h3 className="font-[Space_Grotesk] text-[15px] font-semibold text-[#DEE3E8]">
              {modal.kind === 'folder' ? 'Buat Folder Baru' : 'Buat Berkas Baru'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="w-7 h-7 rounded-[6px] dyn-surface-high text-[#DEE3E8] flex items-center justify-center hover:brightness-115 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 flex flex-col gap-3">
          <p className="font-mono text-[11px] text-[#BDC8D1] truncate">
            Lokasi: {currentPath.replace('~', '/home/arch')}
          </p>
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={modal.kind === 'folder' ? 'nama-folder' : 'nama-berkas.lua'}
            className="w-full px-3 py-2 rounded-[6px] dyn-surface-lowest border dyn-outline-border text-[#DEE3E8] font-mono text-[13px] focus:border-[var(--dyn-primary)] focus:outline-none"
          />
        </div>

        <div className="px-4 py-2.5 border-t dyn-outline-border dyn-surface-low-solid flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-[6px] dyn-surface-high text-[13px] text-[#DEE3E8] hover:brightness-115 cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className="px-3.5 py-1.5 rounded-[6px] dyn-primary-solid text-[13px] font-medium hover:opacity-90 disabled:opacity-45 cursor-pointer"
          >
            Buat
          </button>
        </div>
      </form>
    </div>
  );
}
