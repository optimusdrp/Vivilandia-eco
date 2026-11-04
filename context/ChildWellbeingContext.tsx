'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { MotionConfig } from 'motion/react';
import { useVivilandia } from '@/context/vivilandia-context';

export type DailyScreenLimitMinutes = 0 | 15 | 30 | 45;
export type DaylightPhase = 'DAYLIGHT' | 'SUNSET' | 'NIGHT_SLEEP';

interface StoredWellbeingState {
  calmMode: boolean;
  dailyLimitMinutes: DailyScreenLimitMinutes;
  remainingSeconds: number;
  forcedPhase: DaylightPhase | null;
  lastDateKey: string;
}

export interface ChildWellbeingContextType {
  /** Limite diário configurado pelos pais (0 = Sem Limite, 15, 30 ou 45 min) */
  dailyLimitMinutes: DailyScreenLimitMinutes;
  /** Segundos restantes no dia atual */
  remainingSeconds: number;
  /** Fase solar atual da Vivilândia: DAYLIGHT (Dia), SUNSET (Faltam <= 2 min), NIGHT_SLEEP (Noite na Horta) */
  daylightPhase: DaylightPhase;
  /** Modo Sensorial Calmo (TEA / Baixo Estímulo Sensorial) */
  calmMode: boolean;
  /** Altera o limite diário de tempo de tela */
  setDailyLimitMinutes: (minutes: DailyScreenLimitMinutes) => void;
  /** Ativa/desativa o Modo Sensorial Calmo */
  toggleCalmMode: () => void;
  /** Define diretamente o Modo Sensorial Calmo */
  setCalmMode: (enabled: boolean) => void;
  /** Simula imediatamente o aviso de Pôr do Sol (faltando 2 minutos) */
  triggerSunsetPreviewNow: () => void;
  /** Simula imediatamente o estado "Noite na Horta" (tempo esgotado) */
  triggerNightSleepNow: () => void;
  /** Restaura o dia ensolarado / adiciona tempo extra após o Parental Gate */
  unlockNightModeWithParentalGate: (extraMinutes?: number) => void;
  /** Formata os segundos restantes em MM:SS */
  formattedRemainingTime: string;
}

export const WELLBEING_STORAGE_KEY = 'vivilandia_child_wellbeing_v1';

const getTodayKey = () => new Date().toISOString().slice(0, 10);

const ChildWellbeingContext = createContext<ChildWellbeingContextType | undefined>(
  undefined
);

export function ChildWellbeingProvider({ children }: { children: React.ReactNode }) {
  const { activeChild, updateChildSettings } = useVivilandia();

  const [calmMode, setCalmModeState] = useState<boolean>(false);
  const [dailyLimitMinutes, setDailyLimitMinutesState] =
    useState<DailyScreenLimitMinutes>(30);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(30 * 60);
  const [forcedPhase, setForcedPhase] = useState<DaylightPhase | null>(null);
  const [hydrated, setHydrated] = useState<boolean>(false);

  // Carrega estado persistido do LocalStorage
  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const raw = window.localStorage.getItem(WELLBEING_STORAGE_KEY);
      const today = getTodayKey();
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredWellbeingState>;
        const limit: DailyScreenLimitMinutes =
          parsed.dailyLimitMinutes === 0 ||
          parsed.dailyLimitMinutes === 15 ||
          parsed.dailyLimitMinutes === 30 ||
          parsed.dailyLimitMinutes === 45
            ? parsed.dailyLimitMinutes
            : 30;

        setCalmModeState(Boolean(parsed.calmMode));
        setDailyLimitMinutesState(limit);

        if (parsed.lastDateKey === today && typeof parsed.remainingSeconds === 'number') {
          setRemainingSeconds(parsed.remainingSeconds);
          setForcedPhase(parsed.forcedPhase ?? null);
        } else {
          setRemainingSeconds(limit === 0 ? 0 : limit * 60);
          setForcedPhase(null);
        }
      } else if (activeChild?.dailyLimitMinutes !== undefined) {
        const childLimit = activeChild.dailyLimitMinutes;
        const normalized: DailyScreenLimitMinutes =
          childLimit === 0 || childLimit === 15 || childLimit === 30 || childLimit === 45
            ? childLimit
            : 30;
        setDailyLimitMinutesState(normalized);
        setRemainingSeconds(normalized === 0 ? 0 : normalized * 60);
      }
    } catch {
      // Fallback seguro
    }
    setHydrated(true);
  }, [activeChild?.id, activeChild?.dailyLimitMinutes]);

  // Persiste mudanças no LocalStorage e dispara evento customizado para o hook de áudio
  useEffect(() => {
    if (!hydrated || typeof window === 'undefined') return;
    try {
      const payload: StoredWellbeingState = {
        calmMode,
        dailyLimitMinutes,
        remainingSeconds,
        forcedPhase,
        lastDateKey: getTodayKey(),
      };
      window.localStorage.setItem(WELLBEING_STORAGE_KEY, JSON.stringify(payload));
      window.dispatchEvent(
        new CustomEvent('vivilandia-wellbeing-change', { detail: payload })
      );
    } catch {
      // Ignora erro de quota
    }
  }, [calmMode, dailyLimitMinutes, remainingSeconds, forcedPhase, hydrated]);

  // Cronômetro suave de contagem regressiva (1 segundo)
  useEffect(() => {
    if (!hydrated) return;
    if (forcedPhase === 'NIGHT_SLEEP') return;
    if (dailyLimitMinutes === 0 && forcedPhase !== 'SUNSET') return;

    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setForcedPhase('NIGHT_SLEEP');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [hydrated, dailyLimitMinutes, forcedPhase]);

  const setDailyLimitMinutes = useCallback(
    (minutes: DailyScreenLimitMinutes) => {
      setDailyLimitMinutesState(minutes);
      setForcedPhase(null);
      setRemainingSeconds(minutes === 0 ? 0 : minutes * 60);
      if (activeChild) {
        updateChildSettings(activeChild.id, { dailyLimitMinutes: minutes });
      }
    },
    [activeChild, updateChildSettings]
  );

  const setCalmMode = useCallback((enabled: boolean) => {
    setCalmModeState(enabled);
  }, []);

  const toggleCalmMode = useCallback(() => {
    setCalmModeState((prev) => !prev);
  }, []);

  const triggerSunsetPreviewNow = useCallback(() => {
    setForcedPhase('SUNSET');
    setRemainingSeconds(118); // 1 min e 58 seg restantes (dentro da janela de 2 min do pôr do sol)
  }, []);

  const triggerNightSleepNow = useCallback(() => {
    setForcedPhase('NIGHT_SLEEP');
    setRemainingSeconds(0);
  }, []);

  const unlockNightModeWithParentalGate = useCallback(
    (extraMinutes: number = 15) => {
      setForcedPhase(null);
      const targetSeconds =
        dailyLimitMinutes === 0 ? extraMinutes * 60 : Math.max(extraMinutes * 60, 15 * 60);
      setRemainingSeconds(targetSeconds);
    },
    [dailyLimitMinutes]
  );

  const daylightPhase: DaylightPhase = useMemo(() => {
    if (forcedPhase === 'NIGHT_SLEEP') return 'NIGHT_SLEEP';
    if (forcedPhase === 'SUNSET') {
      return remainingSeconds <= 0 ? 'NIGHT_SLEEP' : 'SUNSET';
    }
    if (dailyLimitMinutes === 0) return 'DAYLIGHT';
    if (remainingSeconds <= 0) return 'NIGHT_SLEEP';
    if (remainingSeconds <= 120) return 'SUNSET';
    return 'DAYLIGHT';
  }, [forcedPhase, dailyLimitMinutes, remainingSeconds]);

  const formattedRemainingTime = useMemo(() => {
    if (dailyLimitMinutes === 0 && forcedPhase === null) {
      return 'Livre';
    }
    const mins = Math.floor(remainingSeconds / 60);
    const secs = remainingSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [dailyLimitMinutes, remainingSeconds, forcedPhase]);

  const value = useMemo<ChildWellbeingContextType>(
    () => ({
      dailyLimitMinutes,
      remainingSeconds,
      daylightPhase,
      calmMode,
      setDailyLimitMinutes,
      toggleCalmMode,
      setCalmMode,
      triggerSunsetPreviewNow,
      triggerNightSleepNow,
      unlockNightModeWithParentalGate,
      formattedRemainingTime,
    }),
    [
      dailyLimitMinutes,
      remainingSeconds,
      daylightPhase,
      calmMode,
      setDailyLimitMinutes,
      toggleCalmMode,
      setCalmMode,
      triggerSunsetPreviewNow,
      triggerNightSleepNow,
      unlockNightModeWithParentalGate,
      formattedRemainingTime,
    ]
  );

  return (
    <ChildWellbeingContext.Provider value={value}>
      <MotionConfig reducedMotion={calmMode ? 'always' : 'never'}>
        <div
          data-calm-mode={calmMode ? 'true' : 'false'}
          data-daylight-phase={daylightPhase}
          className={calmMode ? 'transition-colors duration-700' : undefined}
        >
          {children}
        </div>
      </MotionConfig>
    </ChildWellbeingContext.Provider>
  );
}

export function useChildWellbeing() {
  const context = useContext(ChildWellbeingContext);
  if (!context) {
    throw new Error(
      'useChildWellbeing deve ser usado dentro de um ChildWellbeingProvider'
    );
  }
  return context;
}
