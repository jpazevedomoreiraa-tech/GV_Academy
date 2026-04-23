import { Headphones, FileText, ExternalLink } from 'lucide-react';
import { clsx } from 'clsx';

type ResourceKind = 'audio' | 'pdf';

interface ResourceCardProps {
  kind: ResourceKind;
  label: string;
  description: string;
  url?: string;
  /** Texto do CTA quando há link */
  cta?: string;
}

export default function ResourceCard({
  kind,
  label,
  description,
  url,
  cta
}: ResourceCardProps) {
  const Icon = kind === 'audio' ? Headphones : FileText;
  const defaultCta = kind === 'audio' ? 'Ouvir podcast' : 'Abrir PDF';

  return (
    <article className="glass flex animate-fadeUp flex-col rounded-card p-6 md:p-7">
      <div className="flex items-start justify-between">
        <span
          className={clsx(
            'flex h-11 w-11 items-center justify-center rounded-btn',
            'bg-velas/15 text-velas-hover'
          )}
        >
          <Icon className="h-5 w-5" />
        </span>
        <span className="label-xs">{kind === 'audio' ? 'Áudio' : 'Material de apoio'}</span>
      </div>

      <h3 className="mt-5 text-[16px] font-bold text-white">{label}</h3>
      <p className="mt-1 text-[13px] text-text-secondary">{description}</p>

      <div className="mt-5">
        {url ? (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-velas w-full"
          >
            {cta ?? defaultCta}
            <ExternalLink className="h-3.5 w-3.5 opacity-80" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            className="w-full cursor-not-allowed rounded-btn border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-[12px] font-bold uppercase tracking-wider2 text-text-muted"
          >
            {kind === 'audio' ? 'Áudio em breve' : 'PDF em breve'}
          </button>
        )}
      </div>
    </article>
  );
}
