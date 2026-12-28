interface StatusFooterProps {
  message: string;
}

export function StatusFooter({ message }: StatusFooterProps) {
  return (
    <footer className="border-t dyn-outline-border dyn-surface-low px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 theme-morph">
      <span className="font-mono text-[11px] text-[#BDC8D1] truncate">
        {message}
      </span>
      <span className="font-mono text-[11px] dyn-primary-text tabular-nums whitespace-nowrap">
        BTRFS · ZSTD · RW
      </span>
    </footer>
  );
}
