import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <div className="glass w-full max-w-md rounded-card p-10 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border-2 border-state-error text-state-error">
          <span className="text-[26px] font-bold leading-none">!</span>
        </div>
        <h1 className="text-[22px] font-extrabold uppercase tracking-wider2 text-white">
          Conteúdo não encontrado
        </h1>
        <p className="mt-3 text-[14px] leading-relaxed text-text-secondary">
          O módulo ou episódio solicitado não existe ou ainda não foi publicado.
        </p>

        <Link href="/" className="btn-velas mt-8 w-full">
          <ArrowLeft className="h-4 w-4" />
          Ir para o início
        </Link>

        <p className="mt-8 text-[9px] font-bold uppercase tracking-widest2 text-text-footer">
          GV Academy — Grupo Velas
        </p>
      </div>
    </div>
  );
}
