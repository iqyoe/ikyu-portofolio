'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

type Props = { showKart?: boolean; onKartLoadError?: () => void };
const TRACK_LENGTH = 80;
const ROAD_WIDTH = 8;
const CURB_WIDTH = 0.8;
const SEGMENTS = 64;
const BARRIER_HEIGHT = 1.2;
const CAMERA_FOV = 58;
const CAMERA_HEIGHT = 1;
const CAMERA_LOOK_AHEAD = 10;
const CAMERA_SPEED = 2.5;
const CAMERA_NEAR = 0.1;
const CAMERA_FAR = 120;
const MAX_YAW = THREE.MathUtils.degToRad(12);
const MAX_PITCH = THREE.MathUtils.degToRad(6);
const CURB_BLOCK_LENGTH = 1.15;
const CHEVRON_Y = 7.2;
const CHEVRON_BAR_LENGTH = 1.8;
const CHEVRON_COUNT = 10;

function isRoadPackPart(object: THREE.Object3D) {
  let current: THREE.Object3D | null = object;
  while (current) {
    if (/^(StraightRoad|Barrier)/.test(current.name)) return true;
    current = current.parent;
  }
  return false;
}

function strip(curve: THREE.CatmullRomCurve3, width: number, y = 0) {
  const positions = new Float32Array((SEGMENTS + 1) * 6);
  const uvs = new Float32Array((SEGMENTS + 1) * 4);
  const indices: number[] = [];
  const p = new THREE.Vector3();
  const t = new THREE.Vector3();
  for (let i = 0; i <= SEGMENTS; i += 1) {
    const u = i / SEGMENTS;
    curve.getPointAt(u, p); curve.getTangentAt(u, t).normalize();
    const side = new THREE.Vector3(-t.z, 0, t.x).normalize();
    const left = p.clone().addScaledVector(side, width / 2); const right = p.clone().addScaledVector(side, -width / 2);
    left.y += y; right.y += y;
    positions.set([left.x, left.y, left.z, right.x, right.y, right.z], i * 6);
    uvs.set([0, u * 8, 1, u * 8], i * 4);
    if (i < SEGMENTS) { const n = i * 2; indices.push(n, n + 1, n + 2, n + 1, n + 3, n + 2); }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  return geometry;
}

function sample(curve: THREE.CatmullRomCurve3, u: number, lateral = 0, y = 0) {
  const p = curve.getPointAt(THREE.MathUtils.clamp(u, 0, 1));
  const t = curve.getTangentAt(THREE.MathUtils.clamp(u, 0, 1)).normalize();
  const side = new THREE.Vector3(-t.z, 0, t.x).normalize();
  p.addScaledVector(side, lateral); p.y += y;
  return { p, t, side, angle: Math.atan2(t.x, t.z) };
}

export default function SojiHeroScene({ showKart = false, onKartLoadError }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const kartRef = useRef<THREE.Object3D | null>(null);
  const loadKartRef = useRef<(() => void) | null>(null);
  const kartRequestedRef = useRef(false);
  const showKartRef = useRef(showKart);
  const onErrorRef = useRef(onKartLoadError);

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const scene = new THREE.Scene(); scene.background = new THREE.Color('#07111f'); scene.fog = new THREE.FogExp2(0x07111f, 0.018);
    const skyMaterial = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      vertexShader: 'varying vec3 vWorldPosition;void main(){vWorldPosition=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 vWorldPosition;void main(){float h=clamp(normalize(vWorldPosition).y*.5+.5,0.,1.);vec3 horizon=vec3(.055,.12,.18);vec3 zenith=vec3(.008,.025,.07);vec3 color=mix(horizon,zenith,smoothstep(.28,.92,h));gl_FragColor=vec4(color,1.);}',
    });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 16), skyMaterial); sky.renderOrder = -10; scene.add(sky);
    const land = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), new THREE.MeshStandardMaterial({ color: 0x0b1521, roughness: 0.98, metalness: 0 }));
    land.rotation.x = -Math.PI / 2; land.position.set(0, -0.14, -20); scene.add(land);
    const camera = new THREE.PerspectiveCamera(CAMERA_FOV, 1, CAMERA_NEAR, CAMERA_FAR);
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' }); } catch { canvas.classList.add('brand-hero-scene-fallback'); return () => undefined; }
    renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 14), new THREE.Vector3(0, 0, 4), new THREE.Vector3(0, 0, -8),
      new THREE.Vector3(2, 0, -18), new THREE.Vector3(8, 0, -27), new THREE.Vector3(17, 0, -34),
      new THREE.Vector3(18, 0, -54), new THREE.Vector3(8, 0, -72), new THREE.Vector3(-14, 0, -72),
      new THREE.Vector3(-24, 0, -52), new THREE.Vector3(-22, 0, -30), new THREE.Vector3(-12, 0, -10),
    ], true, 'centripetal', 0.5);
    const loopLength = curve.getLength() || TRACK_LENGTH;
    const track = new THREE.Group(); scene.add(track);
    scene.add(new THREE.HemisphereLight(0x9bb8d8, 0x080b12, 0.72));
    const key = new THREE.DirectionalLight(0xffe1bf, 1.8); key.position.set(-8, 10, 8); scene.add(key);
    const red = new THREE.PointLight(0xff3158, 3, 18, 2); red.position.set(-7, 3, -9); scene.add(red);
    const cyan = new THREE.PointLight(0x5df4ff, 3, 18, 2); cyan.position.set(7, 3, -14); scene.add(cyan);
    track.add(new THREE.Mesh(strip(curve, ROAD_WIDTH + 2.4, -0.04), new THREE.MeshStandardMaterial({ color: 0x222a30, roughness: 0.78, metalness: 0.05 })));
    track.add(new THREE.Mesh(strip(curve, ROAD_WIDTH), new THREE.MeshStandardMaterial({ color: 0x171a1f, roughness: 0.82, metalness: 0.05 })));

    const curbGeometry = new THREE.BoxGeometry(CURB_WIDTH, 0.11, CURB_BLOCK_LENGTH * 0.84);
    const curbMaterials = [0xc9253d, 0xd8dce0, 0x234e78].map((color) => new THREE.MeshStandardMaterial({ color, roughness: 0.62 }));
    const curbEntries = [[], [], []] as { side: number; u: number }[][];
    const curbCount = Math.max(24, Math.floor(curve.getLength() / CURB_BLOCK_LENGTH));
    for (let i = 0; i < curbCount; i += 1) for (const side of [-1, 1]) curbEntries[i % 3].push({ side, u: (i + 0.5) / curbCount });
    curbEntries.forEach((entries, materialIndex) => { const mesh = new THREE.InstancedMesh(curbGeometry, curbMaterials[materialIndex], entries.length); const matrix = new THREE.Matrix4(); entries.forEach((entry, i) => { const s = sample(curve, entry.u, entry.side * (ROAD_WIDTH / 2 + CURB_WIDTH / 2), 0.06); matrix.compose(s.p, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.angle), new THREE.Vector3(1, 1, 1)); mesh.setMatrixAt(i, matrix); }); mesh.instanceMatrix.needsUpdate = true; track.add(mesh); });

    const barrierGeometry = new THREE.BoxGeometry(0.34, BARRIER_HEIGHT, 3.8);
    for (const side of [-1, 1]) {
      const barrier = new THREE.InstancedMesh(barrierGeometry, new THREE.MeshStandardMaterial({ color: 0x222a30, roughness: 0.78 }), 14);
      const rail = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.06, 3.8), new THREE.MeshStandardMaterial({ color: 0x6d7b84, roughness: 0.32, metalness: 0.85 }), 14); const matrix = new THREE.Matrix4();
      for (let i = 0; i < 14; i += 1) { const s = sample(curve, 0.05 + i * 0.064, side * (ROAD_WIDTH / 2 + 1.05), BARRIER_HEIGHT / 2); matrix.compose(s.p, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.angle), new THREE.Vector3(1, 1, 1)); barrier.setMatrixAt(i, matrix); s.p.y += BARRIER_HEIGHT / 2 + 0.02; matrix.compose(s.p, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.angle), new THREE.Vector3(1, 1, 1)); rail.setMatrixAt(i, matrix); }
      barrier.instanceMatrix.needsUpdate = true; rail.instanceMatrix.needsUpdate = true; track.add(barrier, rail);
    }

    const wallLightGeometry = new THREE.BoxGeometry(0.08, 0.1, 3.1);
    const wallLightColors = [[0xff3158, 0xffad4d], [0x5df4ff, 0x4d8dff]];
    for (const [sideIndex, side] of [-1, 1].entries()) {
      for (const [colorIndex, color] of wallLightColors[sideIndex].entries()) {
        const lights = new THREE.InstancedMesh(wallLightGeometry, new THREE.MeshBasicMaterial({ color }), 7);
        const matrix = new THREE.Matrix4();
        for (let i = 0; i < 7; i += 1) { const s = sample(curve, 0.04 + (i * 2 + colorIndex) * 0.045, side * (ROAD_WIDTH / 2 + 1.05), BARRIER_HEIGHT + 0.08); matrix.compose(s.p, new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), s.angle), new THREE.Vector3(1, 1, 1)); lights.setMatrixAt(i, matrix); }
        lights.instanceMatrix.needsUpdate = true; track.add(lights);
      }
    }

    const chevronGeometry = new THREE.BoxGeometry(0.16, 0.16, CHEVRON_BAR_LENGTH);
    const chevronMaterials = [
      new THREE.MeshBasicMaterial({ color: 0xffad4d, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false }),
      new THREE.MeshBasicMaterial({ color: 0x5df4ff, transparent: true, opacity: 0.98, blending: THREE.AdditiveBlending, depthWrite: false }),
    ];
    const chevrons = chevronMaterials.map((material) => new THREE.InstancedMesh(chevronGeometry, material, CHEVRON_COUNT));
    const matrix = new THREE.Matrix4(); const forward = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < CHEVRON_COUNT; i += 1) {
      const s = sample(curve, 0.1 + i * 0.09, 0, CHEVRON_Y); const tip = s.p.clone().addScaledVector(s.t, 1.05); const back = s.p.clone().addScaledVector(s.t, -0.55); const upper = back.clone().addScaledVector(up, 0.78); const lower = back.clone().addScaledVector(up, -0.78);
      for (const [barIndex, end] of [upper, lower].entries()) { forward.subVectors(tip, end); const length = forward.length(); const midpoint = end.clone().add(tip).multiplyScalar(0.5); const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), forward.normalize()); matrix.compose(midpoint, quaternion, new THREE.Vector3(1, 1, length / CHEVRON_BAR_LENGTH)); chevrons[i % 2].setMatrixAt(Math.floor(i / 2) * 2 + barIndex, matrix); }
    }
    chevrons.forEach((mesh) => { mesh.instanceMatrix.needsUpdate = true; track.add(mesh); });
    const mistMaterial = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { elapsed: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec2 vUv;uniform float elapsed;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}void main(){float n=h(floor((vUv+vec2(elapsed*.004,0.))*vec2(18.,5.)));float e=smoothstep(0.,.2,vUv.y)*(1.-smoothstep(.78,1.,vUv.y));gl_FragColor=vec4(mix(vec3(.15,.2,.34),vec3(.1,.42,.5),vUv.x),smoothstep(.35,.8,n)*e*.18);}' });
    const mist = new THREE.Mesh(new THREE.PlaneGeometry(80, 20), mistMaterial); mist.position.set(0, 7, -24); scene.add(mist);
    let disposed = false; let frame = 0; let last = 0; let lastRender = -Infinity; let visible = true; let progress = 0.08; let targetX = 0; let targetY = 0; let lookX = 0; let lookY = 0;
    new GLTFLoader().load('/models/hero/road-pack.glb', (gltf) => {
      if (disposed) return;
      const roadPack = gltf.scene;
      roadPack.traverse((object) => { object.visible = !(object instanceof THREE.Mesh) || isRoadPackPart(object); });
      roadPack.scale.setScalar(0.01);
      roadPack.rotation.y = Math.PI / 2;
      roadPack.position.set(0, -0.08, -4);
      track.add(roadPack);
    });
    const kartStart = sample(curve, 0.36, 0, 0.02);
    const loadKart = () => {
      if (kartRequestedRef.current || disposed) return;
      kartRequestedRef.current = true;
      new GLTFLoader().load('/models/hero/go-kart.glb', (gltf) => {
        if (disposed) return;
        const kart = gltf.scene;
        const bounds = new THREE.Box3().setFromObject(kart);
        const size = bounds.getSize(new THREE.Vector3());
        kart.scale.setScalar(0.9 / Math.max(size.y, 0.001));
        kart.position.copy(kartStart.p);
        kart.position.y += 0.02;
        kart.rotation.y = kartStart.angle;
        kart.visible = showKartRef.current;
        track.add(kart);
        kartRef.current = kart;
      }, undefined, () => onErrorRef.current?.());
    };
    loadKartRef.current = loadKart;
    if (showKartRef.current) loadKart();
    const resize = () => { const rect = canvas.getBoundingClientRect(); if (!rect.width || !rect.height) return; renderer.setPixelRatio(Math.min(window.devicePixelRatio, rect.width < 640 ? 1.25 : 1.5)); renderer.setSize(rect.width, rect.height, false); camera.aspect = rect.width / rect.height; camera.updateProjectionMatrix(); }; const observer = new ResizeObserver(resize); observer.observe(canvas);
    const parent = canvas.parentElement; const move = (event: PointerEvent) => { if (reduced.matches) return; const rect = (parent ?? canvas).getBoundingClientRect(); targetX = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1) * MAX_YAW; targetY = THREE.MathUtils.clamp(((event.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1) * MAX_PITCH; }; const leave = () => { targetX = 0; targetY = 0; }; parent?.addEventListener('pointermove', move, { passive: true }); parent?.addEventListener('pointerleave', leave, { passive: true });
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.01 }); visibility.observe(canvas);
    let reducedRendered = false;
    const animate = (time: number) => {
      if (disposed) return;
      frame = 0;
      if (!reduced.matches) frame = requestAnimationFrame(animate);
      if (!visible || (!reduced.matches && time - lastRender < 16)) return;
      if (reduced.matches && reducedRendered) return;
      const delta = Math.min((time - last) / 1000, 0.05);
      last = time;
      lastRender = time;
      if (!reduced.matches) progress = (progress + delta * CAMERA_SPEED / loopLength) % 1;
      const current = sample(curve, progress);
      const look = sample(curve, (progress + CAMERA_LOOK_AHEAD / loopLength) % 1);
      lookX += (targetX - lookX) * 0.08;
      lookY += (targetY - lookY) * 0.08;
      camera.position.copy(current.p);
      camera.position.y += CAMERA_HEIGHT;
      look.p.addScaledVector(current.side, Math.sin(lookX) * 2.2);
      look.p.y += 0.7 + Math.sin(lookY) * 1.2;
      camera.lookAt(look.p);
      mistMaterial.uniforms.elapsed.value += reduced.matches ? 0 : delta;
      renderer.render(scene, camera);
      reducedRendered = reduced.matches;
    };
    const onMotionChange = () => { reducedRendered = false; if (!frame) frame = requestAnimationFrame(animate); };
    reduced.addEventListener('change', onMotionChange);
    resize(); frame = requestAnimationFrame(animate);
    return () => { disposed = true; loadKartRef.current = null; reduced.removeEventListener('change', onMotionChange); if (frame) cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); parent?.removeEventListener('pointermove', move); parent?.removeEventListener('pointerleave', leave); kartRef.current = null; scene.traverse((object) => { if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.InstancedMesh) { object.geometry.dispose(); const materials = Array.isArray(object.material) ? object.material : [object.material]; materials.forEach((material) => material.dispose()); } }); renderer.dispose(); };
  }, []);
  useEffect(() => {
    showKartRef.current = showKart;
    onErrorRef.current = onKartLoadError;
    if (showKart) loadKartRef.current?.();
    if (kartRef.current) kartRef.current.visible = showKart;
  }, [showKart, onKartLoadError]);
  return <canvas ref={canvasRef} className="brand-hero-scene" aria-hidden="true" />;
}
