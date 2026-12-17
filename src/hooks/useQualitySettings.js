import { useEffect, useState } from 'react';
import { useGameStore } from '../store/useGameStore';

export const QUALITY_PRESETS = {
  low: {
    dpr: [1, 1],
    shadows: false,
    shadowMapSize: 512,
    cloudCount: 3,
    particleCount: 16,
  },
  medium: {
    dpr: [1, 1.5],
    shadows: true,
    shadowMapSize: 1024,
    cloudCount: 5,
    particleCount: 32,
  },
  high: {
    dpr: [1, 2],
    shadows: true,
    shadowMapSize: 2048,
    cloudCount: 8,
    particleCount: 56,
  },
};

export function useWebGLSupport() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}

export function useQualitySettings() {
  const quality = useGameStore((s) => s.quality);
  return QUALITY_PRESETS[quality] || QUALITY_PRESETS.medium;
}
