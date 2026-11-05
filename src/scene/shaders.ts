export const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uStage;
  uniform vec2 uPointer;
  uniform float uPixelRatio;
  uniform float uSize;

  attribute vec3 aPosLattice;
  attribute vec3 aPosSchema;
  attribute vec3 aPosRing;
  attribute float aSeed;
  attribute float aIsSine;

  varying vec3 vColor;
  varying float vAlpha;

  // Simple pseudo-random hash
  float hash(float n) { return fract(sin(n) * 43758.5453123); }

  void main() {
    // Staggered stage morphing with per-particle seed ripple
    float stageOffset = (aSeed - 0.5) * 0.35;
    float s = clamp(uStage + stageOffset, 0.0, 3.0);

    vec3 pos0 = position; // aPosNoise
    vec3 pos1 = aPosLattice;
    vec3 pos2 = aPosSchema;
    vec3 pos3 = aPosRing;

    vec3 currentPos = pos0;

    if (s <= 1.0) {
      float t = smoothstep(0.0, 1.0, s);
      currentPos = mix(pos0, pos1, t);
    } else if (s <= 2.0) {
      float t = smoothstep(0.0, 1.0, s - 1.0);
      currentPos = mix(pos1, pos2, t);
    } else {
      float t = smoothstep(0.0, 1.0, s - 2.0);
      currentPos = mix(pos2, pos3, t);
    }

    // Subtle drift motion
    float driftTime = uTime * 0.6 + aSeed * 6.28;
    vec3 drift = vec3(
      sin(driftTime + currentPos.y * 0.2) * 0.15,
      cos(driftTime * 0.8 + currentPos.x * 0.2) * 0.15,
      sin(driftTime * 0.5 + currentPos.z * 0.2) * 0.15
    );
    currentPos += drift;

    // Pointer repulsion in world x-y plane
    vec2 toPointer = currentPos.xy - uPointer;
    float dist = length(toPointer);
    float repulseRadius = 3.5;
    if (dist < repulseRadius && dist > 0.001) {
      float force = (1.0 - dist / repulseRadius);
      currentPos.xy += normalize(toPointer) * (force * force * 1.2);
    }

    vec4 mvPosition = modelViewMatrix * vec4(currentPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Size attenuation
    float baseSize = uSize * uPixelRatio * (28.0 / -mvPosition.z);
    
    // Sine particles in stage 0 are slightly larger
    if (aIsSine > 0.5 && s < 0.8) {
      baseSize *= 1.4;
    }
    gl_PointSize = clamp(baseSize, 1.5, 60.0);

    // Color calculation
    // Stage 0: Dim blue-gray for noise (#8A97B0), bright sky-blue for sine (#38BDF8)
    // Stage 1: Bronze tint (#C98A5B)
    // Stage 2: Silver tint (#B6C2D6) & Sky blue (#38BDF8)
    // Stage 3: Warm luminous Gold (#F4B740)
    vec3 colorNoise = vec3(0.24, 0.32, 0.48);
    vec3 colorSignal = vec3(0.22, 0.74, 0.97); // #38BDF8
    vec3 colorBronze = vec3(0.79, 0.54, 0.36); // #C98A5B
    vec3 colorSilver = vec3(0.71, 0.76, 0.84); // #B6C2D6
    vec3 colorGold = vec3(0.96, 0.72, 0.25);   // #F4B740

    vec3 stage0Color = mix(colorNoise, colorSignal, aIsSine);
    vec3 c01 = mix(stage0Color, colorBronze, smoothstep(0.2, 0.9, s));
    vec3 c12 = mix(c01, mix(colorSilver, colorSignal, 0.35), smoothstep(1.0, 1.9, s));
    vec3 finalColor = mix(c12, colorGold, smoothstep(2.0, 2.9, s));

    vColor = finalColor;
    vAlpha = mix(0.55, 0.95, aIsSine);
    if (s > 2.2) {
      vAlpha = 0.85; // Rich gold ring
    }
  }
`;

export const particleFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Soft circular particle sprite
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);

    if (dist > 0.5) {
      discard;
    }

    // Smooth gaussian-like falloff
    float strength = exp(-dist * dist * 10.0);
    gl_FragColor = vec4(vColor, strength * vAlpha);
  }
`;

export const glassPlaneVertexShader = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const glassPlaneFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    // Subtle edge glow + faint grid
    vec2 uv = vUv * 2.0 - 1.0;
    float edge = pow(max(abs(uv.x), abs(uv.y)), 4.0);

    // Subtle technical grid lines
    vec2 grid = abs(fract(vUv * 20.0 - 0.5) - 0.5) / fwidth(vUv * 20.0);
    float line = 1.0 - min(min(grid.x, grid.y), 1.0);

    float alpha = (edge * 0.4 + line * 0.08) * uOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

