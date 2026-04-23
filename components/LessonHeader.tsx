interface LessonHeaderProps {
  moduleNumber: number;
  episodeNumber: number;
  title: string;
  subtitle: string;
}

export default function LessonHeader({
  moduleNumber,
  episodeNumber,
  title,
  subtitle
}: LessonHeaderProps) {
  return (
    <section className="animate-fadeUp">
      <p className="label-xs mb-3">
        Módulo&nbsp;{moduleNumber}&nbsp;·&nbsp;Episódio&nbsp;{episodeNumber}
      </p>
      <h1 className="text-[34px] font-extrabold leading-[1.1] tracking-tight text-white md:text-[40px]">
        {title}
      </h1>
      <p className="mt-3 text-[15px] text-text-secondary">{subtitle}</p>
      <div className="mt-6 h-px w-20 bg-gradient-to-r from-velas to-transparent" />
    </section>
  );
}
