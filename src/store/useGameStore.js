import { create } from 'zustand';

export const useGameStore = create((set) => ({
  // 'menu' | 'loading' | 'playing' | 'paused'
  gamePhase: 'menu',
  quality: 'medium', // 'low' | 'medium' | 'high'
  povMode: 'third-person', // 'third-person' (default spawn) | 'first-person'
  loadProgress: 0,
  isPointerLocked: false,
  isQuickResumeOpen: false,
  activePanel: null, // interactable object currently open
  nearbyTarget: null, // { id, label, actionText, category }
  currentZone: 'Spawn Hub',
  discoveredIds: [],

  setGamePhase: (gamePhase) => set({ gamePhase }),
  setQuality: (quality) => set({ quality }),
  setPovMode: (povMode) => set({ povMode }),
  togglePovMode: () =>
    set((state) => ({
      povMode: state.povMode === 'first-person' ? 'third-person' : 'first-person',
    })),
  setLoadProgress: (loadProgress) => set({ loadProgress }),
  setPointerLocked: (isPointerLocked) => set({ isPointerLocked }),
  setQuickResumeOpen: (isQuickResumeOpen) => set({ isQuickResumeOpen }),
  setActivePanel: (activePanel) => set({ activePanel }),
  setNearbyTarget: (nearbyTarget) => set({ nearbyTarget }),
  setCurrentZone: (currentZone) => set({ currentZone }),
  markDiscovered: (id) =>
    set((state) =>
      state.discoveredIds.includes(id)
        ? state
        : { discoveredIds: [...state.discoveredIds, id] },
    ),
}));
