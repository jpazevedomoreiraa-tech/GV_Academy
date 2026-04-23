'use client';

import type { ReactNode } from 'react';
import { ProgressProvider } from '@/lib/progress';

/**
 * Wrapper client-side para todos os provedores globais da aplicação.
 * Mantenha este arquivo enxuto — ele é carregado em TODAS as páginas.
 */
export default function Providers({ children }: { children: ReactNode }) {
  return <ProgressProvider>{children}</ProgressProvider>;
}
