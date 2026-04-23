import { notFound } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import TopBar from '@/components/TopBar';
import LessonHeader from '@/components/LessonHeader';
import TopicsCard from '@/components/TopicsCard';
import ResourceCard from '@/components/ResourceCard';
import LessonFooter from '@/components/LessonFooter';
import { course, findEpisode, neighbors } from '@/lib/course-data';

interface PageProps {
  params: { moduloSlug: string; epSlug: string };
}

export function generateStaticParams() {
  return course.flatMap((m) =>
    m.episodes.map((e) => ({ moduloSlug: m.slug, epSlug: e.slug }))
  );
}

export function generateMetadata({ params }: PageProps) {
  const ref = findEpisode(params.moduloSlug, params.epSlug);
  if (!ref) return { title: 'GV Academy' };
  return {
    title: `Ep. ${ref.episode.number} — ${ref.episode.title} | GV Academy`,
    description: ref.module.subtitle
  };
}

export default function EpisodePage({ params }: PageProps) {
  const ref = findEpisode(params.moduloSlug, params.epSlug);
  if (!ref) notFound();

  const { module: mod, episode: ep } = ref;
  const { prev, next } = neighbors(mod.slug, ep.slug);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1440px] gap-5 p-5 lg:p-6">
      {/* Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          currentModuleSlug={mod.slug}
          currentEpisodeSlug={ep.slug}
          userFirstName="João Paulo Azevedo"
        />
      </div>

      {/* Conteúdo */}
      <main className="flex w-full min-w-0 flex-col gap-5">
        <TopBar
          moduleNumber={mod.number}
          episodeNumber={ep.number}
          episodeTitle={ep.title}
        />

        <div className="flex flex-col gap-6 p-1 md:p-4">
          <LessonHeader
            moduleNumber={mod.number}
            episodeNumber={ep.number}
            title={ep.title}
            subtitle={mod.subtitle}
          />

          <TopicsCard topics={ep.topics} />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <ResourceCard
              kind="audio"
              label={`Podcast — Episódio ${ep.number}`}
              description="Ouça este conteúdo em formato de áudio, ideal para deslocamentos."
              url={ep.podcastUrl}
              cta="Ouvir podcast"
            />
            <ResourceCard
              kind="pdf"
              label={`PDF — Episódio ${ep.number}`}
              description="Material de apoio em PDF para consulta e aprofundamento."
              url={ep.pdfUrl}
              cta="Abrir PDF"
            />
          </div>

          <LessonFooter
            currentModuleSlug={mod.slug}
            currentEpisodeSlug={ep.slug}
            prev={prev}
            next={next}
          />
        </div>
      </main>
    </div>
  );
}
