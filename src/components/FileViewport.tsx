import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, FolderOpen, SearchX } from 'lucide-react';
import { WALLPAPERS } from '../data/initialData';
import type { FileEntry, SortDirection, SortField, ViewMode } from '../types/files';
import { FileIcon } from './FileIcon';

interface FileViewportProps {
  files: FileEntry[];
  viewMode: ViewMode;
  selectedFileId: string | null;
  renamingFileId: string | null;
  searchQuery: string;
  activeTag: 'lua' | 'json' | null;
  sortField: SortField;
  sortDirection: SortDirection;
  onSelectFile: (id: string) => void;
  onStartRename: (id: string) => void;
  onCommitRename: (id: string, newName: string) => void;
  onCancelRename: () => void;
  onOpenItem: (file: FileEntry) => void;
  onContextMenu: (e: React.MouseEvent, file: FileEntry) => void;
  onSortChange: (field: SortField) => void;
  onResetFilters: () => void;
  onCreateFolder: () => void;
}

function RenameInput({
  initialValue,
  onCommit,
  onCancel,
}: {
  initialValue: string;
  onCommit: (val: string) => void;
  onCancel: () => void;
}) {
  const [val, setVal] = useState(initialValue);
  const inputRef = useRef<HTMLInputElement>(null);
  const committedRef = useRef(false);

  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.focus();
    const dotIndex = initialValue.lastIndexOf('.');
    if (dotIndex > 0) {
      el.setSelectionRange(0, dotIndex);
    } else {
      el.select();
    }
  }, [initialValue]);

  const finish = () => {
    if (committedRef.current) return;
    committedRef.current = true;
    onCommit(val);
  };

  return (
    <input
      ref={inputRef}
      type="text"
      value={val}
      onChange={(e) => setVal(e.target.value)}
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Enter') finish();
        if (e.key === 'Escape') {
          committedRef.current = true;
          onCancel();
        }
      }}
      onBlur={finish}
      className="w-full px-2 py-1 rounded-[4px] dyn-surface-lowest border dyn-primary-border text-[#DEE3E8] font-mono text-[12px] focus:outline-none"
    />
  );
}

function SortHeader({
  label,
  field,
  activeField,
  direction,
  onClick,
  align = 'left',
}: {
  label: string;
  field: SortField;
  activeField: SortField;
  direction: SortDirection;
  onClick: (field: SortField) => void;
  align?: 'left' | 'right';
}) {
  const isActive = activeField === field;
  return (
    <button
      type="button"
      onClick={() => onClick(field)}
      className={`inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider cursor-pointer transition-colors duration-150 ${
        isActive ? 'dyn-primary-text' : 'text-[#BDC8D1] hover:text-[#DEE3E8]'
      } ${align === 'right' ? 'justify-end' : 'justify-start'}`}
    >
      <span>{label}</span>
      {isActive &&
        (direction === 'asc' ? (
          <ArrowUp className="w-3 h-3" />
        ) : (
          <ArrowDown className="w-3 h-3" />
        ))}
    </button>
  );
}

export function FileViewport({
  files,
  viewMode,
  selectedFileId,
  renamingFileId,
  searchQuery,
  activeTag,
  sortField,
  sortDirection,
  onSelectFile,
  onStartRename,
  onCommitRename,
  onCancelRename,
  onOpenItem,
  onContextMenu,
  onSortChange,
  onResetFilters,
  onCreateFolder,
}: FileViewportProps) {
  if (files.length === 0) {
    const hasFilter = Boolean(searchQuery || activeTag);
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
        <div className="w-12 h-12 rounded-[10px] dyn-surface-high border dyn-outline-border flex items-center justify-center mb-3">
          {hasFilter ? (
            <SearchX className="w-6 h-6 dyn-primary-text" />
          ) : (
            <FolderOpen className="w-6 h-6 dyn-primary-text" />
          )}
        </div>
        <h3 className="font-[Space_Grotesk] text-[16px] font-semibold text-[#DEE3E8]">
          {hasFilter ? 'Tidak ada berkas yang cocok' : 'Direktori ini kosong'}
        </h3>
        <p className="text-[13px] text-[#BDC8D1] mt-1 max-w-sm">
          {hasFilter
            ? `Coba kata kunci atau pola ekstensi lain${searchQuery ? ` selain "${searchQuery}"` : ''}.`
            : 'Buat folder atau berkas baru untuk mulai mengisi direktori ini.'}
        </p>
        <div className="mt-4 flex items-center gap-2">
          {hasFilter ? (
            <button
              type="button"
              onClick={onResetFilters}
              className="px-3.5 py-1.5 rounded-[6px] dyn-primary-solid text-[13px] font-medium hover:opacity-90 cursor-pointer"
            >
              Atur Ulang Filter
            </button>
          ) : (
            <button
              type="button"
              onClick={onCreateFolder}
              className="px-3.5 py-1.5 rounded-[6px] dyn-primary-solid text-[13px] font-medium hover:opacity-90 cursor-pointer"
            >
              Buat Folder Baru
            </button>
          )}
        </div>
      </div>
    );
  }

  if (viewMode === 'grid') {
    return (
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 items-stretch">
          {files.map((file) => {
            const isSelected = file.id === selectedFileId;
            const isRenaming = file.id === renamingFileId;
            const wallThumb = file.wallpaperId ? WALLPAPERS[file.wallpaperId]?.img : null;

            return (
              <div
                key={file.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectFile(file.id)}
                onDoubleClick={() => {
                  if (!isRenaming) onOpenItem(file);
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  onSelectFile(file.id);
                  onContextMenu(e, file);
                }}
                onKeyDown={(e) => {
                  if (isRenaming) return;
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    onOpenItem(file);
                  }
                }}
                className={`p-3 rounded-[8px] flex flex-col gap-2 cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dyn-primary)] ${
                  isSelected
                    ? 'dyn-surface-high border-2 dyn-primary-border'
                    : 'dyn-surface-low-solid border dyn-outline-border hover:border-[var(--dyn-primary)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <FileIcon
                    name={file.icon}
                    className={`w-6 h-6 shrink-0 ${
                      file.isDir ? 'dyn-primary-text' : 'text-[#A4CCE6]'
                    }`}
                  />
                  <span className="font-mono text-[11px] text-[#BDC8D1] tabular-nums">
                    {file.size}
                  </span>
                </div>

                {wallThumb && (
                  <div className="w-full h-24 rounded-[6px] overflow-hidden border dyn-outline-border bg-[#0A0F12]">
                    <img
                      src={wallThumb}
                      alt={file.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="min-w-0">
                  {isRenaming ? (
                    <RenameInput
                      initialValue={file.name}
                      onCommit={(newName) => onCommitRename(file.id, newName)}
                      onCancel={onCancelRename}
                    />
                  ) : (
                    <p
                      onDoubleClick={(e) => {
                        e.stopPropagation();
                        onSelectFile(file.id);
                        onStartRename(file.id);
                      }}
                      title="Klik 2x nama untuk ubah nama"
                      className="text-[14px] font-medium text-[#DEE3E8] break-all leading-snug"
                    >
                      {file.name}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 mt-auto pt-1">
                  <span className="font-mono text-[11px] text-[#BDC8D1]">
                    {file.perms}
                  </span>
                  <span className="font-mono text-[11px] text-[#BDC8D1] tabular-nums">
                    {file.modified}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-4 overflow-y-auto">
      <div className="flex flex-col gap-1">
        {/* Column headers */}
        <div className="hidden sm:grid grid-cols-[minmax(0,1fr)_120px_110px_88px] gap-4 px-3 py-1.5 border-b dyn-outline-border mb-1">
          <SortHeader
            label="Nama"
            field="name"
            activeField={sortField}
            direction={sortDirection}
            onClick={onSortChange}
          />
          <SortHeader
            label="Izin"
            field="perms"
            activeField={sortField}
            direction={sortDirection}
            onClick={onSortChange}
          />
          <SortHeader
            label="Dimodifikasi"
            field="modified"
            activeField={sortField}
            direction={sortDirection}
            onClick={onSortChange}
          />
          <SortHeader
            label="Ukuran"
            field="size"
            activeField={sortField}
            direction={sortDirection}
            onClick={onSortChange}
            align="right"
          />
        </div>

        {files.map((file) => {
          const isSelected = file.id === selectedFileId;
          const isRenaming = file.id === renamingFileId;

          return (
            <div
              key={file.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectFile(file.id)}
              onDoubleClick={() => {
                if (!isRenaming) onOpenItem(file);
              }}
              onContextMenu={(e) => {
                e.preventDefault();
                onSelectFile(file.id);
                onContextMenu(e, file);
              }}
              onKeyDown={(e) => {
                if (isRenaming) return;
                if (e.key === 'Enter') {
                  e.preventDefault();
                  onOpenItem(file);
                }
              }}
              className={`px-3 py-2 rounded-[6px] grid grid-cols-1 sm:grid-cols-[minmax(0,1fr)_120px_110px_88px] gap-2 sm:gap-4 items-center cursor-pointer transition-colors duration-150 ${
                isSelected
                  ? 'dyn-surface-high border dyn-primary-border'
                  : 'dyn-surface-low-solid border dyn-outline-border hover:border-[var(--dyn-primary)]'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileIcon
                  name={file.icon}
                  className={`w-4.5 h-4.5 shrink-0 ${
                    file.isDir ? 'dyn-primary-text' : 'text-[#A4CCE6]'
                  }`}
                />
                {isRenaming ? (
                  <div className="flex-1 min-w-0">
                    <RenameInput
                      initialValue={file.name}
                      onCommit={(newName) => onCommitRename(file.id, newName)}
                      onCancel={onCancelRename}
                    />
                  </div>
                ) : (
                  <span
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      onSelectFile(file.id);
                      onStartRename(file.id);
                    }}
                    className="text-[14px] text-[#DEE3E8] truncate"
                  >
                    {file.name}
                  </span>
                )}
              </div>

              <span className="hidden sm:block font-mono text-[11px] text-[#BDC8D1]">
                {file.perms}
              </span>
              <span className="hidden sm:block font-mono text-[11px] text-[#BDC8D1] tabular-nums">
                {file.modified}
              </span>
              <span className="font-mono text-[11px] text-[#BDC8D1] tabular-nums sm:text-right">
                {file.size}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
