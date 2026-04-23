import Link from 'next/link';
import { ChevronRight, Shield } from 'lucide-react';

interface TopBarProps {
  moduleNumber: number;
  episodeNumber: number;
  episodeTitle: string;
}

export default function TopBar({
  moduleNumber,
  episodeNumber,
  episodeTitle
}: TopBarProps) {
  return (
    <header className="glass-subtle flex items-center justify-between rounded-btn px-5 py-3">
      {/* Breadcrumb */}
      <nav
        aria-label="breadcrumb"
        className="flex min-w-0 items-center gap-2 text-[12.5px] text-text-secondary"
      >
        <Link
          href="/"
          className="font-semibold uppercase tracking-wider2 text-text-muted transition-colors hover:text-white"
        >
          Módulo {moduleNumber}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-text-muted" />
        <span className="truncate font-semibold text-text-primary">
          Ep. {episodeNumber} — {episodeTitle}
        </span>
      </nav>

      {/* Admin */}
      <Link
        href="/admin"
        className="flex items-center gap-2 rounded-btn border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider2 text-text-secondary transition-colors hover:border-velas/50 hover:text-white"
      >
        <Shield className="h-3.5 w-3.5 text-velas-hover" />
        Painel Admin
      </Link>
    </header>
  );
}
