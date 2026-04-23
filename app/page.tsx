import { redirect } from 'next/navigation';
import { firstEpisode } from '@/lib/course-data';

export default function Home() {
  const first = firstEpisode();
  redirect(`/modulo/${first.module.slug}/${first.episode.slug}`);
}
