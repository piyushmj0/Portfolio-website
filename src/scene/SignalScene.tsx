import React, { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { generateLayouts } from './layouts'
import { particleVertexShader, particleFragmentShader, glassPlaneVertexShader, glassPlaneFragmentShader } from './shaders'
import { detectQualityTier, QualityConfig } from './quality'
import { sceneState } from './state'

export { sceneState }

function ParticleSystem({ config }: { config: QualityConfig }) {
  const pointsRef = useRef<THREE.Points>(null)
  const { size, viewport } = useThree()

  const layouts = useMemo(() => generateLayouts(config.particleCount), [config.particleCount])

  const uniforms = useMemo(() => ({
    uTime: { value: 0 },
    uStage: { value: 0 },
    uPointer: { value: new THREE.Vector2(999, 999) },
    uPixelRatio: { value: config.dpr },
    uSize: { value: 3.2 }
  }), [config.dpr])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(layouts.posNoise, 3))
    geo.setAttribute('aPosLattice', new THREE.BufferAttribute(layouts.posLattice, 3))
    geo.setAttribute('aPosSchema', new THREE.BufferAttribute(layouts.posSchema, 3))
    geo.setAttribute('aPosRing', new THREE.BufferAttribute(layouts.posRing, 3))
    geo.setAttribute('aSeed', new THREE.BufferAttribute(layouts.seeds, 1))
    geo.setAttribute('aIsSine', new THREE.BufferAttribute(layouts.isSine, 1))
    return geo
  }, [layouts])

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  }, [uniforms])

  useFrame((state, delta) => {
    if (!pointsRef.current) return

    // Smooth stage interpolation
    sceneState.stage = THREE.MathUtils.lerp(sceneState.stage, sceneState.targetStage, 0.08)
    uniforms.uStage.value = sceneState.stage
    uniforms.uTime.value += delta

    // Smooth pointer lerp
    if (config.enablePointerInteraction) {
      sceneState.pointerX = THREE.MathUtils.lerp(sceneState.pointerX, sceneState.targetPointerX, 0.1)
      sceneState.pointerY = THREE.MathUtils.lerp(sceneState.pointerY, sceneState.targetPointerY, 0.1)
      uniforms.uPointer.value.set(sceneState.pointerX, sceneState.pointerY)
    }

    // Camera scroll flight along z-axis and subtle parallax
    const targetCameraZ = 14 - sceneState.stage * 1.8
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetCameraZ, 0.06)
    
    // Parallax
    const targetCamX = sceneState.pointerX * 0.08
    const targetCamY = sceneState.pointerY * 0.08
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetCamX, 0.05)
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetCamY, 0.05)
    state.camera.lookAt(0, 0, 0)
  })

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      geometry.dispose()
      material.dispose()
    }
  }, [geometry, material])

  return <points ref={pointsRef} geometry={geometry} material={material} />
}

function GlassPlanes() {
  const bronzeMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: glassPlaneVertexShader,
    fragmentShader: glassPlaneFragmentShader,
    uniforms: {
      uColor: { value: new THREE.Color('#C98A5B') },
      uOpacity: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  }), [])

  const silverMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: glassPlaneVertexShader,
    fragmentShader: glassPlaneFragmentShader,
    uniforms: {
      uColor: { value: new THREE.Color('#B6C2D6') },
      uOpacity: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  }), [])

  const goldMat = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: glassPlaneVertexShader,
    fragmentShader: glassPlaneFragmentShader,
    uniforms: {
      uColor: { value: new THREE.Color('#F4B740') },
      uOpacity: { value: 0 }
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide
  }), [])

  useFrame(() => {
    const s = sceneState.stage
    // Flash / glow around threshold crossings
    bronzeMat.uniforms.uOpacity.value = Math.max(0, 1.0 - Math.abs(s - 1.0) * 2.2) * 0.35
    silverMat.uniforms.uOpacity.value = Math.max(0, 1.0 - Math.abs(s - 2.0) * 2.2) * 0.35
    goldMat.uniforms.uOpacity.value = Math.max(0, 1.0 - Math.abs(s - 3.0) * 2.2) * 0.45
  })

  return (
    <group>
      {/* Bronze Plane */}
      <mesh position={[0, 0, 11]} rotation={[0.08, 0, 0]}>
        <planeGeometry args={[22, 14]} />
        <primitive object={bronzeMat} attach="material" />
      </mesh>
      {/* Silver Plane */}
      <mesh position={[0, 0, 9]} rotation={[-0.05, 0.05, 0]}>
        <planeGeometry args={[20, 12]} />
        <primitive object={silverMat} attach="material" />
      </mesh>
      {/* Gold Plane */}
      <mesh position={[0, 0, 7]} rotation={[0, 0, 0]}>
        <planeGeometry args={[18, 12]} />
        <primitive object={goldMat} attach="material" />
      </mesh>
    </group>
  )
}

export default function SignalScene() {
  const config = useMemo(() => detectQualityTier(), [])

  useEffect(() => {
    sceneState.quality = config

    const handlePointerMove = (e: MouseEvent) => {
      const ndcX = (e.clientX / window.innerWidth) * 2 - 1
      const ndcY = -(e.clientY / window.innerHeight) * 2 + 1
      sceneState.targetPointerX = ndcX * 8
      sceneState.targetPointerY = ndcY * 5
    }

    if (config.enablePointerInteraction) {
      window.addEventListener('mousemove', handlePointerMove, { passive: true })
    }

    return () => {
      window.removeEventListener('mousemove', handlePointerMove)
    }
  }, [config])

  if (config.tier === 'none') {
    return null
  }

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-1000"
      style={{ opacity: 1 }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 14], fov: 45 }}
        dpr={config.dpr}
        gl={{
          antialias: config.antialias,
          powerPreference: 'high-performance',
          depth: false,
          stencil: false
        }}
      >
        <ParticleSystem config={config} />
        <GlassPlanes />
      </Canvas>
    </div>
  )
}
