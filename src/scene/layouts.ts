export interface ParticleLayouts {
  count: number;
  posNoise: Float32Array;
  posLattice: Float32Array;
  posSchema: Float32Array;
  posRing: Float32Array;
  seeds: Float32Array;
  isSine: Float32Array;
}

export function generateLayouts(count: number): ParticleLayouts {
  const posNoise = new Float32Array(count * 3)
  const posLattice = new Float32Array(count * 3)
  const posSchema = new Float32Array(count * 3)
  const posRing = new Float32Array(count * 3)
  const seeds = new Float32Array(count)
  const isSine = new Float32Array(count)

  const sineParticleCount = Math.floor(count * 0.08)

  // 1. Noise + Sine Wave (Stage 0: Hero)
  for (let i = 0; i < count; i++) {
    seeds[i] = Math.random()

    if (i < sineParticleCount) {
      // Clean sine wave threading through the center
      const t = (i / sineParticleCount) * 2 - 1 // -1 to +1
      const x = t * 15
      const y = Math.sin(x * 0.5) * 2.8
      const z = Math.cos(x * 0.3) * 1.5 + (Math.random() - 0.5) * 0.2
      posNoise[i * 3] = x
      posNoise[i * 3 + 1] = y
      posNoise[i * 3 + 2] = z
      isSine[i] = 1.0
    } else {
      // Dispersed noisy cloud
      posNoise[i * 3] = (Math.random() - 0.5) * 28
      posNoise[i * 3 + 1] = (Math.random() - 0.5) * 18
      posNoise[i * 3 + 2] = (Math.random() - 0.5) * 16
      isSine[i] = 0.0
    }
  }

  // 2. Lattice (Stage 1: About & Skills / Foundations)
  const cols = Math.ceil(Math.sqrt(count * 1.6))
  const rows = Math.ceil(count / cols)
  const colSpacing = 24 / cols
  const rowSpacing = 16 / rows

  for (let i = 0; i < count; i++) {
    const c = i % cols
    const r = Math.floor(i / cols)
    const x = (c - cols / 2) * colSpacing + (Math.random() - 0.5) * 0.1
    const y = (r - rows / 2) * rowSpacing + (Math.random() - 0.5) * 0.1
    const z = (Math.sin(c * 0.2) + Math.cos(r * 0.2)) * 0.6
    posLattice[i * 3] = x
    posLattice[i * 3 + 1] = y
    posLattice[i * 3 + 2] = z
  }

  // 3. Star-Schema Constellation (Stage 2: Work & Experience / Build)
  // Central hub (fact table) + 6 satellite dimension clusters + spoke bridges
  const numClusters = 6
  const clusterAngles = Array.from({ length: numClusters }, (_, idx) => (idx * 2 * Math.PI) / numClusters)
  const clusterRadius = 7.5

  for (let i = 0; i < count; i++) {
    const pType = i % 10

    if (pType < 3) {
      // Central fact table cluster
      const r = Math.pow(Math.random(), 0.5) * 2.2
      const theta = Math.random() * Math.PI * 2
      posSchema[i * 3] = Math.cos(theta) * r
      posSchema[i * 3 + 1] = Math.sin(theta) * r
      posSchema[i * 3 + 2] = (Math.random() - 0.5) * 1.5
    } else if (pType < 8) {
      // Dimension table satellites
      const clusterIdx = i % numClusters
      const baseAngle = clusterAngles[clusterIdx]
      const cx = Math.cos(baseAngle) * clusterRadius
      const cy = Math.sin(baseAngle) * clusterRadius
      const r = Math.pow(Math.random(), 0.5) * 1.8
      const theta = Math.random() * Math.PI * 2
      posSchema[i * 3] = cx + Math.cos(theta) * r
      posSchema[i * 3 + 1] = cy + Math.sin(theta) * r
      posSchema[i * 3 + 2] = (Math.random() - 0.5) * 2.0
    } else {
      // Spokes connecting hub to satellites
      const clusterIdx = i % numClusters
      const baseAngle = clusterAngles[clusterIdx]
      const t = Math.random()
      const cx = Math.cos(baseAngle) * clusterRadius * t
      const cy = Math.sin(baseAngle) * clusterRadius * t
      posSchema[i * 3] = cx + (Math.random() - 0.5) * 0.5
      posSchema[i * 3 + 1] = cy + (Math.random() - 0.5) * 0.5
      posSchema[i * 3 + 2] = (Math.random() - 0.5) * 0.8
    }
  }

  // 4. Luminous Ring (Stage 3: Achievements & Contact / Ship)
  const ringRadius = 6.2
  for (let i = 0; i < count; i++) {
    const theta = Math.random() * Math.PI * 2
    const radialOffset = (Math.random() - 0.5) * 1.2
    const currentR = ringRadius + radialOffset
    posRing[i * 3] = Math.cos(theta) * currentR
    posRing[i * 3 + 1] = Math.sin(theta) * currentR
    posRing[i * 3 + 2] = (Math.random() - 0.5) * 1.8
  }

  return {
    count,
    posNoise,
    posLattice,
    posSchema,
    posRing,
    seeds,
    isSine
  }
}

