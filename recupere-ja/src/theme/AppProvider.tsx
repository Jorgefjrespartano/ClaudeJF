/**
 * Estado global do app:
 *  - preferências de acessibilidade (tema, tamanho da fonte, alto contraste);
 *  - progresso dos roteiros (passos marcados como concluídos).
 * Tudo persistido localmente (ver lib/storage.ts).
 */
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import { getPalette, Palette } from './colors';
import { KEYS, loadJSON, saveJSON } from '../lib/storage';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface Settings {
  themeMode: ThemeMode;
  /** Multiplicador aplicado a todos os tamanhos de texto. */
  fontScale: number;
  highContrast: boolean;
}

export const FONT_SCALES = [
  { value: 1, label: 'Normal' },
  { value: 1.15, label: 'Grande' },
  { value: 1.3, label: 'Maior' },
  { value: 1.5, label: 'Máximo' },
];

const DEFAULT_SETTINGS: Settings = { themeMode: 'system', fontScale: 1, highContrast: false };

/** routeKey → ids dos passos concluídos. */
type ProgressMap = Record<string, string[]>;

interface AppContextValue {
  ready: boolean;
  colors: Palette;
  scheme: 'light' | 'dark';
  settings: Settings;
  updateSettings: (patch: Partial<Settings>) => void;
  /** Escala um tamanho de fonte base conforme a preferência do usuário. */
  fs: (size: number) => number;
  progress: ProgressMap;
  isDone: (routeKey: string, stepId: string) => boolean;
  toggleStep: (routeKey: string, stepId: string) => void;
  resetRoute: (routeKey: string) => void;
  resetAll: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [ready, setReady] = useState(false);
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [progress, setProgress] = useState<ProgressMap>({});

  // Carrega preferências e progresso salvos.
  useEffect(() => {
    let alive = true;
    Promise.all([
      loadJSON<Settings>(KEYS.settings, DEFAULT_SETTINGS),
      loadJSON<ProgressMap>(KEYS.progress, {}),
    ]).then(([s, p]) => {
      if (!alive) return;
      setSettings(s);
      setProgress(p);
      setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      saveJSON(KEYS.settings, next);
      return next;
    });
  }, []);

  const writeProgress = useCallback((updater: (prev: ProgressMap) => ProgressMap) => {
    setProgress((prev) => {
      const next = updater(prev);
      saveJSON(KEYS.progress, next);
      return next;
    });
  }, []);

  const toggleStep = useCallback(
    (routeKey: string, stepId: string) =>
      writeProgress((prev) => {
        const done = new Set(prev[routeKey] ?? []);
        if (done.has(stepId)) done.delete(stepId);
        else done.add(stepId);
        return { ...prev, [routeKey]: [...done] };
      }),
    [writeProgress],
  );

  const resetRoute = useCallback(
    (routeKey: string) =>
      writeProgress((prev) => {
        const { [routeKey]: _removed, ...rest } = prev;
        return rest;
      }),
    [writeProgress],
  );

  const resetAll = useCallback(() => writeProgress(() => ({})), [writeProgress]);

  const value = useMemo<AppContextValue>(() => {
    const scheme: 'light' | 'dark' =
      settings.themeMode === 'system' ? (system === 'dark' ? 'dark' : 'light') : settings.themeMode;
    return {
      ready,
      scheme,
      colors: getPalette(scheme, settings.highContrast),
      settings,
      updateSettings,
      fs: (size: number) => Math.round(size * settings.fontScale),
      progress,
      isDone: (k, id) => (progress[k] ?? []).includes(id),
      toggleStep,
      resetRoute,
      resetAll,
    };
  }, [ready, settings, system, progress, updateSettings, toggleStep, resetRoute, resetAll]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp deve ser usado dentro de <AppProvider>');
  return ctx;
}
