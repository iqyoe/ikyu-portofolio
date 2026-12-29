'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type SectionFloaterProps = { variant: 'database' | 'network' | 'cube' | 'beacon'; label: string; side: 'left' | 'right' };

export default function SectionFloater({ variant, label, side }: SectionFloaterProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 5);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    host.appendChild(renderer.domElement);
    const group = new THREE.Group();
    scene.add(group);
    const material = new THREE.MeshStandardMaterial({ color: '#34d399', emissive: '#087f5b', emissiveIntensity: 1.6, metalness: 0.35, roughness: 0.3 });
    const green = new THREE.MeshStandardMaterial({ color: '#6ee7b7', emissive: '#087f5b', emissiveIntensity: 1.6, metalness: 0.25, roughness: 0.28 });
    const addNode = (position: THREE.Vector3) => { const node = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), green); node.position.copy(position); group.add(node); return node; };

    if (variant === 'database') {
      for (const y of [-0.38, 0, 0.38]) { const disk = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.2, 24), material); disk.position.y = y; group.add(disk); }
    } else if (variant === 'network') {
      const points = [new THREE.Vector3(-0.65, 0.35, 0), new THREE.Vector3(0.55, 0.55, 0), new THREE.Vector3(0, -0.55, 0), new THREE.Vector3(0.85, -0.2, 0)];
      points.forEach(addNode);
      const lines = new THREE.BufferGeometry().setFromPoints([points[0], points[1], points[1], points[2], points[2], points[0], points[2], points[3]]);
      group.add(new THREE.LineSegments(lines, new THREE.LineBasicMaterial({ color: '#34d399', transparent: true, opacity: 0.9 })));
    } else if (variant === 'cube') {
      const monitor = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.86, 0.16), material);
      monitor.position.y = 0.28;
      group.add(monitor);
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.08, 0.58), new THREE.MeshStandardMaterial({ color: '#a7f3d0', emissive: '#087f5b', emissiveIntensity: 2, roughness: 0.22 }));
      screen.position.set(0, 0.28, 0.1);
      group.add(screen);
      const stand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48, 0.14), material);
      stand.position.y = -0.28;
      group.add(stand);
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.1, 0.35), green);
      base.position.y = -0.5;
      group.add(base);
    } else {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.1, 1.15), material);
      cap.rotation.y = Math.PI / 4;
      cap.position.y = 0.28;
      group.add(cap);
      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.42, 16), green);
      crown.position.y = 0.02;
      group.add(crown);
      const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 8), green);
      // Start at the right-hand corner of the rotated square and drop straight down.
      tassel.position.set(0.72, -0.02, 0.12);
      group.add(tassel);
      const tasselEnd = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), green);
      tasselEnd.position.set(0.72, -0.42, 0.12);
      group.add(tasselEnd);
    }
    scene.add(new THREE.AmbientLight('#b7f7dc', 1.8));
    const light = new THREE.PointLight('#34d399', 6, 6);
    light.position.set(2, 2, 3);
    scene.add(light);
    const resize = () => { const width = host.clientWidth || 96; const height = host.clientHeight || 96; camera.aspect = width / height; camera.updateProjectionMatrix(); renderer.setSize(width, height, false); };
    resize();
    let frame = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = (time: number) => { group.rotation.y = time * 0.00045; group.rotation.x = Math.sin(time * 0.0006) * 0.12; group.position.y = Math.sin(time * 0.0011) * 0.08; renderer.render(scene, camera); frame = requestAnimationFrame(animate); };
    if (reduceMotion) renderer.render(scene, camera); else frame = requestAnimationFrame(animate);
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); renderer.dispose(); host.removeChild(renderer.domElement); scene.traverse((object) => { if (object instanceof THREE.Mesh) { object.geometry.dispose(); if (Array.isArray(object.material)) object.material.forEach((item) => item.dispose()); else object.material.dispose(); } }); };
  }, [variant]);

  return <div ref={hostRef} className="section-floater" aria-hidden="true" data-label={label} data-side={side} data-variant={variant} />;
}
