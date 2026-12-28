import {
  Braces,
  Code2,
  Disc,
  FileArchive,
  FileText,
  Folder,
  Image as ImageIcon,
  Layers,
  Palette,
  Terminal,
} from 'lucide-react';
import type { FileIconKey } from '../types/files';

interface FileIconProps {
  name: FileIconKey;
  className?: string;
}

export function FileIcon({ name, className = 'w-5 h-5' }: FileIconProps) {
  switch (name) {
    case 'code':
      return <Code2 className={className} />;
    case 'data_object':
      return <Braces className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'terminal':
      return <Terminal className={className} />;
    case 'folder':
      return <Folder className={className} />;
    case 'deployed_code':
      return <Layers className={className} />;
    case 'image':
      return <ImageIcon className={className} />;
    case 'album':
      return <Disc className={className} />;
    case 'folder_zip':
      return <FileArchive className={className} />;
    case 'description':
    default:
      return <FileText className={className} />;
  }
}
