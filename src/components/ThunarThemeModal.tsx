import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, Terminal, X } from 'lucide-react';
import {
  buildHyprlandSnippet,
  buildLinuxInstallScript,
  buildMatugenTemplateCss,
  buildRustyFilesMatugenTemplate,
  buildRustyFilesThemeToml,
  buildThunarGtkCss,
} from '../utils/thunarTheme';
import type { WallpaperTheme } from '../types/files';

type ExportTab = 'rustyfiles' | 'install' | 'rusty-matugen' | 'gtk' | 'matugen' | 'hyprland';

interface ThunarThemeModalProps {
  open: boolean;
  activeTheme: WallpaperTheme;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

const TABS: { id: ExportTab; label: string; filename: string; desc: string }[] = [
  {
    id: 'rustyfiles',
    label: 'RustyFiles theme.toml',
    filename: 'theme.toml',
    desc: 'Tema Caelestia Files untuk RustyFiles (Rust + GPUI) di ~/.config/rustyfiles/themes/caelestia-files/theme.toml.',
  },
  {
    id: 'install',
    label: 'install.sh (Linux/Arch)',
    filename: 'install.sh',
    desc: 'Pengganti Linux/Arch untuk .\\scripts\\install.ps1 — pasang tema RustyFiles, Thunar, Matugen, dan opsi build Rust dari source.',
  },
  {
    id: 'rusty-matugen',
    label: 'Matugen RustyFiles',
    filename: 'rustyfiles-theme.toml',
    desc: 'Template dinamis Matugen/Caelestia Shell agar theme.toml RustyFiles ikut berganti otomatis saat wallpaper berubah.',
  },
  {
    id: 'gtk',
    label: 'Thunar gtk.css',
    filename: 'gtk.css',
    desc: 'Tema GTK 3 siap pasang ke ~/.config/gtk-3.0/gtk.css (alternatif native stabil di Arch Linux).',
  },
  {
    id: 'matugen',
    label: 'Matugen Thunar',
    filename: 'thunar-caelestia.css',
    desc: 'Template dinamis Matugen/Caelestia Shell untuk sinkronisasi warna otomatis Thunar (GTK 3).',
  },
  {
    id: 'hyprland',
    label: 'Hyprland',
    filename: 'hyprland-files.conf',
    desc: 'Aturan blur, opacity kaca halus, keybind SUPER+E, dan hook matugen untuk Hyprland.',
  },
];

function triggerDownload(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ThunarThemeModal({
  open,
  activeTheme,
  onClose,
  onNotify,
}: ThunarThemeModalProps) {
  const [activeTab, setActiveTab] = useState<ExportTab>('rustyfiles');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    setCopied(false);
  }, [activeTab, open]);

  const files = useMemo(
    () => ({
      rustyfiles: buildRustyFilesThemeToml(activeTheme),
      install: buildLinuxInstallScript(activeTheme),
      'rusty-matugen': buildRustyFilesMatugenTemplate(),
      gtk: buildThunarGtkCss(activeTheme),
      matugen: buildMatugenTemplateCss(),
      hyprland: buildHyprlandSnippet(),
    }),
    [activeTheme]
  );

  if (!open) return null;

  const currentTab = TABS.find((t) => t.id === activeTab) ?? TABS[0];
  const currentCode = files[activeTab];

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(currentCode).catch(() => {
        // ignore clipboard failure
      });
    }
    setCopied(true);
    onNotify(`Disalin ke clipboard: ${currentTab.filename}`);
    setTimeout(() => setCopied(false), 1600);
  };

  const handleDownload = () => {
    triggerDownload(currentTab.filename, currentCode);
    onNotify(`Mengunduh ${currentTab.filename} (${activeTheme.name})`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Ekspor Tema RustyFiles & Thunar (Linux / Arch)"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] flex flex-col rounded-[12px] dyn-surface-mid-solid border dyn-outline-border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 py-3 border-b dyn-outline-border dyn-surface-low-solid flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-[6px] dyn-container flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4 dyn-primary-text" />
            </div>
            <div className="min-w-0">
              <h3 className="font-[Space_Grotesk] text-[15px] font-semibold text-[#DEE3E8] truncate">
                Ekspor Tema Linux — RustyFiles &amp; Thunar (Arch / Caelestia)
              </h3>
              <p className="font-mono text-[11px] text-[#BDC8D1] truncate">
                Skema aktif: {activeTheme.name} ({activeTheme.hex}) · {activeTheme.variant}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog ekspor"
            className="inline-flex items-center justify-center w-8 h-8 rounded-[6px] dyn-surface-high text-[#DEE3E8] hover:brightness-115 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-3 pb-2 border-b dyn-outline-border dyn-surface-low flex flex-wrap items-center gap-1.5">
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-2.5 py-1.5 rounded-[6px] font-mono text-[11.5px] transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'dyn-container font-medium border dyn-primary-border'
                    : 'dyn-surface-high text-[#BDC8D1] border dyn-outline-border hover:text-[#DEE3E8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Code Preview */}
        <div className="p-4 flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
          <p className="text-[12px] text-[#BDC8D1]">{currentTab.desc}</p>
          <pre className="flex-1 min-h-[240px] max-h-[46vh] overflow-auto p-3.5 rounded-[8px] dyn-surface-lowest border dyn-outline-border font-mono text-[11.5px] leading-relaxed text-[#DEE3E8] select-all">
            {currentCode}
          </pre>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t dyn-outline-border dyn-surface-low-solid flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-[#BDC8D1] truncate">
            Arch Linux: chmod +x scripts/install.sh &amp;&amp; ./scripts/install.sh
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[6px] dyn-surface-high border dyn-outline-border text-[12px] text-[#DEE3E8] hover:brightness-115 cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-[#34D399]" />
              ) : (
                <Copy className="w-3.5 h-3.5 dyn-primary-text" />
              )}
              <span>{copied ? 'Disalin' : 'Salin Kode'}</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[6px] dyn-primary-solid text-[12px] font-medium hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh {currentTab.filename}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
