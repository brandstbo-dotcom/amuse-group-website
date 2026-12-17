"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLOBAL_HUBS, type GlobalHub } from "@/lib/data";

interface GlobalSourcingGlobe3DProps {
  activeHub: GlobalHub;
  onSelectHub: (hub: GlobalHub) => void;
}

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

/**
 * Generates an heirloom carved smoked-walnut & gold-inlaid architectural globe texture
 * with latitude/longitude graticules and stylized gold-etched world landmass silhouettes.
 */
function createWoodGlobeTexture(): THREE.CanvasTexture {
  const w = 1024;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Deep smoked walnut ocean base
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#140b06");
  grad.addColorStop(0.5, "#23140b");
  grad.addColorStop(1, "#120905");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Fine organic wood-grain horizontal striations
  for (let y = 0; y < h; y += 2) {
    const alpha = 0.035 + 0.025 * Math.sin(y * 0.14) * Math.cos(y * 0.037);
    ctx.fillStyle = `rgba(184, 138, 86, ${alpha.toFixed(3)})`;
    ctx.fillRect(0, y, w, 1);
  }

  // Brass cartographic graticule lines
  ctx.strokeStyle = "rgba(212, 161, 75, 0.22)";
  ctx.lineWidth = 1;
  for (let lng = -180; lng <= 180; lng += 15) {
    const x = ((lng + 180) / 360) * w;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * h;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Equator emphasis
  ctx.strokeStyle = "rgba(232, 190, 114, 0.45)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();

  // Simplified stylized continent polygons (inlaid honey oak & burnished brass)
  const continents: [number, number][][] = [
    // Europe
    [[-9, 37], [-9, 43], [-1, 43], [-4, 48], [2, 51], [10, 54], [12, 58], [22, 60], [30, 68], [42, 66], [48, 56], [42, 46], [30, 46], [26, 41], [23, 37], [16, 40], [12, 45], [8, 44], [3, 42], [-2, 36]],
    // UK
    [[-5, 50], [-6, 55], [-2, 58], [1, 56], [2, 51]],
    // Africa & Arabian bridge
    [[-16, 15], [-17, 21], [-10, 32], [-5, 36], [10, 37], [12, 33], [20, 32], [32, 31], [38, 22], [43, 12], [51, 11], [42, 0], [40, -14], [34, -25], [26, -33], [18, -34], [14, -20], [10, -4], [8, 4], [-4, 5], [-12, 8]],
    // Arabian Peninsula & Middle East
    [[27, 41], [36, 42], [44, 40], [50, 30], [56, 26], [59, 22], [54, 16], [44, 13], [39, 21], [35, 29], [36, 36], [27, 36]],
    // Asia & India & SE Asia
    [[42, 46], [48, 56], [62, 68], [95, 72], [135, 68], [160, 60], [142, 52], [136, 43], [128, 35], [122, 40], [120, 31], [121, 24], [114, 22], [108, 20], [109, 12], [104, 10], [100, 14], [102, 4], [104, 1], [100, 6], [98, 16], [92, 22], [88, 22], [85, 19], [80, 12], [77, 8], [73, 18], [69, 22], [66, 25], [58, 25], [50, 30], [44, 40]],
    // Japan
    [[130, 32], [135, 34], [140, 36], [144, 44], [140, 42], [136, 36], [130, 34]],
    // Maritime SE Asia / Indonesia
    [[96, 5], [105, -6], [116, -8], [119, -4], [108, 1]],
    [[110, 1], [118, 5], [118, -3], [111, -3]],
    // Australia
    [[114, -22], [122, -16], [132, -12], [142, -11], [150, -22], [152, -32], [146, -38], [136, -35], [128, -32], [115, -34]],
    // North America
    [[-164, 60], [-140, 70], [-100, 70], [-82, 62], [-66, 58], [-60, 46], [-72, 40], [-80, 32], [-81, 25], [-86, 30], [-96, 26], [-96, 19], [-88, 21], [-83, 10], [-78, 8], [-84, 10], [-96, 15], [-106, 22], [-116, 32], [-124, 42], [-126, 52], [-140, 59]],
    // South America
    [[-78, 9], [-72, 11], [-62, 10], [-50, 2], [-36, -6], [-38, -16], [-46, -24], [-54, -34], [-66, -44], [-68, -55], [-74, -50], [-72, -34], [-71, -18], [-80, -6], [-78, 2]],
    // Greenland
    [[-50, 62], [-42, 60], [-22, 72], [-28, 81], [-52, 80], [-58, 70]],
  ];

  const landGrad = ctx.createLinearGradient(0, 0, w, h);
  landGrad.addColorStop(0, "rgba(184, 138, 86, 0.72)");
  landGrad.addColorStop(0.5, "rgba(218, 168, 84, 0.82)");
  landGrad.addColorStop(1, "rgba(154, 108, 52, 0.74)");

  ctx.fillStyle = landGrad;
  ctx.strokeStyle = "rgba(247, 220, 160, 0.65)";
  ctx.lineWidth = 1.4;

  for (const poly of continents) {
    ctx.beginPath();
    poly.forEach(([lng, lat], i) => {
      const x = ((lng + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

export function GlobalSourcingGlobe3D({ activeHub }: GlobalSourcingGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const focusRef = useRef<((hub: GlobalHub) => void) | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    focusRef.current?.(activeHub);
  }, [activeHub]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const initW = Math.max(240, container.clientWidth || 340);
    const initH = Math.max(300, container.clientHeight || 380);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH, false);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      initW < 420 ? 39 : 34,
      initW / initH,
      0.1,
      40
    );
    camera.position.set(0, 0.2, 6.25);

    scene.add(new THREE.AmbientLight(0xffe6bf, 0.9));
    const key = new THREE.DirectionalLight(0xfff1d6, 2.0);
    key.position.set(4, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xd4a14b, 1.3);
    rim.position.set(-4, -2, -4);
    scene.add(rim);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const R = 1.56;
    const globeTex = createWoodGlobeTexture();
    const bumpTex = new THREE.TextureLoader().load("/textures/wood-bump.webp");
    bumpTex.wrapS = THREE.RepeatWrapping;
    bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(2, 1);

    const sphereGeo = new THREE.SphereGeometry(R, 64, 48);
    const sphereMat = new THREE.MeshStandardMaterial({
      map: globeTex,
      bumpMap: bumpTex,
      bumpScale: 0.015,
      roughness: 0.44,
      metalness: 0.26,
    });
    globeGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Outer antique brass armillary meridian rings (stationary tilt)
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xdcb05c, roughness: 0.26, metalness: 0.9 });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(R + 0.16, 0.018, 12, 96), brassMat);
    ring1.rotation.y = Math.PI / 6;
    ring1.rotation.x = 0.22;
    scene.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(R + 0.26, 0.009, 10, 96), brassMat);
    ring2.rotation.x = Math.PI / 2 - 0.18;
    scene.add(ring2);

    // Pins & glowing trade arcs from India HQ to every global sourcing hub
    const india = GLOBAL_HUBS[0];
    const indiaVec = latLngToVec3(india.lat, india.lng, R + 0.02);

    const pinMeshes = new Map<string, THREE.Mesh>();
    const pulseRings = new Map<string, THREE.Mesh>();
    const travelers: { mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; speed: number; offset: number }[] = [];

    const pinGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const ringGeo = new THREE.RingGeometry(0.068, 0.095, 28);
    const travGeo = new THREE.SphereGeometry(0.032, 12, 12);
    const travMat = new THREE.MeshBasicMaterial({ color: 0xfff3cf });

    GLOBAL_HUBS.forEach((hub, idx) => {
      const pos = latLngToVec3(hub.lat, hub.lng, R + 0.02);
      const isIndia = hub.id === "india";
      const pMat = new THREE.MeshStandardMaterial({
        color: isIndia ? 0xfff0c2 : 0xe8be72,
        emissive: 0xffb84d,
        emissiveIntensity: isIndia ? 2.2 : 1.0,
        roughness: 0.2,
      });
      const pin = new THREE.Mesh(pinGeo, pMat);
      pin.position.copy(pos);
      if (isIndia) pin.scale.setScalar(1.35);
      globeGroup.add(pin);
      pinMeshes.set(hub.id, pin);

      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xf4cf84,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: isIndia ? 0.85 : 0.4,
      });
      const halo = new THREE.Mesh(ringGeo, haloMat);
      halo.position.copy(pos.clone().multiplyScalar(1.01));
      halo.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(halo);
      pulseRings.set(hub.id, halo);

      if (!isIndia) {
        const mid = indiaVec.clone().add(pos).multiplyScalar(0.5);
        const dist = indiaVec.distanceTo(pos);
        mid.normalize().multiplyScalar(R + 0.26 + dist * 0.28);
        const curve = new THREE.QuadraticBezierCurve3(indiaVec, mid, pos);
        const pts = curve.getPoints(48);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
        const lineMat = new THREE.LineBasicMaterial({
          color: 0xe8be72,
          transparent: true,
          opacity: 0.62,
        });
        globeGroup.add(new THREE.Line(lineGeo, lineMat));

        const trav = new THREE.Mesh(travGeo, travMat);
        globeGroup.add(trav);
        travelers.push({ mesh: trav, curve, speed: 0.22 + (idx % 3) * 0.05, offset: idx * 0.14 });
      }
    });

    // Compute globe rotation to face a given (lat, lng) toward camera (+Z)
    const targetAnglesFor = (lat: number, lng: number) => {
      const rotY = ((-lng - 90) * Math.PI) / 180;
      const rotX = (lat * Math.PI) / 180 * 0.72;
      return { rotX, rotY };
    };

    const initial = targetAnglesFor(activeHub.lat, activeHub.lng);
    let targetY = initial.rotY;
    let targetX = initial.rotX;
    let curY = targetY;
    let curX = targetX;
    let activeId = activeHub.id;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    focusRef.current = (hub: GlobalHub) => {
      activeId = hub.id;
      const { rotX, rotY } = targetAnglesFor(hub.lat, hub.lng);
      // Shortest angular path around Y
      const diff = Math.atan2(Math.sin(rotY - curY), Math.cos(rotY - curY));
      targetY = curY + diff;
      targetX = rotX;
    };

    const dom = renderer.domElement;
    dom.style.cursor = "grab";
    dom.style.touchAction = "pan-y";

    const onDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.style.cursor = "grabbing";
      dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!isDragging) return;
      targetY += (e.clientX - lastX) * 0.008;
      targetX = Math.max(-0.9, Math.min(0.9, targetX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
      dom.style.cursor = "grab";
    };

    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);

    const ro = new ResizeObserver((entries) => {
      const { width, height } = entries[0].contentRect;
      if (width < 10 || height < 10) return;
      camera.fov = width < 420 ? 39 : 34;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver((entries) => {
      inView = entries[0]?.isIntersecting ?? true;
    });
    io.observe(container);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      if (!inView) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      curY += (targetY - curY) * Math.min(1, dt * 4.5);
      curX += (targetX - curX) * Math.min(1, dt * 4.5);
      globeGroup.rotation.y = curY;
      globeGroup.rotation.x = curX;

      if (!prefersReduced) {
        ring2.rotation.z = t * 0.08;
        travelers.forEach((tr) => {
          const u = (t * tr.speed + tr.offset) % 1;
          tr.mesh.position.copy(tr.curve.getPoint(u));
        });
        pulseRings.forEach((halo, id) => {
          const isSel = id === activeId;
          const pulse = isSel ? 1.2 + Math.sin(t * 3.4) * 0.42 : 1.0 + Math.sin(t * 1.8) * 0.14;
          halo.scale.setScalar(pulse);
          (halo.material as THREE.MeshBasicMaterial).opacity = isSel ? 0.92 : 0.35;
        });
        pinMeshes.forEach((pin, id) => {
          const isSel = id === activeId;
          (pin.material as THREE.MeshStandardMaterial).emissiveIntensity = isSel ? 2.8 : id === "india" ? 1.8 : 0.85;
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      focusRef.current = null;
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      globeTex.dispose();
      bumpTex.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      brassMat.dispose();
      pinGeo.dispose();
      ringGeo.dispose();
      travGeo.dispose();
      travMat.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative h-[340px] w-full min-w-0 overflow-hidden sm:h-[420px] lg:h-[480px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(212,161,75,0.22) 0%, rgba(74,47,28,0.08) 44%, transparent 72%)",
        }}
      />
      <div
        ref={mountRef}
        data-no-bg-stretch="true"
        className="relative z-10 h-full w-full"
        aria-label={`Interactive 3D global sourcing globe focused on ${activeHub.country}`}
      >
        {webglFailed && (
          <div className="flex h-full items-center justify-center text-sm text-[#dfd0b8]">
            Global sourcing network spanning India, China, Italy, Spain, Greece, Turkey, Oman, and Malaysia.
          </div>
        )}
      </div>
    </div>
  );
}
