'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Check, ChevronDown, PlayCircle, Hand } from 'lucide-react';
import { clsx } from 'clsx';
import { course, COURSE_META, Module } from '@/lib/course-data';
import { progressId, useProgress } from '@/lib/progress';

interface SidebarProps {
  currentModuleSlug: string;
  currentEpisodeSlug: string;
  userFirstName?: string;
}

const ID = progressId;

export default function Sidebar({
  currentModuleSlug,
  currentEpisodeSlug,
  userFirstName = 'colaborador(a)'
}: SidebarProps) {
  const { completed } = useProgress();
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(course.map((m) => [m.slug, m.slug === currentModuleSlug]))
  );

  const { totalDone, total } = useMemo(() => {
    const total = COURSE_META.totalEpisodes;
    let totalDone = 0;
    course.forEach((m) =>
      m.episodes.forEach((e) => {
        if (completed.has(ID(m.slug, e.slug))) totalDone += 1;
      })
    );
    return { totalDone, total };
  }, [completed]);

  return (
    <aside className="glass flex h-full w-full max-w-[340px] flex-col overflow-hidden rounded-card">
      {/* Cabeçalho — identidade do curso */}
      <div className="border-b border-glass-border px-6 py-6">
        <div className="mb-4 flex items-center gap-3">
          <Image
            src="https://www.grupovelas.com.br/wp-content/uploads/2020/02/logotipo-velas.png"
            alt="Grupo Velas"
            width={110}
            height={28}
            className="drop-shadow-[0_0_10px_rgba(0,86,164,0.4)]"
            unoptimized
          />
          <span className="label-xs rounded-full bg-glass-input px-2 py-1">
            Conteúdo do Claude
          </span>
        </div>
        <h1 className="text-[20px] font-extrabold uppercase tracking-wider2 text-white">
          {COURSE_META.title}
        </h1>
        <p className="mt-1 text-[12px] text-text-muted">
          {COURSE_META.subtitle} · {total} episódios
        </p>
      </div>

      {/* Saudação do colaborador */}
      <div className="border-b border-glass-border px-6 py-5">
        <p className="label-xs mb-2">Identificação do colaborador</p>
        <p className="flex items-center gap-2 text-[14px] font-semibold text-text-primary">
          <Hand className="h-4 w-4 text-velas-hover" /> Olá, {userFirstName}
        </p>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="label-xs">Progresso geral</span>
            <span className="text-[12px] font-bold text-white">
              {totalDone}&nbsp;/&nbsp;{total}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-velas to-velas-hover transition-all duration-500"
              style={{ width: `${(totalDone / total) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Lista de módulos */}
      <nav className="custom-scrollbar flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-2">
          {course.map((mod) => (
            <ModuleItem
              key={mod.slug}
              mod={mod}
              open={!!openModules[mod.slug]}
              onToggle={() =>
                setOpenModules((s) => ({ ...s, [mod.slug]: !s[mod.slug] }))
              }
              currentModuleSlug={currentModuleSlug}
              currentEpisodeSlug={currentEpisodeSlug}
              completed={completed}
            />
          ))}
        </ul>
      </nav>

      {/* Rodapé discreto */}
      <div className="border-t border-glass-border px-6 py-4">
        <p className="text-[9px] font-bold uppercase tracking-widest2 text-text-footer">
          GV Academy — Grupo Velas
        </p>
      </div>
    </aside>
  );
}

// ---------------------------------------------------------------------------

function ModuleItem({
  mod,
  open,
  onToggle,
  currentModuleSlug,
  currentEpisodeSlug,
  completed
}: {
  mod: Module;
  open: boolean;
  onToggle: () => void;
  currentModuleSlug: string;
  currentEpisodeSlug: string;
  completed: Set<string>;
}) {
  const doneInMod = mod.episodes.filter((e) =>
    completed.has(ID(mod.slug, e.slug))
  ).length;
  const isCurrent = mod.slug === currentModuleSlug;

  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        className={clsx(
          'group flex w-full items-center gap-3 rounded-btn px-3 py-3 text-left transition-all duration-200',
          isCurrent
            ? 'bg-info-bg border border-info-border'
            : 'border border-transparent hover:bg-glass-hover'
        )}
      >
        <span
          className={clsx(
            'module-chip',
            !isCurrent && doneInMod === 0 && 'module-chip-muted'
          )}
        >
          {mod.number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold leading-tight text-text-primary">
            {mod.title}
          </span>
          <span className="text-[11px] text-text-muted">
            {doneInMod}/{mod.episodes.length}
          </span>
        </span>
        <ChevronDown
          className={clsx(
            'h-4 w-4 text-text-muted transition-transform duration-200',
            open && 'rotate-180 text-velas-hover'
          )}
        />
      </button>

      {/* Episódios */}
      <div
        className={clsx(
          'grid overflow-hidden transition-all duration-300 ease-out',
          open ? 'mt-1 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <ul className="min-h-0 space-y-1 pl-9 pr-2">
          {mod.episodes.map((ep) => {
            const isActive =
              mod.slug === currentModuleSlug && ep.slug === currentEpisodeSlug;
            const isDone = completed.has(ID(mod.slug, ep.slug));
            return (
              <li key={ep.slug}>
                <Link
                  href={`/modulo/${mod.slug}/${ep.slug}`}
                  className={clsx(
                    'flex items-start gap-2 rounded-sm2 px-2 py-2 text-[12.5px] leading-snug transition-colors',
                    isActive
                      ? 'bg-velas/25 text-white'
                      : 'text-text-secondary hover:bg-glass-hover hover:text-text-primary'
                  )}
                >
                  {isDone ? (
                    <Check className="mt-[2px] h-4 w-4 flex-shrink-0 text-state-success" />
                  ) : isActive ? (
                    <PlayCircle className="mt-[2px] h-4 w-4 flex-shrink-0 text-velas-hover" />
                  ) : (
                    <span className="mt-[5px] h-2 w-2 flex-shrink-0 rounded-full border border-white/25" />
                  )}
                  <span className="min-w-0">
                    <span className="mr-1 font-medium text-text-muted">
                      Ep. {ep.number}
                    </span>
                    <span className="font-medium">{ep.title}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </li>
  );
}
