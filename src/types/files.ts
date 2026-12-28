export type WallpaperId = 'glacial' | 'crimson' | 'emerald' | 'amber';

export interface WallpaperTheme {
  id: WallpaperId;
  name: string;
  fileName: string;
  img: string;
  variant: string;
  hex: string;
  primary: string;
  onPrimary: string;
  container: string;
  onContainer: string;
  secondary: string;
  tertiary: string;
  surface: string;
  surfaceLowest: string;
  surfaceLow: string;
  surfaceMid: string;
  surfaceHigh: string;
  surfaceHighest: string;
  outlineVariant: string;
}

export type FileIconKey =
  | 'code'
  | 'data_object'
  | 'palette'
  | 'terminal'
  | 'folder'
  | 'deployed_code'
  | 'image'
  | 'album'
  | 'folder_zip'
  | 'description';

export interface FileEntry {
  id: string;
  name: string;
  type: string;
  icon: FileIconKey;
  size: string;
  sizeBytes: number;
  perms: string;
  modified: string;
  modifiedSort: number;
  tag?: 'lua' | 'json';
  isDir?: boolean;
  isArchive?: boolean;
  targetPath?: string;
  preview: string;
  wallpaperId?: WallpaperId;
}

export type VirtualFileSystem = Record<string, FileEntry[]>;

export interface UndoSnapshot {
  vfs: VirtualFileSystem;
  description: string;
}

export interface FileTab {
  id: string;
  path: string;
  label: string;
  icon: 'folder_open' | 'download' | 'home' | 'description' | 'hard_drive' | 'usb' | 'tune';
}

export type ViewMode = 'grid' | 'list';

export type SortField = 'name' | 'size' | 'modified' | 'perms';
export type SortDirection = 'asc' | 'desc';

export interface ContextMenuState {
  x: number;
  y: number;
  file: FileEntry;
}

export interface NewItemModalState {
  open: boolean;
  kind: 'file' | 'folder';
}
