import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { detectWebGL } from '../utils/webglDetect';

interface NodeSeed {
  baseX: number;
  baseY: number;
  baseZ: number;
  phase: number;
  speed: number;
  radius: number;
  isKey: boolean;
}

const _dummy = new THREE.Object3D();
const _color = new THREE.Color();
const _posA = new THREE.Vector3();
const _posB = new THREE.Vector3();

export function HeroNetwork3D() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const glInfo = useMemo(() => detectWebGL(), []);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !glInfo.supported || reducedMotion || contextLost) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    const renderer = new THREE.WebGLRenderer({
      antialias: !glInfo.isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(glInfo.maxDpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const handleLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x120d1a, 0.055);

    const camera = new THREE.PerspectiveCamera(48, width / Math.max(height, 1), 0.1, 60);
    camera.position.set(0, 0, 8.6);

    const ambientLight = new THREE.AmbientLight(0xd6c6f0, 0.58);
    const violetLight = new THREE.PointLight(0x9b6bff, 2.2, 24);
    violetLight.position.set(5, 4, 5);
    const signalLight = new THREE.PointLight(0xb9f34c, 1.5, 22);
    signalLight.position.set(-5, -3, 4);
    scene.add(ambientLight, violetLight, signalLight);

    // Subtle precision background nodes
    const starCount = glInfo.isMobile ? 140 : 280;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 22;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.042,
      color: 0xb5abc7,
      transparent: true,
      opacity: 0.42,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    scene.add(starPoints);

    // Network cluster group
    const networkGroup = new THREE.Group();
    networkGroup.position.set(glInfo.isMobile ? 0 : 1.15, 0.1, 0);
    scene.add(networkGroup);

    const nodeCount = glInfo.isMobile ? 48 : 96;
    const seeds: NodeSeed[] = Array.from({ length: nodeCount }, (_, idx) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      const spread = 2.4 + (idx % 5) * 0.65;
      return {
        baseX: Math.sin(phi) * Math.cos(theta) * spread * 1.45,
        baseY: Math.cos(phi) * spread * 0.92,
        baseZ: Math.sin(phi) * Math.sin(theta) * spread * 0.85,
        phase: Math.random() * Math.PI * 2,
        speed: 0.35 + Math.random() * 0.45,
        radius: idx % 7 === 0 ? 0.075 : 0.042 + (idx % 3) * 0.012,
        isKey: idx % 7 === 0,
      };
    });

    const nodeGeo = new THREE.IcosahedronGeometry(1, 1);
    const nodeMat = new THREE.MeshStandardMaterial({
      roughness: 0.22,
      metalness: 0.55,
      emissive: new THREE.Color(0x6d28d9),
      emissiveIntensity: 0.55,
    });
    const instancedNodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    instancedNodes.frustumCulled = false;

    const signalColor = new THREE.Color(0xb9f34c);
    const violetColor = new THREE.Color(0x9b6bff);
    const softColor = new THREE.Color(0xd6c6f0);

    for (let i = 0; i < nodeCount; i++) {
      _color.copy(seeds[i].isKey ? signalColor : i % 3 === 0 ? violetColor : softColor);
      instancedNodes.setColorAt(i, _color);
    }
    if (instancedNodes.instanceColor) instancedNodes.instanceColor.needsUpdate = true;
    networkGroup.add(instancedNodes);

    // Dynamic connecting edges (LineSegments)
    const maxLinks = nodeCount * 6;
    const linePositions = new Float32Array(maxLinks * 6);
    const lineColors = new Float32Array(maxLinks * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.58,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    lineSegments.frustumCulled = false;
    networkGroup.add(lineSegments);

    // Flowing data packet pulses moving across nodes
    const pulseCount = glInfo.isMobile ? 16 : 32;
    const pulsePositions = new Float32Array(pulseCount * 3);
    const pulseGeo = new THREE.BufferGeometry();
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
    const pulseMat = new THREE.PointsMaterial({
      size: 0.1,
      color: 0xb9f34c,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      depthWrite: false,
    });
    const pulsePoints = new THREE.Points(pulseGeo, pulseMat);
    pulsePoints.frustumCulled = false;
    networkGroup.add(pulsePoints);

    // Pre-compile shaders on hardware WebGL
    if (!glInfo.isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const pointer = { nx: 0, ny: 0, active: false };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      pointer.active = true;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let scrollRatio = 0;
    const handleScroll = () => {
      scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const nodeCoords = new Float32Array(nodeCount * 3);
    const clock = new THREE.Clock();
    let elapsed = 0;
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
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

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);

      if (isVisible) {
        elapsed += delta;

        // Smooth camera parallax + mouse scroll depth
        const targetCamX = pointer.active ? pointer.nx * 0.65 : 0;
        const targetCamY = (pointer.active ? -pointer.ny * 0.45 : 0) - scrollRatio * 0.65;
        const targetCamZ = 8.6 - scrollRatio * 1.15;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 3.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 3.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 3.5, delta);
        camera.lookAt(0, 0, 0);

        networkGroup.rotation.y = elapsed * 0.085 + scrollRatio * 0.45;
        networkGroup.rotation.x = Math.sin(elapsed * 0.18) * 0.09 + scrollRatio * 0.15;
        starPoints.rotation.y = -elapsed * 0.018;

        for (let i = 0; i < nodeCount; i++) {
          const s = seeds[i];
          const x = s.baseX + Math.sin(elapsed * s.speed + s.phase) * 0.24;
          const y = s.baseY + Math.cos(elapsed * s.speed * 0.8 + s.phase) * 0.2;
          const z = s.baseZ + Math.sin(elapsed * s.speed * 0.6 + s.phase) * 0.22;

          nodeCoords[i * 3] = x;
          nodeCoords[i * 3 + 1] = y;
          nodeCoords[i * 3 + 2] = z;

          const pulseScale = s.isKey ? 1 + Math.sin(elapsed * 2.6 + s.phase) * 0.22 : 1;
          _dummy.position.set(x, y, z);
          _dummy.scale.setScalar(s.radius * pulseScale);
          _dummy.updateMatrix();
          instancedNodes.setMatrixAt(i, _dummy.matrix);
        }
        instancedNodes.instanceMatrix.needsUpdate = true;

        // Update dynamic connections
        let linkCount = 0;
        const maxDist = 2.05;
        for (let i = 0; i < nodeCount && linkCount < maxLinks; i++) {
          const ax = nodeCoords[i * 3];
          const ay = nodeCoords[i * 3 + 1];
          const az = nodeCoords[i * 3 + 2];
          for (let j = i + 1; j < nodeCount && linkCount < maxLinks; j++) {
            const bx = nodeCoords[j * 3];
            const by = nodeCoords[j * 3 + 1];
            const bz = nodeCoords[j * 3 + 2];
            const dx = ax - bx;
            const dy = ay - by;
            const dz = az - bz;
            const distSq = dx * dx + dy * dy + dz * dz;
            if (distSq < maxDist * maxDist) {
              const dist = Math.sqrt(distSq);
              const strength = Math.max(0.08, 1 - dist / maxDist);
              const baseIdx = linkCount * 6;
              linePositions[baseIdx] = ax;
              linePositions[baseIdx + 1] = ay;
              linePositions[baseIdx + 2] = az;
              linePositions[baseIdx + 3] = bx;
              linePositions[baseIdx + 4] = by;
              linePositions[baseIdx + 5] = bz;

              const colA = seeds[i].isKey ? signalColor : violetColor;
              const colB = seeds[j].isKey ? signalColor : violetColor;
              lineColors[baseIdx] = colA.r * strength;
              lineColors[baseIdx + 1] = colA.g * strength;
              lineColors[baseIdx + 2] = colA.b * strength;
              lineColors[baseIdx + 3] = colB.r * strength;
              lineColors[baseIdx + 4] = colB.g * strength;
              lineColors[baseIdx + 5] = colB.b * strength;
              linkCount++;
            }
          }
        }
        lineGeo.attributes.position.needsUpdate = true;
        lineGeo.attributes.color.needsUpdate = true;
        lineGeo.setDrawRange(0, linkCount * 2);

        // Animate glowing data packets traveling between connected nodes
        for (let p = 0; p < pulseCount; p++) {
          const aIdx = (p * 5) % nodeCount;
          const bIdx = (aIdx + 3) % nodeCount;
          _posA.set(nodeCoords[aIdx * 3], nodeCoords[aIdx * 3 + 1], nodeCoords[aIdx * 3 + 2]);
          _posB.set(nodeCoords[bIdx * 3], nodeCoords[bIdx * 3 + 1], nodeCoords[bIdx * 3 + 2]);
          const t = (elapsed * 0.55 + p * 0.17) % 1;
          _posA.lerp(_posB, t);
          pulsePositions[p * 3] = _posA.x;
          pulsePositions[p * 3 + 1] = _posA.y;
          pulsePositions[p * 3 + 2] = _posA.z;
        }
        pulseGeo.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
      }

      if (glInfo.isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);

      starGeo.dispose();
      starMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      pulseGeo.dispose();
      pulseMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [glInfo, reducedMotion, contextLost]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
    >
      {(!glInfo.supported || reducedMotion || contextLost) && (
        <div
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(ellipse at 70% 40%, rgba(155, 107, 255, 0.2) 0%, rgba(185, 243, 76, 0.08) 38%, rgba(18, 13, 26, 0) 74%)',
          }}
        />
      )}
    </div>
  );
}
