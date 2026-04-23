import { Sparkles } from 'lucide-react';

interface TopicsCardProps {
  topics: string[];
}

export default function TopicsCard({ topics }: TopicsCardProps) {
  return (
    <section className="glass animate-fadeUp rounded-card p-6 md:p-8">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-btn bg-velas/15 text-velas-hover">
          <Sparkles className="h-4 w-4" />
        </span>
        <h2 className="label-xs !tracking-widest2">Tópicos abordados</h2>
      </div>

      <ul className="space-y-3">
        {topics.map((t, i) => (
          <li
            key={i}
            className="flex items-start gap-3 text-[14.5px] leading-relaxed text-text-primary"
          >
            <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-velas-hover shadow-[0_0_10px_rgba(0,114,214,0.7)]" />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
