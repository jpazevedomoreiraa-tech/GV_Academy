'use client';

// ============================================================================
//  GV Academy — Controle de progresso do aluno
//  Contexto React com persistência em localStorage.
//  Sincroniza automaticamente entre abas via evento "storage".
// ============================================================================

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from 'react';

const STORAGE_KEY = 'gv-academy.progress.v1';

/** ID composto "moduloSlug/episodioSlug" */
export const progressId = (moduleSlug: string, episodeSlug: string) =>
  `${moduleSlug}/${episodeSlug}`;

interface ProgressContextValue {
  /** Conjunto de IDs concluídos — sempre um Set novo a cada update (para disparar re-render). */
  completed: Set<string>;
  /** Marca/desmarca um episódio como concluído. */
  toggle: (id: string, force?: boolean) => void;
  /** Helper reativo. */
  isDone: (id: string) => boolean;
  /** Reseta todo o progresso (útil para o admin). */
  reset: () => void;
  /** True após hidratação (evita flicker SSR x client). */
  ready: boolean;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function loadFromStorage(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return new Set(parsed.filter((x) => typeof x === 'string'));
    return new Set();
  } catch {
    return new Set();
  }
}

function saveToStorage(set: Set<string>) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch {
    /* quota cheia ou modo privado — ignora */
  }
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [completed, setCompleted] = useState<Set<string>>(() => new Set());
  const [ready, setReady] = useState(false);

  // Hidrata do localStorage depois da primeira render (evita mismatch SSR).
  useEffect(() => {
    setCompleted(loadFromStorage());
    setReady(true);
  }, []);

  // Sincroniza entre abas: se outra aba marcar/desmarcar, refletimos aqui.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key !== STORAGE_KEY) return;
      setCompleted(loadFromStorage());
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback((id: string, force?: boolean) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      const shouldBeDone = typeof force === 'boolean' ? force : !next.has(id);
      if (shouldBeDone) next.add(id);
      else next.delete(id);
      saveToStorage(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setCompleted(() => {
      const empty = new Set<string>();
      saveToStorage(empty);
      return empty;
    });
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      completed,
      toggle,
      isDone: (id: string) => completed.has(id),
      reset,
      ready
    }),
    [completed, toggle, reset, ready]
  );

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress precisa estar dentro de <ProgressProvider>.');
  }
  return ctx;
}
