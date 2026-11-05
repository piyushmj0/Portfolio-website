export type QualityTier = 'high' | 'medium' | 'low' | 'none'

export interface QualityConfig {
  tier: QualityTier;
  particleCount: number;
  dpr: number;
  enablePostprocessing: boolean;
  enablePointerInteraction: boolean;
  antialias: boolean;
}

export function detectQualityTier(): QualityConfig {
  if (typeof window === 'undefined') {
    return {
      tier: 'none',
      particleCount: 0,
      dpr: 1,
      enablePostprocessing: false,
      enablePointerInteraction: false,
      antialias: false
    }
  }

  // Check for prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return {
      tier: 'none',
      particleCount: 0,
      dpr: 1,
      enablePostprocessing: false,
      enablePointerInteraction: false,
      antialias: false
    }
  }

  // Check WebGL2 support
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2')
    if (!gl) {
      return {
        tier: 'none',
        particleCount: 0,
        dpr: 1,
        enablePostprocessing: false,
        enablePointerInteraction: false,
        antialias: false
      }
    }
  } catch {
    return {
      tier: 'none',
      particleCount: 0,
      dpr: 1,
      enablePostprocessing: false,
      enablePointerInteraction: false,
      antialias: false
    }
  }

  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
  const concurrency = navigator.hardwareConcurrency || 4
  const deviceMemory = (navigator as unknown as { deviceMemory?: number }).deviceMemory || 4

  // Mobile / constrained device
  if (isCoarsePointer || concurrency <= 2 || deviceMemory < 4) {
    return {
      tier: 'low',
      particleCount: 4500,
      dpr: 1,
      enablePostprocessing: false,
      enablePointerInteraction: false,
      antialias: false
    }
  }

  // Mid-range desktop / laptop
  if (concurrency <= 4 || deviceMemory < 8) {
    return {
      tier: 'medium',
      particleCount: 9000,
      dpr: Math.min(window.devicePixelRatio || 1, 1.25),
      enablePostprocessing: false,
      enablePointerInteraction: true,
      antialias: true
    }
  }

  // High-performance desktop
  return {
    tier: 'high',
    particleCount: 16000,
    dpr: Math.min(window.devicePixelRatio || 1, 1.5),
    enablePostprocessing: false, // Keep postprocessing off by default for 60fps budget guarantee
    enablePointerInteraction: true,
    antialias: true
  }
}

