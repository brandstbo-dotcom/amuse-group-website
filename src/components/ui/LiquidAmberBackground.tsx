"use client";

import React, { useEffect, useRef, useState } from "react";

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

varying vec2 v_uv;

uniform float u_time;
uniform vec2 u_res;
uniform float u_scroll;

// Active elastic drag stretch (origin, current pos, strength with damped spring rebound)
uniform vec2 u_dragOrigin;
uniform vec2 u_dragPos;
uniform float u_dragStrength;
uniform vec2 u_mouse;
uniform float u_mouseActive;

// Up to 10 expanding concentric water ripples: (x, y, age, intensity) in 0..1 UV
uniform vec4 u_ripples[10];

// Up to 14 viscous flow-stretch trail nodes:
// u_trails[i] = (x, y, vx, vy), u_trailMeta[i] = (age, strength)
uniform vec4 u_trails[14];
uniform vec2 u_trailMeta[14];

// --- Smooth 2D Simplex Noise (Ashima Arts / Ian McEwan) ---
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
                 + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// Creamy 2-octave smooth noise (zero gritty static — matches velvety liquid-light reference)
float softFbm(vec2 p) {
  float v = 0.0;
  v += 0.65 * snoise(p);
  v += 0.35 * snoise(p * 1.92 + vec2(3.7, -2.4));
  return v;
}

// Distance to a line segment
float sdSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
  return length(pa - ba * h);
}

// Polynomial smooth min/max for buttery calligraphic curves without kinks or clipping
float smin(float a, float b, float k) {
  float h = max(k - abs(a - b), 0.0) / max(k, 1e-5);
  return min(a, b) - h * h * k * 0.25;
}

float smax(float a, float b, float k) {
  return -smin(-a, -b, k);
}

// Evaluate the molten amber S-curve ribbon field modeled directly on the reference image:
// ~45-50% velvety obsidian black (bottom + lower-right dome), ~30% smoky burnt-sienna mahogany
// (upper-right pocket), and a sleek incandescent ivory-gold S-curve silk ribbon (~12-16% wide).
float evaluateField(vec2 uv, float t, float scroll) {
  // Gentle organic breathing warp + subtle scroll glide so composition stays dramatic on every section
  vec2 sp = uv * vec2(1.45, 1.32) + vec2(t * 0.036, -scroll * 0.14 - t * 0.026);
  vec2 warp1 = vec2(
    softFbm(sp + vec2(1.2, 4.1)),
    softFbm(sp + vec2(-5.3, 2.7))
  );
  vec2 warp2 = vec2(
    softFbm(sp * 1.28 + warp1 * 0.78 + vec2(0.0, t * 0.03)),
    softFbm(sp * 1.28 - warp1 * 0.72 + vec2(7.1, -t * 0.028))
  );

  vec2 p = uv + warp1 * 0.048 + warp2 * 0.012;
  p.y += sin(scroll * 1.05) * 0.048;
  p.x += cos(scroll * 0.78) * 0.032;

  // Flowing S-curve luminous ribbon:
  // Upper-left -> sweeping diagonally into iconic bright center-left droplet ->
  // arching cleanly up-right over the obsidian lower-right dome -> tapering warm on right edge
  vec2 a0 = vec2(-0.04, 1.08);
  vec2 a1 = vec2(0.11 + sin(t * 0.21) * 0.024, 0.80 + cos(t * 0.18) * 0.022);
  vec2 a2 = vec2(0.26 + cos(t * 0.19) * 0.022, 0.59 + sin(t * 0.22) * 0.020);
  vec2 a3 = vec2(0.41 + sin(t * 0.17) * 0.024, 0.43 + cos(t * 0.20) * 0.020);
  vec2 a4 = vec2(0.54 + cos(t * 0.22) * 0.022, 0.58 + sin(t * 0.16) * 0.022);
  vec2 a5 = vec2(0.72 + sin(t * 0.15) * 0.028, 0.65 + cos(t * 0.20) * 0.022);
  vec2 a6 = vec2(0.95 + cos(t * 0.18) * 0.022, 0.60 + sin(t * 0.19) * 0.020);
  vec2 a7 = vec2(1.16, 0.52);

  float d = sdSegment(p, a0, a1);
  d = smin(d, sdSegment(p, a1, a2), 0.055);
  d = smin(d, sdSegment(p, a2, a3), 0.060);
  d = smin(d, sdSegment(p, a3, a4), 0.060);
  d = smin(d, sdSegment(p, a4, a5), 0.055);
  d = smin(d, sdSegment(p, a5, a6), 0.055);
  d = smin(d, sdSegment(p, a6, a7), 0.050);

  // Taper width & heat slightly toward the right edge so it melts into rich molten tangerine-gold
  float rightTaper = smoothstep(1.14, 0.54, p.x);
  // Subtle narrow waist right at the top-left entrance so orange frames it like the reference
  float leftFocus = smoothstep(-0.08, 0.12, p.x);
  float w = mix(0.056, 0.078, rightTaper);

  float core        = exp(-(d * d) / (w * w * 1.18)); // tight incandescent ivory-gold spine
  float midAmber    = exp(-(d * d) / (w * w * 2.55)); // vivid molten tangerine body
  float outerSienna = exp(-(d * d) / (w * w * 5.80)); // soft burnt-sienna falloff

  float corePeak = mix(0.75, 0.96, rightTaper) * mix(0.90, 1.0, leftFocus);
  float ribbon = max(outerSienna * 0.52, max(midAmber * 0.78, core * corePeak));

  // Iconic luminous rounded valley droplet at (a2 -> a3)
  vec2 dropPos = vec2(0.41 + sin(t * 0.17) * 0.02, 0.44 + cos(t * 0.20) * 0.018);
  float dDrop = length((p - dropPos) * vec2(1.22, 0.96));
  float droplet = exp(-dDrop * dDrop * 44.0) * 1.02;
  float field = smax(ribbon, droplet, 0.07);

  // Warm fiery tangerine wash hugging the mid-left edge above the obsidian floor (strictly < 0.76)
  float dLeft = length((p - vec2(-0.02, 0.68)) * vec2(2.35, 1.85));
  float leftWash = exp(-dLeft * dLeft) * 0.75;
  field = smax(field, leftWash, 0.08);

  // Deep smoky burnt-sienna / mahogany-rust canvas in the upper-right pocket (strictly < 0.52 — never beige)
  float dTopRight = length((p - vec2(0.56, 0.87)) * vec2(1.38, 2.05));
  float topRightPocket = exp(-dTopRight * dTopRight) * 0.49;
  float dMidRight = length((p - vec2(0.84, 0.78)) * vec2(1.75, 2.45));
  float midRightPocket = exp(-dMidRight * dMidRight) * 0.44;
  // Slightly deeper crimson shadow tongue curling down between the left arm and upper-right pocket
  float dTongue = length((p - vec2(0.42, 0.80)) * vec2(3.1, 2.8));
  float tongueRecess = exp(-dTongue * dTongue) * 0.10;
  float upperPocket = max(topRightPocket, midRightPocket) - tongueRecess;
  field = smax(field, max(0.0, upperPocket), 0.07);

  // Crisp velvety obsidian-black floor & dramatic lower-right rounded dome fold
  float floorY = 0.38 - 0.11 * smoothstep(0.04, 0.41, p.x);
  float darkFloor = smoothstep(floorY + 0.095, floorY - 0.075, p.y);

  vec2 domeCenter = vec2(0.76 + cos(t * 0.14) * 0.02, 0.25 + sin(t * 0.16) * 0.015);
  float dDome = length((p - domeCenter) * vec2(1.92, 1.82));
  float darkDome = smoothstep(0.69, 0.41, dDome);

  float rightFloor = smoothstep(0.54, 0.35, p.y) * smoothstep(0.56, 0.84, p.x);
  float obsidianMask = max(darkFloor, max(darkDome, rightFloor));

  // Extreme top-right deep smoked-espresso shadow corner (matches reference silhouette)
  float dCornerTR = length((p - vec2(1.03, 1.03)) * vec2(2.45, 2.25));
  float darkTR = exp(-dCornerTR * dCornerTR);

  // Gentle scalar edge darkening (shifts ivory -> gold -> amber -> black without ever turning muddy grey)
  float edgeDist = length((uv - vec2(0.46, 0.56)) * vec2(1.08, 1.02));
  float edgeCool = smoothstep(0.52, 1.08, edgeDist) * 0.16;

  field -= obsidianMask * 0.96;
  field -= darkTR * 0.48;
  field -= edgeCool;

  return clamp(field, 0.0, 1.0);
}

// 8-stop perceptual molten amber / burnt-sienna / ivory-cream / pure obsidian palette
vec3 moltenPalette(float h) {
  vec3 c0 = vec3(0.000, 0.000, 0.000); // #000000 pure velvety obsidian
  vec3 c1 = vec3(0.118, 0.012, 0.000); // #1e0300 smoked espresso-mahogany
  vec3 c2 = vec3(0.410, 0.078, 0.000); // #681400 deep burnt-sienna umber
  vec3 c3 = vec3(0.665, 0.168, 0.000); // #aa2b00 fiery mahogany-copper
  vec3 c4 = vec3(0.945, 0.385, 0.008); // #f16202 radiant molten tangerine
  vec3 c5 = vec3(1.000, 0.705, 0.220); // #ffb438 liquid honey gold
  vec3 c6 = vec3(1.000, 0.895, 0.620); // #ffe49e luminous butter cream
  vec3 c7 = vec3(1.000, 0.968, 0.863); // #fff7dc incandescent soft ivory

  vec3 col = mix(c0, c1, smoothstep(0.00, 0.19, h));
  col = mix(col, c2, smoothstep(0.19, 0.37, h));
  col = mix(col, c3, smoothstep(0.37, 0.53, h));
  col = mix(col, c4, smoothstep(0.53, 0.68, h));
  col = mix(col, c5, smoothstep(0.68, 0.81, h));
  col = mix(col, c6, smoothstep(0.81, 0.92, h));
  col = mix(col, c7, smoothstep(0.92, 1.00, h));
  return col;
}

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = v_uv;
  float aspect = u_res.x / max(u_res.y, 1.0);
  vec2 asp = vec2(aspect, 1.0);

  vec2 disp = vec2(0.0);
  float waveShade = 0.0;

  // 1. Live elastic liquid stretch while holding & dragging (plus spring-back rebound)
  if (abs(u_dragStrength) > 0.001) {
    vec2 pull = u_dragPos - u_dragOrigin;
    float pullLen = length(pull * asp);
    vec2 clampedPull = pull / max(1.0, pullLen / 0.48);
    // Anchor influence along the drag path for silky taffy/molten-water pull
    vec2 mid = mix(u_dragOrigin, u_dragPos, 0.62);
    float dm = length((uv - mid) * asp);
    float stretchFalloff = exp(-dm * dm * 6.0);
    // Subtle perpendicular pinch for incompressible fluid volume feel
    vec2 perp = vec2(-clampedPull.y, clampedPull.x);
    float side = dot((uv - mid) * asp, perp * asp);
    disp -= clampedPull * stretchFalloff * u_dragStrength * 1.02;
    disp += perp * side * stretchFalloff * u_dragStrength * 0.36;
    waveShade += stretchFalloff * abs(u_dragStrength) * min(pullLen * 2.8, 1.0) * 0.16;
  }

  // 2. Viscous multi-node velocity stretch trail (hover + drag wake)
  for (int i = 0; i < 14; i++) {
    float age = u_trailMeta[i].x;
    float strength = u_trailMeta[i].y;
    if (strength > 0.001 && age < 2.6) {
      vec2 pos = u_trails[i].xy;
      vec2 vel = u_trails[i].zw;
      vec2 diff = (uv - pos) * asp;
      float d2 = dot(diff, diff);
      float radius = 0.036 + age * 0.024;
      float g = exp(-d2 / radius);
      // Elastic viscous decay with gentle rebound wobble
      float env = exp(-age * 1.85) * (0.76 + 0.24 * cos(age * 6.6)) * strength;
      disp -= vel * g * env * 0.98;
      // Whisper of fluid swirl curl around the impulse
      vec2 swirl = vec2(-diff.y, diff.x);
      disp += swirl * g * env * length(vel * asp) * 0.58;
      waveShade += g * env * length(vel * asp) * 0.30;
    }
  }

  // 3. Soft responsive ambient lensing around live pointer
  if (u_mouseActive > 0.001) {
    vec2 md = (uv - u_mouse) * asp;
    float m2 = dot(md, md);
    float mg = exp(-m2 * 15.0) * u_mouseActive;
    disp -= (md / asp) * mg * 0.028;
  }

  // 4. Expanding concentric 3D water ripples triggered on click / tap / fast drag
  for (int i = 0; i < 10; i++) {
    vec4 rp = u_ripples[i];
    float age = rp.z;
    float strength = rp.w;
    if (strength > 0.001 && age >= 0.0 && age < 3.4) {
      vec2 diff = (uv - rp.xy) * asp;
      float d = length(diff);
      float front = age * 0.60;
      // Traveling ring envelope carrying 2-3 lush concentric crests
      float band = exp(-pow((d - front) * 7.8, 2.0));
      float decay = exp(-age * 1.15) * strength;
      float phase = (d - front) * 38.0;
      float wave = sin(phase) * band * decay;
      vec2 dir = diff / max(d, 0.0008);
      disp += (dir / asp) * wave * 0.064;
      // Signed crest/trough shading for tactile 3D liquid-water refraction (zero chalky clipping)
      waveShade += cos(phase) * band * decay * 0.28;
    }
  }

  // Subtle chromatic amber refraction on strong distortion for liquid-glass richness
  float dispMag = length(disp * asp);
  vec2 uvR = uv + disp * 1.05;
  vec2 uvG = uv + disp;
  vec2 uvB = uv + disp * 0.94;

  float hG = evaluateField(uvG, u_time, u_scroll);
  float hR = (dispMag > 0.005) ? evaluateField(uvR, u_time, u_scroll) : hG;
  float hB = (dispMag > 0.005) ? evaluateField(uvB, u_time, u_scroll) : hG;

  vec3 col;
  col.r = moltenPalette(hR).r;
  col.g = moltenPalette(hG).g;
  col.b = moltenPalette(hB).b;

  // Liquid-gold specular crest (visible over obsidian too) + subtle depth trough (prevents white blowout)
  float crestGlow = max(0.0, waveShade) * (0.24 + 0.76 * (1.0 - hG * 0.72));
  float troughDim = min(0.0, waveShade) * (0.12 + 0.68 * hG);
  col += vec3(1.0, 0.60, 0.16) * clamp(crestGlow, 0.0, 0.34);
  col *= 1.0 + clamp(troughDim, -0.22, 0.0);

  // Fine anti-banding film grain
  float grain = (hash12(gl_FragCoord.xy + fract(u_time * 0.13) * 100.0) - 0.5) * 0.010;
  col = clamp(col + grain, 0.0, 1.0);

  gl_FragColor = vec4(col, 1.0);
}
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn("LiquidAmberBackground shader error:", gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

const MAX_RIPPLES = 10;
const MAX_TRAILS = 14;

/**
 * Full-viewport interactive molten amber liquid-light WebGL shader.
 * Reacts with expanding refracting water ripples on click/tap and elastic
 * viscous liquid stretch + spring rebound on mouse/touch drag anywhere on the page.
 */
export function LiquidAmberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      setFallback(true);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setFallback(true);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn("LiquidAmberBackground link error:", gl.getProgramInfoLog(prog));
      setFallback(true);
      return;
    }
    gl.useProgram(prog);

    // Full-screen clip-space triangle
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, "u_time");
    const uRes = gl.getUniformLocation(prog, "u_res");
    const uScroll = gl.getUniformLocation(prog, "u_scroll");
    const uDragOrigin = gl.getUniformLocation(prog, "u_dragOrigin");
    const uDragPos = gl.getUniformLocation(prog, "u_dragPos");
    const uDragStrength = gl.getUniformLocation(prog, "u_dragStrength");
    const uMouse = gl.getUniformLocation(prog, "u_mouse");
    const uMouseActive = gl.getUniformLocation(prog, "u_mouseActive");
    const uRipples = gl.getUniformLocation(prog, "u_ripples");
    const uTrails = gl.getUniformLocation(prog, "u_trails");
    const uTrailMeta = gl.getUniformLocation(prog, "u_trailMeta");

    // Pre-allocated uniform arrays
    const ripples = new Float32Array(MAX_RIPPLES * 4);
    for (let i = 0; i < MAX_RIPPLES; i++) ripples[i * 4 + 2] = 99;
    let rippleIdx = 0;

    const trails = new Float32Array(MAX_TRAILS * 4);
    const trailMeta = new Float32Array(MAX_TRAILS * 2);
    for (let i = 0; i < MAX_TRAILS; i++) trailMeta[i * 2] = 99;
    let trailIdx = 0;

    const spawnRipple = (x: number, y: number, intensity = 1.0) => {
      const o = rippleIdx * 4;
      ripples[o] = x;
      ripples[o + 1] = y;
      ripples[o + 2] = 0.0;
      ripples[o + 3] = intensity;
      rippleIdx = (rippleIdx + 1) % MAX_RIPPLES;
    };

    const spawnTrail = (x: number, y: number, vx: number, vy: number, strength: number) => {
      const o = trailIdx * 4;
      trails[o] = x;
      trails[o + 1] = y;
      trails[o + 2] = Math.max(-0.28, Math.min(0.28, vx));
      trails[o + 3] = Math.max(-0.28, Math.min(0.28, vy));
      const m = trailIdx * 2;
      trailMeta[m] = 0.0;
      trailMeta[m + 1] = strength;
      trailIdx = (trailIdx + 1) % MAX_TRAILS;
    };

    let width = window.innerWidth || 1280;
    let height = window.innerHeight || 800;

    const resize = () => {
      width = window.innerWidth || 1280;
      height = window.innerHeight || 800;
      // Smooth liquid shader stays crisp & locked 60fps at capped internal scale
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const toUV = (e: PointerEvent) => ({
      x: e.clientX / Math.max(1, width),
      y: 1.0 - e.clientY / Math.max(1, height),
    });

    const isInside3DStage = (target: EventTarget | null) =>
      target instanceof Element && Boolean(target.closest('[data-no-bg-stretch="true"]'));

    let isDragging = false;
    let dragOriginX = 0.5;
    let dragOriginY = 0.5;
    let dragPosX = 0.5;
    let dragPosY = 0.5;
    let dragTargetStrength = 0;
    let dragStrength = 0;
    let releaseAge = 99;
    let releasePeak = 0;

    let mouseX = 0.5;
    let mouseY = 0.5;
    let prevX = 0.5;
    let prevY = 0.5;
    let hasPrev = false;
    let mouseActive = 0;
    let mouseTargetActive = 0;
    let dragRippleAccum = 0;
    let lastTrailTime = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced || isInside3DStage(e.target)) return;
      const { x, y } = toUV(e);
      mouseX = x;
      mouseY = y;
      prevX = x;
      prevY = y;
      hasPrev = true;
      mouseTargetActive = 1;
      isDragging = true;
      dragOriginX = x;
      dragOriginY = y;
      dragPosX = x;
      dragPosY = y;
      dragTargetStrength = 1.15;
      releaseAge = 99;
      dragRippleAccum = 0;

      // Crisp concentric water ripple on every click/tap
      spawnRipple(x, y, 1.05);

      // Prevent stray text highlight only when mouse-dragging bare background/gutter surfaces
      if (
        e.pointerType === "mouse" &&
        (e.target === document.body ||
          (e.target instanceof HTMLElement &&
            (e.target.tagName === "SECTION" ||
              e.target.tagName === "MAIN" ||
              (e.target.tagName === "DIV" &&
                e.target.childElementCount > 0 &&
                !e.target.closest("p, h1, h2, h3, h4, span, a, button, input, textarea, label")))))
      ) {
        e.preventDefault();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const { x, y } = toUV(e);
      mouseX = x;
      mouseY = y;
      mouseTargetActive = 1;
      if (!hasPrev) {
        prevX = x;
        prevY = y;
        hasPrev = true;
        return;
      }
      const dx = x - prevX;
      const dy = y - prevY;
      const dist = Math.hypot(dx, dy);
      prevX = x;
      prevY = y;

      const now = performance.now();
      if (isDragging) {
        dragPosX += (x - dragPosX) * 0.62;
        dragPosY += (y - dragPosY) * 0.62;
        if (dist > 0.0025 && now - lastTrailTime > 22) {
          spawnTrail(x, y, dx * 3.1, dy * 3.1, 1.35);
          lastTrailTime = now;
        }
        dragRippleAccum += dist;
        if (dragRippleAccum > 0.095) {
          spawnRipple(x, y, 0.58);
          dragRippleAccum = 0;
        }
      } else if (e.pointerType === "mouse" && !isInside3DStage(e.target)) {
        if (dist > 0.004 && now - lastTrailTime > 38) {
          spawnTrail(x, y, dx * 1.45, dy * 1.45, 0.36);
          lastTrailTime = now;
        }
      }
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      releasePeak = dragStrength;
      releaseAge = 0;
      dragTargetStrength = 0;
      // Gentle elastic splash ripple if released after a real stretch
      const stretchDist = Math.hypot(dragPosX - dragOriginX, dragPosY - dragOriginY);
      if (stretchDist > 0.04) {
        spawnRipple(dragPosX, dragPosY, Math.min(0.95, 0.4 + stretchDist * 2.2));
      }
    };

    const onPointerLeave = () => {
      mouseTargetActive = 0;
      if (isDragging) onPointerUp();
    };

    let scrollNorm = 0;
    let smoothScroll = 0;
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollNorm = (window.scrollY / max) * 3.6;
    };
    onScroll();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave, { passive: true });

    let hidden = document.hidden;
    const onVis = () => {
      hidden = document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    let raf = 0;
    let elapsed = 0;
    let lastTs = performance.now();

    const renderFrame = (ts: number) => {
      raf = requestAnimationFrame(renderFrame);
      if (hidden) {
        lastTs = ts;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      if (!prefersReduced) elapsed += dt;

      smoothScroll += (scrollNorm - smoothScroll) * Math.min(1, dt * 4.5);
      mouseActive += (mouseTargetActive - mouseActive) * Math.min(1, dt * 5.0);

      // Update drag strength with damped spring-back rebound on release
      if (isDragging) {
        dragStrength += (dragTargetStrength - dragStrength) * Math.min(1, dt * 10.0);
        // Slowly relax origin slightly during very long drags so it feels like elastic molten glass/water
        dragOriginX += (dragPosX - dragOriginX) * Math.min(1, dt * 0.36);
        dragOriginY += (dragPosY - dragOriginY) * Math.min(1, dt * 0.36);
      } else if (releaseAge < 2.6) {
        releaseAge += dt;
        dragStrength = releasePeak * Math.exp(-releaseAge * 3.1) * Math.cos(releaseAge * 9.8);
      } else {
        dragStrength = 0;
      }

      // Advance ripple ages
      for (let i = 0; i < MAX_RIPPLES; i++) {
        const aIdx = i * 4 + 2;
        if (ripples[aIdx] < 4.0) ripples[aIdx] += dt;
      }
      // Advance trail ages
      for (let i = 0; i < MAX_TRAILS; i++) {
        const aIdx = i * 2;
        if (trailMeta[aIdx] < 3.0) trailMeta[aIdx] += dt;
      }

      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uScroll, smoothScroll);
      gl.uniform2f(uDragOrigin, dragOriginX, dragOriginY);
      gl.uniform2f(uDragPos, dragPosX, dragPosY);
      gl.uniform1f(uDragStrength, dragStrength);
      gl.uniform2f(uMouse, mouseX, mouseY);
      gl.uniform1f(uMouseActive, mouseActive);
      gl.uniform4fv(uRipples, ripples);
      gl.uniform4fv(uTrails, trails);
      gl.uniform2fv(uTrailMeta, trailMeta);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    // Draw first frame immediately so there is zero blank flash
    raf = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVis);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        // Instant CSS fallback matching the uploaded molten amber gradient before WebGL boots
        backgroundColor: "#000000",
        backgroundImage:
          "radial-gradient(ellipse 30% 34% at 41% 56%, rgba(255,247,220,0.92) 0%, rgba(255,154,32,0.72) 26%, rgba(146,34,0,0.34) 56%, transparent 78%), radial-gradient(ellipse 34% 38% at 10% 18%, rgba(255,188,78,0.78) 0%, rgba(196,58,4,0.44) 44%, transparent 76%), radial-gradient(ellipse 46% 30% at 76% 36%, rgba(241,98,2,0.68) 0%, rgba(118,24,0,0.42) 48%, transparent 74%), radial-gradient(ellipse 52% 34% at 62% 14%, rgba(148,34,0,0.52) 0%, transparent 72%), radial-gradient(ellipse 48% 52% at 76% 78%, rgba(0,0,0,0.99) 0%, transparent 70%)",
      }}
    >
      {!fallback && (
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
        />
      )}
    </div>
  );
}
