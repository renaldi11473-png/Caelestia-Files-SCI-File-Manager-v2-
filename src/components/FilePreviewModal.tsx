import { useEffect, useState } from 'react';
import { Check, Copy, Image as ImageIcon, Save, X } from 'lucide-react';
import { WALLPAPERS } from '../data/initialData';
import type { FileEntry, WallpaperId } from '../types/files';
import { FileIcon } from './FileIcon';

interface FilePreviewModalProps {
  file: FileEntry | null;
  currentPath: string;
  activeWallpaperId: WallpaperId;
  onClose: () => void;
  onSaveContent: (fileId: string, content: string) => void;
  onApplyWallpaper: (wallpaperId: WallpaperId) => void;
  onCopyPath: (path: string) => void;
}

export function FilePreviewModal({
  file,
  currentPath,
  activeWallpaperId,
  onClose,
  onSaveContent,
  onApplyWallpaper,
  onCopyPath,
}: FilePreviewModalProps) {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (file) {
      setDraft(file.preview);
      setCopied(false);
    }
  }, [file]);

  useEffect(() => {
    if (!file) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [file, onClose]);

  if (!file) return null;

  const wallpaper = file.wallpaperId ? WALLPAPERS[file.wallpaperId] : null;
  const fullPath = `${currentPath.replace('~', '/home/arch')}/${file.name}`;
  const isDirty = draft !== file.preview;
  const isEditable = !file.isDir && !wallpaper && !file.name.endsWith('.iso') && !file.name.endsWith('.zst') && !file.name.endsWith('.gz');

  const handleCopy = () => {
    onCopyPath(fullPath);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Pratinjau ${file.name}`}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-[12px] dyn-surface-mid-solid border dyn-outline-border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b dyn-outline-border dyn-surface-low-solid flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-[6px] dyn-container flex items-center justify-center shrink-0">
              <FileIcon name={file.icon} className="w-4 h-4 dyn-primary-text" />
            </div>
            <div className="min-w-0">
              <h3 className="font-[Space_Grotesk] text-[15px] font-semibold text-[#DEE3E8] truncate">
                {file.name}
              </h3>
              <p className="font-mono text-[11px] text-[#BDC8D1] truncate">
                {file.type} · {file.size} · {file.perms}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau"
            className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] dyn-surface-high text-[#DEE3E8] hover:brightness-115 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 flex-1 overflow-y-auto flex flex-col gap-3">
          {wallpaper ? (
            <>
              <div className="w-full aspect-video rounded-[8px] overflow-hidden border dyn-outline-border bg-[#0A0F12]">
                <img
                  src={wallpaper.img}
                  alt={wallpaper.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  <p className="font-[Space_Grotesk] text-[14px] font-semibold text-[#DEE3E8]">
                    {wallpaper.name}
                  </p>
                  <p className="font-mono text-[12px] text-[#BDC8D1]">
                    {wallpaper.hex} · {wallpaper.variant} · 3840x2160
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onApplyWallpaper(wallpaper.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-[6px] text-[13px] font-medium cursor-pointer transition-all duration-150 ${
                    activeWallpaperId === wallpaper.id
                      ? 'dyn-container dyn-primary-border border'
                      : 'dyn-primary-solid hover:opacity-90'
                  }`}
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>
                    {activeWallpaperId === wallpaper.id
                      ? 'Wallpaper Aktif'
                      : 'Terapkan sebagai Wallpaper'}
                  </span>
                </button>
              </div>
            </>
          ) : isEditable ? (
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              spellCheck={false}
              className="w-full min-h-[280px] p-3 rounded-[8px] dyn-surface-lowest border dyn-outline-border font-mono text-[12px] leading-relaxed text-[#DEE3E8] focus:border-[var(--dyn-primary)] focus:outline-none resize-y"
            />
          ) : (
            <pre className="w-full p-3 rounded-[8px] dyn-surface-lowest border dyn-outline-border font-mono text-[12px] leading-relaxed text-[#DEE3E8] whitespace-pre-wrap break-words">
              {file.preview}
            </pre>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 border-t dyn-outline-border dyn-surface-low-solid flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] dyn-surface-high border dyn-outline-border text-[12px] text-[#DEE3E8] hover:brightness-115 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#34D399]" /> : <Copy className="w-3.5 h-3.5 dyn-primary-text" />}
            <span className="font-mono">{copied ? 'Path disalin' : 'Salin Path'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-[6px] dyn-surface-high text-[13px] text-[#DEE3E8] hover:brightness-115 cursor-pointer"
            >
              Tutup
            </button>
            {isEditable && (
              <button
                type="button"
                disabled={!isDirty}
                onClick={() => onSaveContent(file.id, draft)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] dyn-primary-solid text-[13px] font-medium hover:opacity-90 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
