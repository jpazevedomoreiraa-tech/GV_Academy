import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  Shield,
  Users,
  TrendingUp,
  Trophy,
  BookOpen,
  ChevronRight,
  Clock,
  DatabaseZap
} from 'lucide-react';
import { COURSE_META } from '@/lib/course-data';
import { fetchUsers, computeUserProgress, type CourseUser, type UserProgress } from '@/lib/users';

// ---------------------------------------------------------------------------
// Page (Server Component)
// ---------------------------------------------------------------------------

export default async function AdminPage() {
  const users = await fetchUsers();

  const usersWithProgress = users.map((u) => ({
    ...u,
    progress: computeUserProgress(u.completedEpisodes)
  }));

  const avgPct =
    usersWithProgress.length > 0
      ? Math.round(
          usersWithProgress.reduce((acc, u) => acc + u.progress.pct, 0) /
            usersWithProgress.length
        )
      : 0;

  const completedCount = usersWithProgress.filter((u) => u.progress.pct === 100).length;

  const sorted = [...usersWithProgress].sort((a, b) => b.progress.pct - a.progress.pct);

  return (
    <div className="mx-auto min-h-screen max-w-[1200px] px-5 py-6 lg:px-8 lg:py-8">
      {/* ------------------------------------------------------------------ */}
      {/* Header                                                              */}
      {/* ------------------------------------------------------------------ */}
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <Image
            src="https://www.grupovelas.com.br/wp-content/uploads/2020/02/logotipo-velas.png"
            alt="Grupo Velas"
            width={100}
            height={26}
            className="drop-shadow-[0_0_10px_rgba(0,86,164,0.4)]"
            unoptimized
          />
          <div className="h-6 w-px bg-white/10" />
          <div>
            <p className="label-xs mb-0.5">Área restrita</p>
            <h1 className="flex items-center gap-2 text-[18px] font-extrabold uppercase tracking-wider2 text-white">
              <Shield className="h-4 w-4 text-velas-hover" />
              Painel Admin
            </h1>
          </div>
        </div>
        <Link href="/" className="btn-ghost self-start sm:self-auto">
          <ArrowLeft className="h-4 w-4" />
          Voltar ao curso
        </Link>
      </header>

      {/* ------------------------------------------------------------------ */}
      {/* Stats                                                               */}
      {/* ------------------------------------------------------------------ */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={Users} label="Colaboradores" value={users.length} />
        <StatCard icon={TrendingUp} label="Progresso médio" value={`${avgPct}%`} highlight />
        <StatCard icon={Trophy} label="Concluíram" value={completedCount} />
        <StatCard icon={BookOpen} label="Total de episódios" value={COURSE_META.totalEpisodes} />
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* User list                                                           */}
      {/* ------------------------------------------------------------------ */}
      <section>
        <p className="label-xs mb-4">Colaboradores em formação</p>

        {sorted.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-3">
            {sorted.map((u) => (
              <UserRow key={u.id} user={u} progress={u.progress} />
            ))}
          </div>
        )}
      </section>

      <footer className="mt-12 pb-6 text-center">
        <p className="text-[9px] font-bold uppercase tracking-widest2 text-text-footer">
          GV Academy — Grupo Velas
        </p>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Stat card
// ---------------------------------------------------------------------------

function StatCard({
  icon: Icon,
  label,
  value,
  highlight = false
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  highlight?: boolean;
}) {
  return (
    <div className="glass rounded-card p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="label-xs">{label}</span>
        <span
          className={
            highlight
              ? 'flex h-8 w-8 items-center justify-center rounded-btn bg-velas/20 text-velas-hover'
              : 'flex h-8 w-8 items-center justify-center rounded-btn bg-white/[0.05] text-text-secondary'
          }
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p
        className={
          highlight
            ? 'text-[28px] font-extrabold text-velas-hover'
            : 'text-[28px] font-extrabold text-white'
        }
      >
        {value}
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// User row
// ---------------------------------------------------------------------------

function UserRow({ user, progress }: { user: CourseUser; progress: UserProgress }) {
  const initials = user.name
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const date = new Date(user.lastSeen + 'T00:00:00').toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short'
  });

  const isComplete = progress.pct === 100;

  return (
    <article className="glass rounded-card p-5 transition-colors hover:border-white/[0.12]">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">

        {/* Avatar + name */}
        <div className="flex min-w-0 items-center gap-3 lg:w-[240px] lg:flex-shrink-0">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-velas to-velas-hover text-[13px] font-extrabold text-white shadow-velas">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-text-primary">{user.name}</p>
            <p className="truncate text-[11px] text-text-muted">{user.dept}</p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="lg:flex-1">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[11px] text-text-secondary">
              {progress.done}&nbsp;/&nbsp;{progress.total} episódios
            </span>
            <span className="text-[13px] font-extrabold text-white">{progress.pct}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className={
                isComplete
                  ? 'h-full rounded-full bg-gradient-to-r from-state-success to-emerald-400 transition-all duration-500'
                  : 'h-full rounded-full bg-gradient-to-r from-velas to-velas-hover transition-all duration-500'
              }
              style={{ width: `${progress.pct}%` }}
            />
          </div>
        </div>

        {/* Current module + next lesson */}
        <div className="flex flex-col gap-1.5 lg:w-[340px] lg:flex-shrink-0">
          {progress.currentModule ? (
            <div className="flex items-center gap-2">
              <span className="module-chip text-[10px]">{progress.currentModule.number}</span>
              <span className="truncate text-[12px] text-text-secondary">
                {progress.currentModule.title}
              </span>
            </div>
          ) : (
            <span className="text-[12px] text-text-muted">Ainda não iniciou</span>
          )}

          {isComplete ? (
            <span className="flex items-center gap-1.5 text-[11px] font-semibold text-state-success">
              <Trophy className="h-3 w-3 flex-shrink-0" />
              Curso concluído
            </span>
          ) : progress.nextEpisode ? (
            <Link
              href={`/modulo/${progress.nextEpisode.moduleSlug}/${progress.nextEpisode.slug}`}
              className="flex items-center gap-1 truncate text-[11px] text-velas-hover transition-opacity hover:opacity-80"
            >
              <ChevronRight className="h-3 w-3 flex-shrink-0" />
              Próxima: Ep.&nbsp;{progress.nextEpisode.number}&nbsp;—&nbsp;{progress.nextEpisode.title}
            </Link>
          ) : null}
        </div>

        {/* Last seen */}
        <div className="flex items-center gap-1.5 text-[11px] text-text-muted lg:w-[72px] lg:flex-shrink-0 lg:justify-end">
          <Clock className="h-3 w-3 flex-shrink-0" />
          {date}
        </div>

      </div>
    </article>
  );
}

// ---------------------------------------------------------------------------
// Empty state
// ---------------------------------------------------------------------------

function EmptyState() {
  return (
    <div className="glass flex flex-col items-center justify-center rounded-card px-8 py-16 text-center">
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-velas/30 bg-velas/10">
        <DatabaseZap className="h-6 w-6 text-velas-hover" />
      </span>
      <h2 className="text-[16px] font-bold text-white">Nenhum dado disponível</h2>
      <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-text-secondary">
        Conecte uma fonte de dados em{' '}
        <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[12px] text-velas-hover">
          lib/users.ts
        </code>{' '}
        implementando a função{' '}
        <code className="rounded bg-white/[0.06] px-1 py-0.5 font-mono text-[12px] text-velas-hover">
          fetchUsers()
        </code>
        .
      </p>
    </div>
  );
}
