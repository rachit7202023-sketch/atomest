import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

export interface SpatialNodeInfo {
  id: string;
  label: string;
  metric: string;
  route: string;
}

export const SPATIAL_NODES: SpatialNodeInfo[] = [
  { id: "agents", label: "AI Voice & Support Agents", metric: "24/7 Autonomous Triage", route: "/services/ai-voice-receptionist" },
  { id: "sales", label: "Lead Qualification", metric: "Sub-60s Response", route: "/services/lead-automation" },
  { id: "workflows", label: "Workflow Pipelines", metric: "Zero Manual Handoff", route: "/services/crm-workflow-automation" },
  { id: "integrations", label: "Systems & BI Sync", metric: "Unified Data Fabric", route: "/services" },
];

interface AtomestSpatialSceneProps {
  className?: string;
  interactive?: boolean;
  activeIndex?: number;
  onSelectNode?: (index: number) => void;
}

const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  // Lightweight 3D harmonic wave displacement for liquid-obsidian surface
  float wave(vec3 p, float t) {
    return sin(p.x * 2.4 + t * 0.9) * cos(p.y * 2.4 - t * 0.7) * sin(p.z * 2.4 + t * 0.6);
  }

  void main() {
    float disp = wave(position, uTime) * 0.065;
    vDisplacement = disp;
    vec3 displaced = position + normal * disp;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uAccentColor;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vDisplacement;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Fresnel rim lighting
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.0);

    // Subtle brushed studio specular highlight
    vec3 lightDir = normalize(vec3(0.6, 0.8, 0.6));
    vec3 halfVec = normalize(lightDir + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 48.0);

    vec3 obsidianBase = vec3(0.025, 0.028, 0.045);
    vec3 titaniumWarm = vec3(0.89, 0.85, 0.78);
    vec3 rimGlow = mix(uAccentColor, titaniumWarm, 0.35 + 0.25 * sin(uTime * 0.6));

    vec3 color = obsidianBase + rimGlow * fresnel * 1.45 + titaniumWarm * spec * 0.65;
    color += uAccentColor * max(vDisplacement, 0.0) * 1.8;

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Interactive Three.js WebGL Sculptural Core with custom GLSL Fresnel shader,
 * UnrealBloom post-processing, and raycasted orbital system nodes.
 */
export function AtomestSpatialScene({
  className = "",
  interactive = true,
  activeIndex = 0,
  onSelectNode,
}: AtomestSpatialSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(activeIndex);
  const onSelectNodeRef = useRef(onSelectNode);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    onSelectNodeRef.current = onSelectNode;
  }, [onSelectNode]);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const container = containerRef.current;
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.6);

    // Post-processing: subtle studio bloom on Fresnel rims & active orbital nodes
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    composer.addPass(renderPass);

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      0.42, // strength (restrained, luxury studio feel)
      0.55, // radius
      0.62  // threshold
    );
    composer.addPass(bloomPass);

    const outputPass = new OutputPass();
    composer.addPass(outputPass);

    // Studio lighting for metallic rings & satellites
    const ambientLight = new THREE.AmbientLight(0xd8d8e6, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 3.0);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x6366f1, 7.0, 20);
    rimLight.position.set(-4.5, -2.5, 4);
    scene.add(rimLight);

    // Master sculptural assembly
    const assembly = new THREE.Group();
    const updateAssemblyPlacement = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      assembly.position.x = aspect > 1.15 ? 1.85 : 0;
      assembly.position.y = aspect > 1.15 ? 0.05 : -0.35;
      const s = aspect > 1.15 ? 1.05 : 0.78;
      assembly.scale.set(s, s, s);
    };
    updateAssemblyPlacement(width, height);
    scene.add(assembly);

    const disposableGeos: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];

    // 1. Custom GLSL Liquid-Obsidian Core
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 5);
    const coreUniforms = {
      uTime: { value: 0 },
      uAccentColor: { value: new THREE.Color(0x6366f1) },
    };
    const coreMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: coreUniforms,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    assembly.add(coreMesh);
    disposableGeos.push(coreGeo);
    disposableMats.push(coreMat);

    // 2. Fine Geodesic Latitude Wireframe
    const cageGeo = new THREE.IcosahedronGeometry(1.48, 1);
    const cageEdges = new THREE.EdgesGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: 0xe2d9c8,
      transparent: true,
      opacity: 0.18,
    });
    const cageMesh = new THREE.LineSegments(cageEdges, cageMat);
    assembly.add(cageMesh);
    disposableGeos.push(cageGeo, cageEdges);
    disposableMats.push(cageMat);

    // 3. Precision-Machined Concentric Titanium Rings
    const ringConfigs = [
      { radius: 2.08, tube: 0.02, color: 0xe5e0d8, rx: 0.58, ry: 0.22, opacity: 0.82 },
      { radius: 2.52, tube: 0.014, color: 0x818cf8, rx: -0.48, ry: 0.78, opacity: 0.58 },
      { radius: 3.02, tube: 0.01, color: 0x94a3b8, rx: 1.08, ry: -0.32, opacity: 0.34 },
    ];

    const rings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 24, 160);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        metalness: 0.94,
        roughness: 0.16,
        transparent: cfg.opacity < 1,
        opacity: cfg.opacity,
      });
      const ring = new THREE.Mesh(rGeo, rMat);
      ring.rotation.set(cfg.rx, cfg.ry, 0);
      assembly.add(ring);
      rings.push(ring);
      disposableGeos.push(rGeo);
      disposableMats.push(rMat);
    });

    // 4. Raycasted Orbital Satellite Nodes
    const nodeGeo = new THREE.OctahedronGeometry(0.13, 0);
    disposableGeos.push(nodeGeo);

    const satellites: {
      mesh: THREE.Mesh;
      mat: THREE.MeshStandardMaterial;
      radius: number;
      speed: number;
      offset: number;
      tilt: number;
      index: number;
    }[] = [];

    for (let i = 0; i < 4; i++) {
      const nMat = new THREE.MeshStandardMaterial({
        color: 0xf5f4f0,
        metalness: 0.85,
        roughness: 0.14,
        emissive: 0x6366f1,
        emissiveIntensity: i === activeIndexRef.current ? 1.4 : 0.45,
      });
      const sat = new THREE.Mesh(nodeGeo, nMat);
      sat.userData = { nodeIndex: i };
      assembly.add(sat);
      disposableMats.push(nMat);

      satellites.push({
        mesh: sat,
        mat: nMat,
        radius: 2.08 + (i % 2) * 0.44,
        speed: 0.22 + i * 0.04,
        offset: (i * Math.PI) / 2,
        tilt: i % 2 === 0 ? 0.58 : -0.48,
        index: i,
      });
    }

    // 5. Crisp Spatial Depth Field
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xe2d9c8,
      size: 0.022,
      transparent: true,
      opacity: 0.35,
      sizeAttenuation: true,
    });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);
    disposableGeos.push(dustGeo);
    disposableMats.push(dustMat);

    // Raycaster & Pointer State
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2(0, 0);
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.targetX = THREE.MathUtils.clamp(nx, -1, 1);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1, 1);
      pointerNdc.set(nx, ny);

      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(satellites.map((s) => s.mesh));
      container.style.cursor = hits.length > 0 ? "pointer" : "default";
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointerNdc.set(nx, ny);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(satellites.map((s) => s.mesh));
      if (hits.length > 0) {
        const idx = hits[0].object.userData?.nodeIndex;
        if (typeof idx === "number" && onSelectNodeRef.current) {
          onSelectNodeRef.current(idx);
        }
      }
    };

    const onScroll = () => {
      scrollProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      updateAssemblyPlacement(w, h);
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      coreUniforms.uTime.value = elapsed;

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      if (!prefersReduced) {
        coreMesh.rotation.y = elapsed * 0.14 + scrollProgress * 0.85;
        coreMesh.rotation.x = Math.sin(elapsed * 0.22) * 0.12;

        cageMesh.rotation.y = -elapsed * 0.1 + scrollProgress * 0.45;
        cageMesh.rotation.z = elapsed * 0.06;

        if (rings[0]) rings[0].rotation.z = elapsed * 0.15;
        if (rings[1]) rings[1].rotation.z = -elapsed * 0.11;
        if (rings[2]) rings[2].rotation.y += 0.0016;

        satellites.forEach((s) => {
          const angle = elapsed * s.speed + s.offset;
          s.mesh.position.x = Math.cos(angle) * s.radius;
          s.mesh.position.y = Math.sin(angle) * Math.sin(s.tilt) * s.radius;
          s.mesh.position.z = Math.sin(angle) * Math.cos(s.tilt) * s.radius;
          s.mesh.rotation.y = elapsed * 0.7;

          const isSelected = s.index === activeIndexRef.current;
          const targetScale = isSelected ? 1.45 : 1.0;
          s.mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
          s.mat.emissiveIntensity += ((isSelected ? 1.65 : 0.4) - s.mat.emissiveIntensity) * 0.1;
        });

        dust.rotation.y = elapsed * 0.012;
      }

      assembly.rotation.y = pointer.x * 0.22 + scrollProgress * 0.32;
      assembly.rotation.x = -pointer.y * 0.16;
      camera.position.x = pointer.x * 0.28;
      camera.position.y = pointer.y * 0.2 - scrollProgress * 0.35;
      camera.lookAt(0, 0, 0);

      composer.render();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      composer.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full select-none ${className}`}
      aria-hidden="true"
    >
      {webglFailed && (
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_65%_45%,rgba(99,102,241,0.18),transparent_58%)]"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
