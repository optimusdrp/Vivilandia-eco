'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  AlbumStickerDefinition,
  BookReadingProgress,
  ChildLocalPersistenceState,
} from '@/types/interactive-engine';
import {
  VIVILANDIA_STICKER_ALBUM_CATALOG,
  clearChildPersistenceDual,
  createDefaultChildPersistence,
  createEmptyBookProgress,
  loadChildPersistenceFromIndexedDB,
  loadChildPersistenceFromLocalStorage,
  saveChildPersistenceDual,
} from '@/lib/child-persistence-db';

const SYNC_EVENT_NAME = 'vivilandia-persistence-sync';

export function useChildPersistence(childId: string) {
  const [persistence, setPersistence] = useState<ChildLocalPersistenceState>(
    () => createDefaultChildPersistence(childId)
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const [lastUnlockedSticker, setLastUnlockedSticker] =
    useState<AlbumStickerDefinition | null>(null);

  // Hidrata do LocalStorage imediatamente e sincroniza com o IndexedDB
  useEffect(() => {
    let active = true;
    const initialLocal = loadChildPersistenceFromLocalStorage(childId);
    setPersistence(initialLocal);

    loadChildPersistenceFromIndexedDB(childId).then((idbState) => {
      if (!active) return;
      setPersistence(idbState);
      setIsHydrated(true);
    });

    const handleSyncEvent = (event: Event) => {
      const customEvent = event as CustomEvent<ChildLocalPersistenceState>;
      if (customEvent.detail && customEvent.detail.childId === childId) {
        setPersistence(customEvent.detail);
      }
    };

    window.addEventListener(SYNC_EVENT_NAME, handleSyncEvent);
    return () => {
      active = false;
      window.removeEventListener(SYNC_EVENT_NAME, handleSyncEvent);
    };
  }, [childId]);

  const commitState = useCallback(
    (updater: (prev: ChildLocalPersistenceState) => ChildLocalPersistenceState) => {
      setPersistence((prev) => {
        const currentLatest = loadChildPersistenceFromLocalStorage(childId);
        const base =
          currentLatest.updatedAt > prev.updatedAt ? currentLatest : prev;
        const next = updater(base);
        void saveChildPersistenceDual(next);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(
            new CustomEvent<ChildLocalPersistenceState>(SYNC_EVENT_NAME, {
              detail: next,
            })
          );
        }
        return next;
      });
    },
    [childId]
  );

  const getBookProgress = useCallback(
    (bookId: string, initialNodeId: string): BookReadingProgress => {
      return (
        persistence.bookProgress[bookId] ||
        createEmptyBookProgress(bookId, initialNodeId)
      );
    },
    [persistence.bookProgress]
  );

  const unlockSticker = useCallback(
    (stickerId: string, sourceLabel: string): AlbumStickerDefinition | null => {
      const definition =
        VIVILANDIA_STICKER_ALBUM_CATALOG.find((s) => s.id === stickerId) ||
        null;
      if (!definition) return null;

      const currentLatest = loadChildPersistenceFromLocalStorage(childId);
      const alreadyEarned = Boolean(currentLatest.earnedStickers[stickerId]);

      if (alreadyEarned) {
        return null;
      }

      commitState((prev) => ({
        ...prev,
        earnedStickers: {
          ...prev.earnedStickers,
          [stickerId]: {
            stickerId,
            unlockedAt: new Date().toISOString(),
            sourceLabel,
          },
        },
        totalGoldenSeedsEarnedLocally:
          prev.totalGoldenSeedsEarnedLocally + definition.bonusSeeds,
      }));

      setLastUnlockedSticker(definition);
      return definition;
    },
    [childId, commitState]
  );

  const clearStickerNotification = useCallback(() => {
    setLastUnlockedSticker(null);
  }, []);

  /**
   * Salva a página atual (bookmark) onde a criança parou no livro
   * e registra nós visitados e finais descobertos.
   */
  const saveBookPageBookmark = useCallback(
    (
      bookId: string,
      initialNodeId: string,
      nodeId: string,
      pageNumber: number,
      isEndingNode = false,
      unlockStickerId?: string
    ) => {
      commitState((prev) => {
        const existing =
          prev.bookProgress[bookId] ||
          createEmptyBookProgress(bookId, initialNodeId);

        const visitedNodeIds = existing.visitedNodeIds.includes(nodeId)
          ? existing.visitedNodeIds
          : [...existing.visitedNodeIds, nodeId];

        const discoveredEndingIds =
          isEndingNode && !existing.discoveredEndingIds.includes(nodeId)
            ? [...existing.discoveredEndingIds, nodeId]
            : existing.discoveredEndingIds;

        const completedCount = isEndingNode
          ? existing.completedCount + 1
          : existing.completedCount;

        return {
          ...prev,
          bookProgress: {
            ...prev.bookProgress,
            [bookId]: {
              ...existing,
              currentNodeId: nodeId,
              currentPageNumber: pageNumber,
              visitedNodeIds,
              discoveredEndingIds,
              completedCount,
              lastUpdatedAt: new Date().toISOString(),
            },
          },
        };
      });

      if (unlockStickerId) {
        unlockSticker(unlockStickerId, `Página ${pageNumber} do Livro`);
      }
      if (isEndingNode) {
        unlockSticker('sticker-chef-arco-iris', 'Final do Livro Interativo');
      }
    },
    [commitState, unlockSticker]
  );

  /**
   * Salva hotspots descobertos na cena e desbloqueia figurinhas vinculadas
   */
  const recordHotspotDiscovery = useCallback(
    (
      bookId: string,
      initialNodeId: string,
      hotspotId: string,
      hotspotLabel: string,
      unlockStickerId?: string
    ) => {
      commitState((prev) => {
        const existing =
          prev.bookProgress[bookId] ||
          createEmptyBookProgress(bookId, initialNodeId);

        const visitedHotspotIds = existing.visitedHotspotIds.includes(hotspotId)
          ? existing.visitedHotspotIds
          : [...existing.visitedHotspotIds, hotspotId];

        return {
          ...prev,
          bookProgress: {
            ...prev.bookProgress,
            [bookId]: {
              ...existing,
              visitedHotspotIds,
              lastUpdatedAt: new Date().toISOString(),
            },
          },
        };
      });

      // Mapeamento automático de hotspots clássicos para figurinhas do álbum
      const stickerToUnlock =
        unlockStickerId ||
        (hotspotId === 'hs-1-semente'
          ? 'sticker-semente-soli'
          : hotspotId === 'hs-3-minhoca'
          ? 'sticker-minhoca-nina'
          : hotspotId === 'hs-5-abelha'
          ? 'sticker-abelha-polinizadora'
          : undefined);

      if (stickerToUnlock) {
        unlockSticker(stickerToUnlock, `Descoberta: ${hotspotLabel}`);
      }
    },
    [commitState, unlockSticker]
  );

  /**
   * Salva qual escolha ramificada a criança explorou/descobriu
   */
  const recordBranchingChoiceDiscovery = useCallback(
    (
      bookId: string,
      initialNodeId: string,
      choiceId: string,
      choiceLabel: string,
      unlockStickerId?: string
    ) => {
      commitState((prev) => {
        const existing =
          prev.bookProgress[bookId] ||
          createEmptyBookProgress(bookId, initialNodeId);

        const discoveredChoiceIds = existing.discoveredChoiceIds.includes(
          choiceId
        )
          ? existing.discoveredChoiceIds
          : [...existing.discoveredChoiceIds, choiceId];

        return {
          ...prev,
          bookProgress: {
            ...prev.bookProgress,
            [bookId]: {
              ...existing,
              discoveredChoiceIds,
              lastUpdatedAt: new Date().toISOString(),
            },
          },
        };
      });

      const stickerToUnlock =
        unlockStickerId ||
        (choiceId === 'choice-agua-fresca'
          ? 'sticker-gota-cristalina'
          : choiceId === 'choice-compostagem'
          ? 'sticker-mestre-composteira'
          : undefined);

      if (stickerToUnlock) {
        unlockSticker(stickerToUnlock, `Escolha Ecológica: ${choiceLabel}`);
      }
    },
    [commitState, unlockSticker]
  );

  /**
   * Registra conclusão do mini-jogo embutido no livro
   */
  const recordEmbeddedMiniGameComplete = useCallback(
    (bookId: string, initialNodeId: string) => {
      commitState((prev) => {
        const existing =
          prev.bookProgress[bookId] ||
          createEmptyBookProgress(bookId, initialNodeId);

        return {
          ...prev,
          bookProgress: {
            ...prev.bookProgress,
            [bookId]: {
              ...existing,
              miniGameCompleted: true,
              lastUpdatedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [commitState]
  );

  /**
   * Registra progresso das fases dos Mini-Jogos e libera figurinhas/sementes
   */
  const recordMiniGamePhaseCompleted = useCallback(
    (gameId: string, phase: 1 | 2 | 3, seedsEarned: number) => {
      commitState((prev) => {
        const existing = prev.miniGames[gameId] || {
          gameId,
          phasesCompleted: [],
          timesCompleted: 0,
          totalSeedsEarned: 0,
          lastPlayedAt: new Date().toISOString(),
        };

        const phasesCompleted = existing.phasesCompleted.includes(phase)
          ? existing.phasesCompleted
          : [...existing.phasesCompleted, phase];

        const timesCompleted =
          phase === 3 ? existing.timesCompleted + 1 : existing.timesCompleted;

        return {
          ...prev,
          miniGames: {
            ...prev.miniGames,
            [gameId]: {
              ...existing,
              phasesCompleted,
              timesCompleted,
              totalSeedsEarned: existing.totalSeedsEarned + seedsEarned,
              lastPlayedAt: new Date().toISOString(),
            },
          },
          totalGoldenSeedsEarnedLocally:
            prev.totalGoldenSeedsEarnedLocally + seedsEarned,
        };
      });

      if (phase === 1) {
        unlockSticker(
          'sticker-semeador-mirim',
          'Mini-Jogo: Fase 1 (Plantar Sementes)'
        );
      } else if (phase === 2) {
        unlockSticker(
          'sticker-colheita-seletiva',
          'Mini-Jogo: Fase 2 (Colher e Compostar)'
        );
      } else if (phase === 3) {
        unlockSticker(
          'sticker-chef-arco-iris',
          'Mini-Jogo: Fase 3 (Chef Prato Arco-Íris)'
        );
      }
    },
    [commitState, unlockSticker]
  );

  const resetBookProgress = useCallback(
    (bookId: string, initialNodeId: string) => {
      commitState((prev) => ({
        ...prev,
        bookProgress: {
          ...prev.bookProgress,
          [bookId]: createEmptyBookProgress(bookId, initialNodeId),
        },
      }));
    },
    [commitState]
  );

  const resetAllChildProgress = useCallback(async () => {
    const fresh = await clearChildPersistenceDual(childId);
    setPersistence(fresh);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent<ChildLocalPersistenceState>(SYNC_EVENT_NAME, {
          detail: fresh,
        })
      );
    }
  }, [childId]);

  const earnedStickersCount = Object.keys(persistence.earnedStickers).length;
  const totalStickersCount = VIVILANDIA_STICKER_ALBUM_CATALOG.length;

  return {
    persistence,
    isHydrated,
    earnedStickersCount,
    totalStickersCount,
    stickerCatalog: VIVILANDIA_STICKER_ALBUM_CATALOG,
    lastUnlockedSticker,
    clearStickerNotification,
    getBookProgress,
    saveBookPageBookmark,
    recordHotspotDiscovery,
    recordBranchingChoiceDiscovery,
    recordEmbeddedMiniGameComplete,
    recordMiniGamePhaseCompleted,
    unlockSticker,
    resetBookProgress,
    resetAllChildProgress,
  };
}
