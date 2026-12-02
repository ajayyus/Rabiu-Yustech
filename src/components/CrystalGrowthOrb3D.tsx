import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { detectWebGL } from '../utils/webglDetect';

export function CrystalGrowthOrb3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const glInfo = useMemo(() => detectWebGL(), []);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !glInfo.shouldRender3D || reducedMotion || contextLost) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 360;

    const renderer = new THREE.WebGLRenderer({
      antialias: !glInfo.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(glInfo.maxDpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const handleLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(40, width / Math.max(height, 1), 0.1, 40);
    camera.position.set(0, 0, 5.5);

    const hemi = new THREE.HemisphereLight(0x9b6bff, 0x120d1a, 0.85);
    const keyLight = new THREE.DirectionalLight(0xf3eff9, 2.2);
    keyLight.position.set(4, 5, 4);
    const rimLight = new THREE.DirectionalLight(0xb9f34c, 1.5);
    rimLight.position.set(-4, -3, 2);
    scene.add(hemi, keyLight, rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const shape = new THREE.Shape();
    shape.moveTo(-1.0, -0.95);
    shape.lineTo(-0.35, -0.95);
    shape.lineTo(0.05, 0.15);
    shape.lineTo(0.45, -0.95);
    shape.lineTo(1.05, -0.95);
    shape.lineTo(0.32, 1.05);
    shape.lineTo(-0.32, 1.05);
    shape.closePath();

    const prismGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.06,
      bevelSegments: 2,
      curveSegments: 8,
    });
    prismGeo.center();

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xa78bfa,
      metalness: 0.14,
      roughness: 0.09,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
      iridescence: 0.85,
      iridescenceIOR: 1.4,
      transparent: true,
      opacity: glInfo.isSoftwareGl ? 0.72 : 0.88,
      ior: 1.6,
      reflectivity: 0.95,
      envMapIntensity: 1.55,
    });
    const prismMesh = new THREE.Mesh(prismGeo, crystalMat);
    rootGroup.add(prismMesh);

    const coreGeo = new THREE.OctahedronGeometry(0.42, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xb9f34c,
      emissive: 0x9b6bff,
      emissiveIntensity: 0.95,
      metalness: 0.8,
      roughness: 0.18,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.position.set(0, 0.18, 0);
    rootGroup.add(coreMesh);

    const ring1Geo = new THREE.TorusGeometry(1.78, 0.022, 10, 56);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: 0xb9f34c,
      metalness: 0.9,
      roughness: 0.18,
      envMapIntensity: 1.4,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI / 3, 0, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.08, 0.015, 10, 56);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: 0x9b6bff,
      emissive: 0x9b6bff,
      emissiveIntensity: 0.45,
      metalness: 0.82,
      roughness: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI / 4, Math.PI / 4, 0);
    rootGroup.add(ring2);

    const satGeo = new THREE.IcosahedronGeometry(0.075, 0);
    const sat1Mat = new THREE.MeshStandardMaterial({
      color: 0xb9f34c,
      emissive: 0xb9f34c,
      emissiveIntensity: 0.85,
    });
    const sat1 = new THREE.Mesh(satGeo, sat1Mat);
    sat1.position.set(1.78, 0, 0);
    ring1.add(sat1);

    const sat2Mat = new THREE.MeshStandardMaterial({
      color: 0xd6c6f0,
      emissive: 0x9b6bff,
      emissiveIntensity: 0.9,
    });
    const sat2 = new THREE.Mesh(satGeo, sat2Mat);
    sat2.position.set(-2.08, 0, 0);
    ring2.add(sat2);

    if (!glInfo.isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointer = { nx: 0, ny: 0, active: false };
    let cachedRect: { left: number; top: number; width: number; height: number } | null = null;

    const handlePointerEnter = () => {
      const r = container.getBoundingClientRect();
      cachedRect = { left: r.left, top: r.top, width: r.width, height: r.height };
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (!cachedRect) {
        const r = container.getBoundingClientRect();
        cachedRect = { left: r.left, top: r.top, width: r.width, height: r.height };
      }
      pointer.nx = ((e.clientX - cachedRect.left) / Math.max(cachedRect.width, 1) - 0.5) * 2;
      pointer.ny = ((e.clientY - cachedRect.top) / Math.max(cachedRect.height, 1) - 0.5) * 2;
      pointer.active = true;
    };
    const handlePointerLeave = () => {
      pointer.active = false;
      cachedRect = null;
    };
    container.addEventListener('pointerenter', handlePointerEnter, { passive: true });
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      cachedRect = null;
      const w = entry.contentRect.width || 440;
      const h = entry.contentRect.height || 360;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    let isTabVisible = !document.hidden;
    let frameId = 0;
    let disposed = false;

    const clock = new THREE.Clock();
    let elapsed = 0;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed || !isVisible || !isTabVisible) return;
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const scheduleNext = () => {
      if (disposed || !isVisible || !isTabVisible) return;
      if (glInfo.isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const next = Boolean(entries[0]?.isIntersecting);
        if (next && !isVisible && isTabVisible && !disposed) {
          clock.getDelta();
          scheduleNext();
        }
        isVisible = next;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible && !disposed) {
        clock.getDelta();
        scheduleNext();
      } else if (!isTabVisible) {
        cancelAnimationFrame(frameId);
        clearTimeout(frameId);
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const tick = () => {
      if (disposed || !isVisible || !isTabVisible) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      elapsed += delta;

      const targetRotY = elapsed * 0.3 + (pointer.active ? pointer.nx * 0.45 : 0);
      const targetRotX = Math.sin(elapsed * 0.4) * 0.1 + (pointer.active ? -pointer.ny * 0.25 : 0);

      rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, targetRotY, 4, delta);
      rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, targetRotX, 4, delta);
      rootGroup.position.y = Math.sin(elapsed * 1.1) * 0.09;

      coreMesh.rotation.y = -elapsed * 0.65;
      coreMesh.rotation.x = elapsed * 0.4;
      ring1.rotation.z = elapsed * 0.35;
      ring2.rotation.z = -elapsed * 0.26;

      renderer.render(scene, camera);
      scheduleNext();
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      container.removeEventListener('pointerenter', handlePointerEnter);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);

      prismGeo.dispose();
      crystalMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      sat1Mat.dispose();
      sat2Mat.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [glInfo, reducedMotion, contextLost]);

  return <div ref={containerRef} className="relative h-full w-full min-h-[220px]" />;
}
