import { QualityConfig } from './quality'

// Plain mutable state without importing Three.js into main chunk
export const sceneState = {
  stage: 0,
  targetStage: 0,
  pointerX: 0,
  pointerY: 0,
  targetPointerX: 0,
  targetPointerY: 0,
  cameraZ: 14,
  quality: null as QualityConfig | null
}
