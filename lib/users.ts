import { flatEpisodes } from './course-data';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface CourseUser {
  id: string;
  name: string;
  email: string;
  dept: string;
  /** ISO date string of last activity, e.g. "2026-04-22" */
  lastSeen: string;
  /**
   * Global episode numbers already completed by this user (1-based).
   * The admin page assumes sequential progress: highest number = last done.
   */
  completedEpisodes: number[];
}

export interface UserProgress {
  done: number;
  total: number;
  pct: number;
  currentModule: { number: number; title: string; slug: string } | null;
  nextEpisode: {
    number: number;
    title: string;
    moduleSlug: string;
    slug: string;
  } | null;
}

// ---------------------------------------------------------------------------
// Progress helper — pure, no I/O
// ---------------------------------------------------------------------------

export function computeUserProgress(completedEpisodes: number[]): UserProgress {
  const allEps = flatEpisodes();
  const total = allEps.length;
  const done = completedEpisodes.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  const lastCompleted = completedEpisodes.length > 0
    ? Math.max(...completedEpisodes)
    : 0;

  const currentRef = lastCompleted > 0 ? allEps[lastCompleted - 1] : null;
  const currentModule = currentRef
    ? { number: currentRef.module.number, title: currentRef.module.title, slug: currentRef.module.slug }
    : null;

  // Next episode = first episode not in completedEpisodes, in order
  const completedSet = new Set(completedEpisodes);
  const nextRef = allEps.find((_, i) => !completedSet.has(i + 1)) ?? null;
  const nextEpisode = nextRef
    ? {
        number: nextRef.episode.number,
        title: nextRef.episode.title,
        moduleSlug: nextRef.module.slug,
        slug: nextRef.episode.slug
      }
    : null;

  return { done, total, pct, currentModule, nextEpisode };
}

// ---------------------------------------------------------------------------
// Data fetching stub — replace with your DB/API call
// ---------------------------------------------------------------------------

/**
 * TODO: replace this stub with a real data source.
 *
 * Examples:
 *   - Supabase:  const { data } = await supabase.from('users').select('...')
 *   - Prisma:    const users = await prisma.user.findMany({ include: { progress: true } })
 *   - REST API:  const users = await fetch('/api/users').then(r => r.json())
 *
 * The returned array must conform to `CourseUser[]`.
 */
export async function fetchUsers(): Promise<CourseUser[]> {
  return [];
}
