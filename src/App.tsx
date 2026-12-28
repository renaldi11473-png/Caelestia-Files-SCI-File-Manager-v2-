import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUp, FolderOpen, X } from 'lucide-react';
import { BreadcrumbBar } from './components/BreadcrumbBar';
import { ContextMenu } from './components/ContextMenu';
import { FileIcon } from './components/FileIcon';
import { FilePreviewModal } from './components/FilePreviewModal';
import { FileViewport } from './components/FileViewport';
import { NewItemModal } from './components/NewItemModal';
import { Sidebar } from './components/Sidebar';
import { StatusFooter } from './components/StatusFooter';
import { TabStrip } from './components/TabStrip';
import { ThunarThemeModal } from './components/ThunarThemeModal';
import { TopBar } from './components/TopBar';
import { WallpaperSyncBar } from './components/WallpaperSyncBar';
import {
  formatBytes,
  formatNowIndonesian,
  getParentPath,
  getTabIconForPath,
  inferFileMeta,
  INITIAL_TABS,
  INITIAL_VFS,
  WALLPAPERS,
} from './data/initialData';
import type {
  ContextMenuState,
  FileEntry,
  FileTab,
  NewItemModalState,
  SortDirection,
  SortField,
  UndoSnapshot,
  ViewMode,
  VirtualFileSystem,
  WallpaperId,
} from './types/files';

const STORAGE_VFS_KEY = 'caelestia_files_vfs_v1';
const STORAGE_WALLPAPER_KEY = 'caelestia_files_wallpaper_v1';

function loadInitialWallpaper(): WallpaperId {
  try {
    const saved = localStorage.getItem(STORAGE_WALLPAPER_KEY) as WallpaperId | null;
    if (saved && WALLPAPERS[saved]) return saved;
  } catch {
    // ignore storage errors
  }
  return 'glacial';
}

function loadInitialVfs(): VirtualFileSystem {
  try {
    const raw = localStorage.getItem(STORAGE_VFS_KEY);
    if (!raw) return INITIAL_VFS;
    const parsed = JSON.parse(raw) as VirtualFileSystem;
    if (parsed && typeof parsed === 'object' && Array.isArray(parsed['~/.config/caelestia'])) {
      const merged: VirtualFileSystem = { ...INITIAL_VFS, ...parsed };
      // Ensure archive entries stay browsable for returning sessions
      for (const path of Object.keys(INITIAL_VFS)) {
        if (!merged[path]) merged[path] = INITIAL_VFS[path];
      }
      if (merged['~/Downloads']) {
        merged['~/Downloads'] = merged['~/Downloads'].map((item) => {
          const seed = INITIAL_VFS['~/Downloads'].find((s) => s.id === item.id);
          return seed?.isArchive ? { ...item, isArchive: true, targetPath: seed.targetPath, type: seed.type } : item;
        });
      }
      if (merged['/mnt/nvme-data']) {
        merged['/mnt/nvme-data'] = merged['/mnt/nvme-data'].map((item) => {
          const seed = INITIAL_VFS['/mnt/nvme-data'].find((s) => s.id === item.id);
          return seed?.isArchive ? { ...item, isArchive: true, targetPath: seed.targetPath, type: seed.type } : item;
        });
      }
      return merged;
    }
  } catch {
    // ignore storage errors
  }
  return INITIAL_VFS;
}

function matchesSearchQuery(file: FileEntry, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  // Support simple wildcard patterns like *.lua, *.json, hypr*
  if (q.includes('*')) {
    const escaped = q.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
    const regex = new RegExp(`^${escaped}$`, 'i');
    if (regex.test(file.name)) return true;
  }

  return (
    file.name.toLowerCase().includes(q) ||
    file.type.toLowerCase().includes(q) ||
    (file.tag ? file.tag.toLowerCase().includes(q) : false)
  );
}

export default function App() {
  const [wallpaperId, setWallpaperId] = useState<WallpaperId>(loadInitialWallpaper);
  const [vfs, setVfs] = useState<VirtualFileSystem>(loadInitialVfs);
  const [tabs, setTabs] = useState<FileTab[]>(INITIAL_TABS);
  const [activeTabId, setActiveTabId] = useState<string>(INITIAL_TABS[0].id);
  const [selectedFileId, setSelectedFileId] = useState<string | null>('f1');
  const [renamingFileId, setRenamingFileId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState<'lua' | 'json' | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [wallpaperDrawerOpen, setWallpaperDrawerOpen] = useState(true);
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [previewFileId, setPreviewFileId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [newItemModal, setNewItemModal] = useState<NewItemModalState>({
    open: false,
    kind: 'file',
  });
  const [thunarModalOpen, setThunarModalOpen] = useState(false);
  const [dualPane, setDualPane] = useState(false);
  const [secondaryPath, setSecondaryPath] = useState('~/Downloads');
  const [undoStack, setUndoStack] = useState<UndoSnapshot[]>([]);
  const [statusMessage, setStatusMessage] = useState(
    'Siap · Space: Quick Look · F2: Ubah nama · F3: Panel Ganda · Ctrl+Z: Undo'
  );

  const activeTheme = WALLPAPERS[wallpaperId];
  const activeTab = useMemo(
    () => tabs.find((t) => t.id === activeTabId) ?? tabs[0],
    [tabs, activeTabId]
  );

  // Sync Material You CSS variables with active wallpaper
  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--dyn-primary', activeTheme.primary);
    root.setProperty('--dyn-on-primary', activeTheme.onPrimary);
    root.setProperty('--dyn-primary-container', activeTheme.container);
    root.setProperty('--dyn-on-primary-container', activeTheme.onContainer);
    root.setProperty('--dyn-secondary', activeTheme.secondary);
    root.setProperty('--dyn-tertiary', activeTheme.tertiary);
    root.setProperty('--dyn-surface', activeTheme.surface);
    root.setProperty('--dyn-surface-lowest', activeTheme.surfaceLowest);
    root.setProperty('--dyn-surface-low', activeTheme.surfaceLow);
    root.setProperty('--dyn-surface-mid', activeTheme.surfaceMid);
    root.setProperty('--dyn-surface-high', activeTheme.surfaceHigh);
    root.setProperty('--dyn-surface-highest', activeTheme.surfaceHighest);
    root.setProperty('--dyn-outline-variant', activeTheme.outlineVariant);

    try {
      localStorage.setItem(STORAGE_WALLPAPER_KEY, wallpaperId);
    } catch {
      // ignore storage errors
    }
  }, [activeTheme, wallpaperId]);

  // Persist VFS edits locally
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_VFS_KEY, JSON.stringify(vfs));
    } catch {
      // ignore storage errors
    }
  }, [vfs]);

  const currentDirectoryFiles = useMemo(
    () => vfs[activeTab.path] ?? [],
    [vfs, activeTab.path]
  );

  const visibleFiles = useMemo(() => {
    const filtered = currentDirectoryFiles.filter((file) => {
      const okSearch = matchesSearchQuery(file, searchQuery);
      const okTag = !activeTag || file.tag === activeTag;
      return okSearch && okTag;
    });

    if (viewMode === 'grid') return filtered;

    return [...filtered].sort((a, b) => {
      // Always keep directories grouped first when sorting by name
      if (sortField === 'name' && Boolean(a.isDir) !== Boolean(b.isDir)) {
        return a.isDir ? -1 : 1;
      }
      let cmp = 0;
      switch (sortField) {
        case 'name':
          cmp = a.name.localeCompare(b.name);
          break;
        case 'size':
          cmp = a.sizeBytes - b.sizeBytes;
          break;
        case 'modified':
          cmp = a.modifiedSort - b.modifiedSort;
          break;
        case 'perms':
          cmp = a.perms.localeCompare(b.perms);
          break;
      }
      return sortDirection === 'asc' ? cmp : -cmp;
    });
  }, [currentDirectoryFiles, searchQuery, activeTag, viewMode, sortField, sortDirection]);

  const previewFile = useMemo(
    () =>
      previewFileId
        ? currentDirectoryFiles.find((f) => f.id === previewFileId) ?? null
        : null,
    [previewFileId, currentDirectoryFiles]
  );

  const applyWallpaper = useCallback((id: WallpaperId) => {
    const theme = WALLPAPERS[id];
    setWallpaperId(id);
    setStatusMessage(`Tema Caelestia diperbarui ke ${theme.name} (${theme.hex})`);

    // Keep ~/.config/caelestia/scheme.json in sync with active wallpaper
    setVfs((prev) => {
      const configList = prev['~/.config/caelestia'];
      if (!configList) return prev;
      const updated = configList.map((entry) => {
        if (entry.name !== 'scheme.json') return entry;
        return {
          ...entry,
          modified: formatNowIndonesian(),
          modifiedSort: Math.floor(Date.now() / 1000),
          preview: JSON.stringify(
            {
              scheme: 'dynamic',
              source: theme.fileName,
              variant: theme.variant.toLowerCase().replace(/\s+/g, '_'),
              mode: 'dark',
              palette: {
                primary: theme.primary,
                onPrimary: theme.onPrimary,
                primaryContainer: theme.container,
                surface: theme.surface,
                surfaceLow: theme.surfaceLow,
                surfaceMid: theme.surfaceMid,
                surfaceHigh: theme.surfaceHigh,
              },
            },
            null,
            2
          ),
        };
      });
      return { ...prev, '~/.config/caelestia': updated };
    });
  }, []);

  const navigateTabTo = useCallback(
    (path: string) => {
      const label = path === '~/Home' ? 'Home' : path.split('/').pop() || 'Home';
      setTabs((prev) =>
        prev.map((tab) =>
          tab.id === activeTab.id
            ? { ...tab, path, label, icon: getTabIconForPath(path) }
            : tab
        )
      );
      setActiveTag(null);
      setRenamingFileId(null);
      setPreviewFileId(null);
      const nextFiles = vfs[path] ?? [];
      setSelectedFileId(nextFiles[0]?.id ?? null);
      setStatusMessage(`Membuka direktori: ${path.replace('~', '/home/arch')}`);
    },
    [activeTab.id, vfs]
  );

  const handleAddTab = useCallback(() => {
    const newId = `t${Date.now()}`;
    const newTab: FileTab = {
      id: newId,
      path: '~/Home',
      label: 'Home',
      icon: 'home',
    };
    setTabs((prev) => [...prev, newTab]);
    setActiveTabId(newId);
    setActiveTag(null);
    setRenamingFileId(null);
    setPreviewFileId(null);
    const nextFiles = vfs['~/Home'] ?? [];
    setSelectedFileId(nextFiles[0]?.id ?? null);
    setStatusMessage('Tab baru dibuka: /home/arch');
  }, [vfs]);

  const handleCloseTab = useCallback(
    (tabId: string) => {
      setTabs((prev) => {
        if (prev.length <= 1) return prev;
        const idx = prev.findIndex((t) => t.id === tabId);
        const remaining = prev.filter((t) => t.id !== tabId);
        if (activeTabId === tabId) {
          const nextTab = remaining[Math.max(0, idx - 1)];
          setActiveTabId(nextTab.id);
          const files = vfs[nextTab.path] ?? [];
          setSelectedFileId(files[0]?.id ?? null);
        }
        return remaining;
      });
    },
    [activeTabId, vfs]
  );

  const handleSelectTab = useCallback(
    (tabId: string) => {
      setActiveTabId(tabId);
      setRenamingFileId(null);
      setPreviewFileId(null);
      const targetTab = tabs.find((t) => t.id === tabId);
      if (targetTab) {
        const files = vfs[targetTab.path] ?? [];
        setSelectedFileId(files[0]?.id ?? null);
      }
    },
    [tabs, vfs]
  );

  const pushUndo = useCallback(
    (snapshotVfs: VirtualFileSystem, description: string) => {
      setUndoStack((prev) => [...prev.slice(-19), { vfs: snapshotVfs, description }]);
    },
    []
  );

  const handleUndo = useCallback(() => {
    setUndoStack((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setVfs(last.vfs);
      setStatusMessage(`Diurungkan: ${last.description}`);
      return prev.slice(0, -1);
    });
  }, []);

  const handleCommitRename = useCallback(
    (fileId: string, newName: string) => {
      const trimmed = newName.trim();
      setRenamingFileId(null);
      if (!trimmed) return;

      const list = vfs[activeTab.path] ?? [];
      const target = list.find((f) => f.id === fileId);
      if (!target || target.name === trimmed) return;

      pushUndo(vfs, `Ubah nama ${target.name} → ${trimmed}`);
      const oldName = target.name;
      const updatedList = list.map((f) =>
        f.id === fileId
          ? {
              ...f,
              name: trimmed,
              ...(f.isDir || f.isArchive ? {} : inferFileMeta(trimmed)),
              modified: formatNowIndonesian(),
              modifiedSort: Math.floor(Date.now() / 1000),
            }
          : f
      );
      setVfs((prev) => ({ ...prev, [activeTab.path]: updatedList }));
      setStatusMessage(`Berhasil ubah nama: ${oldName} → ${trimmed}`);
    },
    [activeTab.path, vfs, pushUndo]
  );

  const handleOpenItem = useCallback(
    (file: FileEntry) => {
      if ((file.isDir || file.isArchive) && file.targetPath) {
        navigateTabTo(file.targetPath);
        if (file.isArchive) {
          setStatusMessage(`Membuka arsip sebagai folder: ${file.name}`);
        }
        return;
      }
      setSelectedFileId(file.id);
      setPreviewFileId(file.id);
    },
    [navigateTabTo]
  );

  const handleSaveFileContent = useCallback(
    (fileId: string, content: string) => {
      const bytes = new Blob([content]).size;
      const list = vfs[activeTab.path] ?? [];
      const saved = list.find((f) => f.id === fileId);
      if (!saved) return;
      pushUndo(vfs, `Sunting ${saved.name}`);
      const updated = list.map((f) =>
        f.id === fileId
          ? {
              ...f,
              preview: content,
              sizeBytes: bytes,
              size: formatBytes(bytes),
              modified: formatNowIndonesian(),
              modifiedSort: Math.floor(Date.now() / 1000),
            }
          : f
      );
      setVfs((prev) => ({ ...prev, [activeTab.path]: updated }));
      setStatusMessage(`Perubahan disimpan: ${saved.name} (${formatBytes(bytes)})`);
      setPreviewFileId(null);
    },
    [activeTab.path, vfs, pushUndo]
  );

  const handleCreateItem = useCallback(
    (name: string, kind: 'file' | 'folder') => {
      const id = `item-${Date.now()}`;
      const nowSec = Math.floor(Date.now() / 1000);
      const modified = formatNowIndonesian();
      pushUndo(vfs, `Buat ${kind === 'folder' ? 'folder' : 'berkas'} ${name}`);

      if (kind === 'folder') {
        const newPath = `${activeTab.path}/${name}`;
        const folderEntry: FileEntry = {
          id,
          name,
          type: 'Direktori · 0 berkas',
          icon: 'folder',
          size: '0 B',
          sizeBytes: 0,
          perms: 'drwxr-xr-x',
          modified,
          modifiedSort: nowSec,
          isDir: true,
          targetPath: newPath,
          preview: `Direktori ${name} (kosong).`,
        };
        setVfs((prev) => ({
          ...prev,
          [activeTab.path]: [...(prev[activeTab.path] ?? []), folderEntry],
          [newPath]: prev[newPath] ?? [],
        }));
        setSelectedFileId(id);
        setStatusMessage(`Folder baru dibuat: ${name}`);
      } else {
        const meta = inferFileMeta(name);
        const starterContent = meta.tag === 'json' ? '{\n  \n}\n' : meta.tag === 'lua' ? '-- Konfigurasi Lua baru\n' : '';
        const bytes = new Blob([starterContent]).size;
        const fileEntry: FileEntry = {
          id,
          name,
          ...meta,
          size: formatBytes(bytes),
          sizeBytes: bytes,
          perms: name.endsWith('.sh') ? '-rwxr-xr-x' : '-rw-r--r--',
          modified,
          modifiedSort: nowSec,
          preview: starterContent,
        };
        setVfs((prev) => ({
          ...prev,
          [activeTab.path]: [...(prev[activeTab.path] ?? []), fileEntry],
        }));
        setSelectedFileId(id);
        setStatusMessage(`Berkas baru dibuat: ${name}`);
      }
    },
    [activeTab.path, vfs, pushUndo]
  );

  const handleDuplicateItem = useCallback(
    (file: FileEntry) => {
      const id = `copy-${Date.now()}`;
      const dotIdx = file.name.lastIndexOf('.');
      const copyName =
        !file.isDir && dotIdx > 0
          ? `${file.name.slice(0, dotIdx)}-salinan${file.name.slice(dotIdx)}`
          : `${file.name}-salinan`;
      pushUndo(vfs, `Duplikat ${file.name}`);
      const newEntry: FileEntry = {
        ...file,
        id,
        name: copyName,
        targetPath: file.isDir ? `${activeTab.path}/${copyName}` : undefined,
        modified: formatNowIndonesian(),
        modifiedSort: Math.floor(Date.now() / 1000),
      };
      setVfs((prev) => ({
        ...prev,
        [activeTab.path]: [...(prev[activeTab.path] ?? []), newEntry],
        ...(file.isDir && newEntry.targetPath ? { [newEntry.targetPath]: [] } : {}),
      }));
      setSelectedFileId(id);
      setStatusMessage(`Duplikat dibuat: ${copyName}`);
    },
    [activeTab.path, vfs, pushUndo]
  );

  const handleDeleteItem = useCallback(
    (file: FileEntry) => {
      pushUndo(vfs, `Hapus ${file.name}`);
      const list = (vfs[activeTab.path] ?? []).filter((f) => f.id !== file.id);
      setSelectedFileId(list[0]?.id ?? null);
      setVfs((prev) => ({ ...prev, [activeTab.path]: list }));
      if (previewFileId === file.id) setPreviewFileId(null);
      setStatusMessage(`Dihapus: ${file.name} (Ctrl+Z untuk mengurungkan)`);
    },
    [activeTab.path, previewFileId, vfs, pushUndo]
  );

  const handleCopyPath = useCallback((fullPath: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(fullPath).catch(() => {
        // clipboard fallback ignored silently
      });
    }
    setStatusMessage(`Path disalin: ${fullPath}`);
  }, []);

  const handleSortChange = useCallback(
    (field: SortField) => {
      if (sortField === field) {
        setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
      } else {
        setSortField(field);
        setSortDirection('asc');
      }
    },
    [sortField]
  );

  // Global keyboard shortcuts (F2 rename, Ctrl+T new tab, Delete remove)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditingInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable;

      if (e.key === 'F2' && selectedFileId && !isEditingInput && !previewFileId && !thunarModalOpen) {
        e.preventDefault();
        setRenamingFileId(selectedFileId);
        return;
      }

      if (e.key === 'F3' && !isEditingInput) {
        e.preventDefault();
        setDualPane((d) => {
          const next = !d;
          setStatusMessage(next ? 'Panel Ganda diaktifkan (F3)' : 'Panel Ganda dinonaktifkan');
          return next;
        });
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !isEditingInput) {
        e.preventDefault();
        handleUndo();
        return;
      }

      if (e.key === ' ' && selectedFileId && !isEditingInput && !previewFileId && !thunarModalOpen && !newItemModal.open && !renamingFileId) {
        const file = currentDirectoryFiles.find((f) => f.id === selectedFileId);
        if (file && !file.isDir) {
          e.preventDefault();
          setPreviewFileId(file.id);
          setStatusMessage(`Quick Look: ${file.name}`);
          return;
        }
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 't') {
        e.preventDefault();
        handleAddTab();
        return;
      }

      if (
        e.key === 'Delete' &&
        selectedFileId &&
        !isEditingInput &&
        !previewFileId &&
        !newItemModal.open &&
        !thunarModalOpen
      ) {
        const file = currentDirectoryFiles.find((f) => f.id === selectedFileId);
        if (file) {
          e.preventDefault();
          handleDeleteItem(file);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    selectedFileId,
    previewFileId,
    newItemModal.open,
    thunarModalOpen,
    renamingFileId,
    currentDirectoryFiles,
    handleAddTab,
    handleDeleteItem,
    handleUndo,
  ]);

  return (
    <div className="min-h-screen h-full flex flex-col dyn-surface relative overflow-x-hidden theme-morph text-[#DEE3E8]">
      {/* Atmospheric Wallpaper Layer */}
      <div className="pointer-events-none fixed inset-0 z-0 opacity-25">
        <img
          src={activeTheme.img}
          alt={`Wallpaper ${activeTheme.name}`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-opacity duration-300"
        />
      </div>

      {/* Top SCI Window Bar */}
      <TopBar
        activeTheme={activeTheme}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q) setActiveTag(null);
        }}
        onToggleSidebar={() => setSidebarCollapsed((c) => !c)}
        onToggleWallpaperDrawer={() => setWallpaperDrawerOpen((o) => !o)}
        wallpaperDrawerOpen={wallpaperDrawerOpen}
        onOpenThunarExport={() => setThunarModalOpen(true)}
        onQuickRename={() => {
          if (selectedFileId) setRenamingFileId(selectedFileId);
        }}
        canRename={Boolean(selectedFileId)}
      />

      {/* Material You Live Wallpaper Sync Drawer */}
      <WallpaperSyncBar
        open={wallpaperDrawerOpen}
        activeTheme={activeTheme}
        onSelectWallpaper={applyWallpaper}
        onClose={() => setWallpaperDrawerOpen(false)}
      />

      {/* Main 2-Column Workspace */}
      <div className="relative z-10 flex-1 grid grid-cols-1 lg:grid-cols-[auto_1fr] min-h-0">
        <Sidebar
          collapsed={sidebarCollapsed}
          activePath={activeTab.path}
          activeTag={activeTag}
          onNavigate={navigateTabTo}
          onToggleTag={(tag) => {
            setActiveTag((prev) => {
              const next = prev === tag ? null : tag;
              setStatusMessage(
                next ? `Filter aktif: tag ${next.toUpperCase()}` : 'Filter tag dinonaktifkan'
              );
              return next;
            });
          }}
        />

        <main className="flex flex-col bg-[color-mix(in_srgb,var(--dyn-surface)_78%,transparent)] backdrop-blur-sm min-w-0 min-h-0">
          <TabStrip
            tabs={tabs}
            activeTabId={activeTab.id}
            onSelectTab={handleSelectTab}
            onCloseTab={handleCloseTab}
            onAddTab={handleAddTab}
          />

          <BreadcrumbBar
            currentPath={activeTab.path}
            itemCount={visibleFiles.length}
            activeTag={activeTag}
            viewMode={viewMode}
            dualPane={dualPane}
            canUndo={undoStack.length > 0}
            onNavigateUp={() => navigateTabTo(getParentPath(activeTab.path))}
            onNavigatePath={navigateTabTo}
            onChangeViewMode={(mode) => {
              setViewMode(mode);
              setStatusMessage(
                mode === 'grid' ? 'Tampilan diubah ke Grid' : 'Tampilan diubah ke Daftar'
              );
            }}
            onToggleDualPane={() => {
              setDualPane((d) => {
                const next = !d;
                setStatusMessage(next ? 'Panel Ganda diaktifkan (F3)' : 'Panel Ganda dinonaktifkan');
                return next;
              });
            }}
            onUndo={handleUndo}
            onClearTag={() => setActiveTag(null)}
            onNewFile={() => setNewItemModal({ open: true, kind: 'file' })}
            onNewFolder={() => setNewItemModal({ open: true, kind: 'folder' })}
          />

          <div
            className={`flex-1 min-h-0 flex ${
              dualPane ? 'flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-[var(--dyn-outline-variant)]' : 'flex-col'
            }`}
          >
            <div className="flex-1 min-w-0 min-h-0 flex flex-col">
              <FileViewport
                files={visibleFiles}
                viewMode={viewMode}
                selectedFileId={selectedFileId}
                renamingFileId={renamingFileId}
                searchQuery={searchQuery}
                activeTag={activeTag}
                sortField={sortField}
                sortDirection={sortDirection}
                onSelectFile={setSelectedFileId}
                onStartRename={setRenamingFileId}
                onCommitRename={handleCommitRename}
                onCancelRename={() => setRenamingFileId(null)}
                onOpenItem={handleOpenItem}
                onContextMenu={(e, file) => setContextMenu({ x: e.clientX, y: e.clientY, file })}
                onSortChange={handleSortChange}
                onResetFilters={() => {
                  setSearchQuery('');
                  setActiveTag(null);
                }}
                onCreateFolder={() => setNewItemModal({ open: true, kind: 'folder' })}
              />
            </div>

            {dualPane && (
              <section
                aria-label="Panel Kedua"
                className="w-full lg:w-[40%] xl:w-[38%] min-h-[240px] flex flex-col dyn-surface-low"
              >
                <div className="px-3 py-2 border-b dyn-outline-border dyn-surface-mid flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      type="button"
                      onClick={() => setSecondaryPath(getParentPath(secondaryPath))}
                      aria-label="Naik direktori panel kedua"
                      className="inline-flex items-center justify-center w-6 h-6 rounded-[4px] dyn-surface-high text-[#DEE3E8] hover:brightness-115 shrink-0 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <FolderOpen className="w-3.5 h-3.5 dyn-primary-text shrink-0" />
                    <span className="font-mono text-[11.5px] text-[#DEE3E8] truncate">
                      {secondaryPath.replace('~', '/home/arch')}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDualPane(false)}
                    aria-label="Tutup panel kedua"
                    className="inline-flex items-center justify-center w-6 h-6 rounded-[4px] dyn-surface-high text-[#BDC8D1] hover:text-[#DEE3E8] shrink-0 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1">
                  {(vfs[secondaryPath] ?? []).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onDoubleClick={() => {
                        if ((item.isDir || item.isArchive) && item.targetPath) {
                          setSecondaryPath(item.targetPath);
                        } else {
                          navigateTabTo(secondaryPath);
                          setSelectedFileId(item.id);
                          setPreviewFileId(item.id);
                        }
                      }}
                      className="w-full px-2.5 py-1.5 rounded-[6px] dyn-surface-low-solid border dyn-outline-border hover:border-[var(--dyn-primary)] flex items-center justify-between gap-2 text-left transition-colors duration-150 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <FileIcon
                          name={item.icon}
                          className={`w-4 h-4 shrink-0 ${
                            item.isDir || item.isArchive ? 'dyn-primary-text' : 'text-[#A4CCE6]'
                          }`}
                        />
                        <span className="text-[13px] text-[#DEE3E8] truncate">{item.name}</span>
                      </div>
                      <span className="font-mono text-[11px] text-[#BDC8D1] tabular-nums shrink-0">
                        {item.size}
                      </span>
                    </button>
                  ))}
                  {(vfs[secondaryPath] ?? []).length === 0 && (
                    <p className="p-4 text-center font-mono text-[11.5px] text-[#BDC8D1]">
                      Direktori kosong
                    </p>
                  )}
                </div>
              </section>
            )}
          </div>

          <StatusFooter message={statusMessage} />
        </main>
      </div>

      {/* File Preview / Code Editor / Wallpaper Viewer Modal */}
      <FilePreviewModal
        file={previewFile}
        currentPath={activeTab.path}
        activeWallpaperId={wallpaperId}
        onClose={() => setPreviewFileId(null)}
        onSaveContent={handleSaveFileContent}
        onApplyWallpaper={applyWallpaper}
        onCopyPath={handleCopyPath}
      />

      {/* Right-click Context Menu */}
      <ContextMenu
        menu={contextMenu}
        onClose={() => setContextMenu(null)}
        onOpen={() => {
          if (contextMenu) handleOpenItem(contextMenu.file);
        }}
        onRename={() => {
          if (contextMenu) {
            setSelectedFileId(contextMenu.file.id);
            setRenamingFileId(contextMenu.file.id);
          }
        }}
        onDuplicate={() => {
          if (contextMenu) handleDuplicateItem(contextMenu.file);
        }}
        onCopyPath={() => {
          if (contextMenu) {
            const fullPath = `${activeTab.path.replace('~', '/home/arch')}/${contextMenu.file.name}`;
            handleCopyPath(fullPath);
          }
        }}
        onDelete={() => {
          if (contextMenu) handleDeleteItem(contextMenu.file);
        }}
        onApplyWallpaper={applyWallpaper}
      />

      {/* Create New File / Folder Dialog */}
      <NewItemModal
        modal={newItemModal}
        currentPath={activeTab.path}
        onClose={() => setNewItemModal((prev) => ({ ...prev, open: false }))}
        onCreate={handleCreateItem}
      />

      {/* Export GTK 3 Theme for Thunar */}
      <ThunarThemeModal
        open={thunarModalOpen}
        activeTheme={activeTheme}
        onClose={() => setThunarModalOpen(false)}
        onNotify={(msg) => setStatusMessage(msg)}
      />
    </div>
  );
}
