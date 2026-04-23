'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { clsx } from 'clsx';
import type { EpisodeRef } from '@/lib/course-data';
import { progressId, useProgress } from '@/lib/progress';

interface LessonFooterProps {
  /** Módulo e episódio atuais — necessários para identificar o progresso. */
  currentModuleSlug: string;
  currentEpisodeSlug: string;
  prev: EpisodeRef | null;
  next: EpisodeRef | null;
}

export default function LessonFooter({
  currentModuleSlug,
  currentEpisodeSlug,
  prev,
  next
}: LessonFooterProps) {
  const { isDone, toggle } = useProgress();
  const id = progressId(currentModuleSlug, currentEpisodeSlug);
  const done = isDone(id);

  return (
    <footer className="flex flex-wrap items-center justify-between gap-3 pt-2">
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => toggle(id)}
          aria-pressed={done}
          className={clsx(
            'group',
            done ? 'btn-ghost border-state-success/40 text-state-success' : 'btn-success'
          )}
        >
          <Check className="h-4 w-4" />
          {done ? 'Concluído' : 'Marcar como concluído'}
        </button>

        {prev && (
          <Link
            href={`/modulo/${prev.module.slug}/${prev.episode.slug}`}
            className="btn-ghost"
          >
            <ArrowLeft className="h-4 w-4" />
            Anterior
          </Link>
        )}
      </div>

      {next ? (
        <Link
          href={`/modulo/${next.module.slug}/${next.episode.slug}`}
          className="btn-velas"
          /** Marca automaticamente como concluído ao avançar para o próximo episódio. */
          onClick={() => toggle(id, true)}
        >
          Próximo
          <ArrowRight className="h-4 w-4" />
        </Link>
      ) : (
        <button
          type="button"
          className="btn-success"
          onClick={() => toggle(id, true)}
        >
          <Check className="h-4 w-4" />
          {done ? 'Curso concluído 🎉' : 'Finalizar curso'}
        </button>
      )}
    </footer>
  );
}
