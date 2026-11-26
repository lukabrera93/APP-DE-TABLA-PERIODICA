import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, ExternalLink, RotateCcw, RotateCw, Tag } from 'lucide-react';
import { ELEMENT_BY_SYMBOL, ELEMENTS } from '../data/elements';
import { MOLECULES } from '../data/molecules';
import { Translations } from '../i18n/translations';
import { ChemicalElement, Language, Molecule3D, ThemeMode } from '../types/chemistry';

type RenderMode = 'ball-stick' | 'space-filling' | 'bohr';

interface MoleculeViewer3DProps {
  language: Language;
  theme: ThemeMode;
  initialBohrSymbol?: string | null;
  onInspectElementInTable: (el: ChemicalElement) => void;
  t: Translations;
}

const COVALENT_RADII: Record<string, number> = {
  H: 0.31,
  C: 0.76,
  N: 0.71,
  O: 0.66,
  S: 1.05,
  Na: 1.45,
  Cl: 1.02,
};

const VDW_RADII: Record<string, number> = {
  H: 1.1,
  C: 1.65,
  N: 1.55,
  O: 1.5,
  S: 1.8,
  Na: 1.9,
  Cl: 1.75,
};

const _up = new THREE.Vector3(0, 1, 0);
const _dir = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _perp = new THREE.Vector3();
const _ortho = new THREE.Vector3(1, 0, 0);
const _altOrtho = new THREE.Vector3(0, 0, 1);
const _projVec = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry?.dispose();
      if (Array.isArray(obj.material)) {
        obj.material.forEach((m) => m.dispose());
      } else {
        obj.material?.dispose();
      }
    }
  });
}

export const MoleculeViewer3D: React.FC<MoleculeViewer3DProps> = ({
  language,
  theme,
  initialBohrSymbol,
  onInspectElementInTable,
  t,
}) => {
  const [renderMode, setRenderMode] = useState<RenderMode>(initialBohrSymbol ? 'bohr' : 'ball-stick');
  const [selectedMoleculeId, setSelectedMoleculeId] = useState<string>(MOLECULES[0].id);
  const [bohrSymbol, setBohrSymbol] = useState<string>(initialBohrSymbol || 'C');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [dockCollapsed, setDockCollapsed] = useState<boolean>(false);
  const [clickedAtom, setClickedAtom] = useState<{ symbol: string; id: string } | null>(null);
  const [projectedLabels, setProjectedLabels] = useState<
    { id: string; text: string; x: number; y: number; visible: boolean }[]
  >([]);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    autoRotate,
    showLabels,
    renderMode,
    theme,
  });
  stateRef.current = { autoRotate, showLabels, renderMode, theme };

  const sceneRefs = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    subjectGroup: THREE.Group;
    atomMeshes: THREE.Mesh[];
    bohrOrbits: { mesh: THREE.Object3D; speed: number; radius: number; angle: number; tiltX: number; tiltZ: number }[];
    labelTargets: { id: string; text: string; localPos: THREE.Vector3 }[];
    resetCamera: () => void;
  } | null>(null);

  useEffect(() => {
    if (initialBohrSymbol && ELEMENT_BY_SYMBOL[initialBohrSymbol]) {
      setBohrSymbol(initialBohrSymbol);
      setRenderMode('bohr');
    }
  }, [initialBohrSymbol]);

  const currentMolecule: Molecule3D = useMemo(
    () => MOLECULES.find((m) => m.id === selectedMoleculeId) || MOLECULES[0],
    [selectedMoleculeId]
  );

  const currentBohrElement: ChemicalElement = useMemo(
    () => ELEMENT_BY_SYMBOL[bohrSymbol] || ELEMENT_BY_SYMBOL['C'],
    [bohrSymbol]
  );

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 360);

    const scene = new THREE.Scene();
    const bgHex = stateRef.current.theme === 'dark' ? 0x07090e : 0xf1f5f9;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.018);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 2.6, 8.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Procedural Studio Environment Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Warm/Cool 3-Point Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.7);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
    keyLight.position.set(6, 9, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.15);
    rimLight.position.set(-7, -4, -6);
    scene.add(rimLight);

    // Subtle grounded radial contact grid
    const gridHelper = new THREE.GridHelper(16, 16, 0x38bdf8, 0x334155);
    gridHelper.position.y = -3.2;
    const gridMat = gridHelper.material as THREE.Material;
    gridMat.transparent = true;
    gridMat.opacity = 0.22;
    scene.add(gridHelper);

    const subjectGroup = new THREE.Group();
    scene.add(subjectGroup);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.4;
    controls.maxDistance = 22;

    const resetCamera = () => {
      camera.position.set(0, 2.4, 8.0);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    sceneRefs.current = {
      scene,
      camera,
      controls,
      subjectGroup,
      atomMeshes: [],
      bohrOrbits: [],
      labelTargets: [],
      resetCamera,
    };

    // Raycaster for atom clicking
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 6 || !sceneRefs.current) return;

      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(sceneRefs.current.atomMeshes, false);
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        const { symbol, atomId } = hitMesh.userData as { symbol?: string; atomId?: string };
        if (symbol) {
          setClickedAtom({ symbol, id: atomId || symbol });
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // Resize observer
    const onResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 360);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(container);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let labelTick = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const refs = sceneRefs.current;

      if (refs) {
        if (stateRef.current.autoRotate) {
          refs.subjectGroup.rotation.y += delta * 0.35;
        }

        if (stateRef.current.renderMode === 'bohr') {
          for (const orbit of refs.bohrOrbits) {
            orbit.angle += delta * orbit.speed;
            const x = Math.cos(orbit.angle) * orbit.radius;
            const z = Math.sin(orbit.angle) * orbit.radius;
            _projVec.set(x, 0, z);
            _projVec.applyAxisAngle(_ortho, orbit.tiltX);
            _projVec.applyAxisAngle(_altOrtho, orbit.tiltZ);
            orbit.mesh.position.copy(_projVec);
          }
        }

        controls.update();
        renderer.render(scene, camera);

        // Throttle 2D projected label updates to ~15fps
        labelTick++;
        if (stateRef.current.showLabels && labelTick % 3 === 0) {
          const w = renderer.domElement.clientWidth;
          const h = renderer.domElement.clientHeight;
          const nextLabels = refs.labelTargets.map((target) => {
            _projVec.copy(target.localPos);
            refs.subjectGroup.localToWorld(_projVec);
            _projVec.project(camera);
            const visible = _projVec.z >= -1 && _projVec.z <= 1;
            return {
              id: target.id,
              text: target.text,
              x: ((_projVec.x + 1) / 2) * w,
              y: ((-_projVec.y + 1) / 2) * h,
              visible,
            };
          });
          setProjectedLabels(nextLabels);
        } else if (!stateRef.current.showLabels && labelTick % 10 === 0) {
          setProjectedLabels((prev) => (prev.length ? [] : prev));
        }
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      disposeObject3D(subjectGroup);
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRefs.current = null;
    };
  }, []);

  // Sync scene background with light/dark theme
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;
    const bgHex = theme === 'dark' ? 0x07090e : 0xf1f5f9;
    refs.scene.background = new THREE.Color(bgHex);
    refs.scene.fog = new THREE.FogExp2(bgHex, 0.018);
  }, [theme]);

  // Rebuild 3D model when molecule, element, or renderMode changes
  useEffect(() => {
    const refs = sceneRefs.current;
    if (!refs) return;

    disposeObject3D(refs.subjectGroup);
    refs.subjectGroup.clear();
    refs.subjectGroup.rotation.set(0, 0, 0);
    refs.atomMeshes = [];
    refs.bohrOrbits = [];
    refs.labelTargets = [];
    setClickedAtom(null);

    if (renderMode === 'bohr') {
      const el = currentBohrElement;
      const elColor = new THREE.Color(el.cpkHex);

      // Composite Nucleus (3-12 clustered nucleons for rich silhouette)
      const nucleusGroup = new THREE.Group();
      const protonMat = new THREE.MeshPhysicalMaterial({
        color: elColor,
        roughness: 0.28,
        metalness: 0.35,
        clearcoat: 0.7,
      });
      const neutronMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.55,
        metalness: 0.15,
      });

      const nucleonCount = Math.min(12, Math.max(3, Math.round(Math.sqrt(el.number) * 2)));
      const nucleonGeo = new THREE.SphereGeometry(0.18, 20, 20);
      for (let i = 0; i < nucleonCount; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / nucleonCount);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const r = nucleonCount === 1 ? 0 : 0.2;
        const mesh = new THREE.Mesh(nucleonGeo, i % 2 === 0 ? protonMat : neutronMat);
        mesh.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.sin(phi) * Math.sin(theta),
          r * Math.cos(phi)
        );
        mesh.userData = { symbol: el.symbol, atomId: `Nucleus-${el.symbol}` };
        nucleusGroup.add(mesh);
        refs.atomMeshes.push(mesh);
      }
      refs.subjectGroup.add(nucleusGroup);
      refs.labelTargets.push({
        id: 'nucleus',
        text: `${el.symbol} (${el.number})`,
        localPos: new THREE.Vector3(0, 0.45, 0),
      });

      const electronGeo = new THREE.SphereGeometry(0.11, 16, 16);
      const electronMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.6,
        roughness: 0.2,
        metalness: 0.1,
      });

      const shellCount = el.shells.length;
      el.shells.forEach((count, sIdx) => {
        const radius = 1.05 + sIdx * 0.58;
        const tiltX = (sIdx % 3) * 0.32 - 0.32;
        const tiltZ = ((sIdx + 1) % 2) * 0.28 - 0.14;

        const ringGeo = new THREE.TorusGeometry(radius, 0.018, 12, 72);
        const ringMat = new THREE.MeshStandardMaterial({
          color: theme === 'dark' ? 0x475569 : 0x94a3b8,
          roughness: 0.5,
          metalness: 0.4,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2 + tiltX;
        ring.rotation.y = tiltZ;
        refs.subjectGroup.add(ring);

        for (let eIdx = 0; eIdx < count; eIdx++) {
          const eMesh = new THREE.Mesh(electronGeo, electronMat);
          const angle = (2 * Math.PI * eIdx) / count;
          const speed = (1.3 - (sIdx / Math.max(shellCount, 1)) * 0.7) * (sIdx % 2 === 0 ? 1 : -1);
          refs.subjectGroup.add(eMesh);
          refs.bohrOrbits.push({
            mesh: eMesh,
            speed,
            radius,
            angle,
            tiltX,
            tiltZ,
          });
        }
      });

      refs.camera.position.set(0, 2.8, Math.max(6.5, 3.2 + shellCount * 1.15));
      refs.controls.target.set(0, 0, 0);
      refs.controls.update();
      return;
    }

    // Molecule rendering (Ball-and-Stick or Space-Filling)
    const mol = currentMolecule;
    const isSpace = renderMode === 'space-filling';
    const scaleFactor = 1.15;

    // Compute centroid to center molecule cleanly
    const center = new THREE.Vector3();
    for (const a of mol.atoms) {
      center.x += a.position[0];
      center.y += a.position[1];
      center.z += a.position[2];
    }
    center.divideScalar(Math.max(mol.atoms.length, 1));

    const atomPositions: THREE.Vector3[] = [];
    const sphereGeo = new THREE.SphereGeometry(1, 32, 24);

    mol.atoms.forEach((atom, idx) => {
      const elData = ELEMENT_BY_SYMBOL[atom.element];
      const colorHex = elData ? elData.cpkHex : '#94A3B8';
      const baseRadius = isSpace
        ? (VDW_RADII[atom.element] || 1.55) * 0.72
        : (COVALENT_RADII[atom.element] || 0.75) * 0.48;

      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(colorHex),
        roughness: atom.element === 'C' ? 0.45 : 0.25,
        metalness: atom.element === 'Na' ? 0.65 : 0.12,
        clearcoat: 0.65,
        clearcoatRoughness: 0.18,
      });

      const pos = new THREE.Vector3(
        (atom.position[0] - center.x) * scaleFactor,
        (atom.position[1] - center.y) * scaleFactor,
        (atom.position[2] - center.z) * scaleFactor
      );
      atomPositions.push(pos);

      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.copy(pos);
      mesh.scale.setScalar(baseRadius);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.userData = { symbol: atom.element, atomId: atom.id || `${atom.element}${idx + 1}` };
      refs.subjectGroup.add(mesh);
      refs.atomMeshes.push(mesh);

      refs.labelTargets.push({
        id: `${mol.id}-${idx}`,
        text: atom.element,
        localPos: pos.clone().add(new THREE.Vector3(0, baseRadius + 0.18, 0)),
      });
    });

    // Covalent / ionic bond cylinders (only in Ball & Stick mode)
    if (!isSpace) {
      const bondMat = new THREE.MeshStandardMaterial({
        color: theme === 'dark' ? 0x94a3b8 : 0x64748b,
        roughness: 0.55,
        metalness: 0.35,
      });
      const collarMat = new THREE.MeshStandardMaterial({
        color: theme === 'dark' ? 0x475569 : 0x334155,
        roughness: 0.3,
        metalness: 0.75,
      });

      const cylGeo = new THREE.CylinderGeometry(1, 1, 1, 16);

      mol.bonds.forEach((bond) => {
        const p1 = atomPositions[bond.from];
        const p2 = atomPositions[bond.to];
        if (!p1 || !p2) return;

        _dir.subVectors(p2, p1);
        const len = _dir.length();
        if (len < 0.001) return;
        _mid.addVectors(p1, p2).multiplyScalar(0.5);

        const normDir = _dir.clone().normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(_up, normDir);

        // Perpendicular offset for double / triple bonds
        _perp.crossVectors(normDir, Math.abs(normDir.y) > 0.9 ? _ortho : _up).normalize();

        const offsets: number[] =
          bond.order === 1 ? [0] : bond.order === 2 ? [-0.085, 0.085] : [-0.11, 0, 0.11];
        const stickRadius = bond.order === 1 ? 0.075 : bond.order === 2 ? 0.05 : 0.04;

        for (const off of offsets) {
          const stick = new THREE.Mesh(cylGeo, bondMat);
          stick.position.copy(_mid).addScaledVector(_perp, off);
          stick.quaternion.copy(quat);
          stick.scale.set(stickRadius, len, stickRadius);
          refs.subjectGroup.add(stick);
        }

        // Subtle metallic center bond sleeve for visual depth
        if (bond.order === 1) {
          const sleeve = new THREE.Mesh(cylGeo, collarMat);
          sleeve.position.copy(_mid);
          sleeve.quaternion.copy(quat);
          sleeve.scale.set(0.095, len * 0.22, 0.095);
          refs.subjectGroup.add(sleeve);
        }
      });
    }

    // Fit camera cleanly to molecule span
    const maxCoord = atomPositions.reduce(
      (acc, p) => Math.max(acc, p.length()),
      1.5
    );
    refs.camera.position.set(0, maxCoord * 0.7, Math.max(5.8, maxCoord * 2.55));
    refs.controls.target.set(0, 0, 0);
    refs.controls.update();
  }, [currentMolecule, currentBohrElement, renderMode, theme]);

  const clickedElementData = clickedAtom ? ELEMENT_BY_SYMBOL[clickedAtom.symbol] : null;

  const renderControlsContent = (compactMobile: boolean) => (
    <div className={compactMobile ? 'space-y-2.5' : 'flex flex-wrap items-center justify-between gap-3'}>
      {/* Render Mode Selector */}
      <div
        className={`grid grid-cols-3 gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-slate-900 ${
          compactMobile ? 'w-full' : 'flex items-center'
        }`}
      >
        {(
          [
            { id: 'ball-stick', label: t.molecules.ballAndStick },
            { id: 'space-filling', label: t.molecules.spaceFilling },
            { id: 'bohr', label: t.molecules.bohrAtom },
          ] as const
        ).map((mode) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => setRenderMode(mode.id)}
            className={`min-h-[38px] rounded-md px-2 py-1.5 text-xs font-medium transition-colors truncate cursor-pointer ${
              renderMode === mode.id
                ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-slate-50'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {/* Molecule or Bohr Element Selector */}
      <div className={compactMobile ? 'w-full' : 'flex flex-1 min-w-[200px] items-center gap-2'}>
        {renderMode === 'bohr' ? (
          <select
            aria-label={t.molecules.selectElementAtom}
            value={bohrSymbol}
            onChange={(e) => setBohrSymbol(e.target.value)}
            className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {ELEMENTS.map((el) => (
              <option key={el.number} value={el.symbol}>
                {el.number}. {el.names[language]} ({el.symbol})
              </option>
            ))}
          </select>
        ) : (
          <select
            aria-label={t.molecules.selectMolecule}
            value={selectedMoleculeId}
            onChange={(e) => setSelectedMoleculeId(e.target.value)}
            className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {MOLECULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.names[language]} ({m.formula}) — {t.molecules.categories[m.category]}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Viewport Toggles */}
      <div className={compactMobile ? 'grid grid-cols-3 gap-2' : 'flex items-center gap-1.5'}>
        <button
          type="button"
          onClick={() => setAutoRotate((r) => !r)}
          className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            autoRotate
              ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
              : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.molecules.autoRotate}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowLabels((l) => !l)}
          className={`inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            showLabels
              ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
              : 'border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          <Tag className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.molecules.labels}</span>
        </button>

        <button
          type="button"
          onClick={() => sceneRefs.current?.resetCamera()}
          className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.molecules.resetCamera}</span>
        </button>
      </div>
    </div>
  );

  return (
    <section className="mx-auto max-w-[1440px] space-y-3 px-4 py-4 sm:space-y-4 sm:px-6 sm:py-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-3xl text-balance">
            {t.molecules.title}
          </h1>
          <p className="mt-1 hidden max-w-2xl text-sm text-slate-600 dark:text-slate-400 sm:block">
            {t.molecules.subtitle}
          </p>
        </div>
      </div>

      {/* Main 3D Viewport Stage (100% unobstructed on mobile; collapsible dock on desktop) */}
      <div className="relative h-[46dvh] min-h-[300px] max-h-[440px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-[#07090E] md:h-[620px] md:max-h-none md:rounded-xl">
        {/* Isolated Three.js WebGL Mount */}
        <div ref={mountRef} className="h-full w-full touch-none cursor-grab active:cursor-grabbing" />

        {/* Projected 2D Atom Labels (solid rgba, never backdrop-blur over WebGL) */}
        {showLabels &&
          projectedLabels.map((lbl) =>
            lbl.visible ? (
              <span
                key={lbl.id}
                style={{
                  transform: `translate(${lbl.x}px, ${lbl.y}px) translate(-50%, -50%)`,
                }}
                className="pointer-events-none absolute left-0 top-0 rounded bg-slate-900/80 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-slate-100/90 dark:text-slate-900"
              >
                {lbl.text}
              </span>
            ) : null
          )}

        {/* Top-Left Minimal Spec Readout (compact on mobile so canvas stays clear) */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 max-w-[calc(100%-20px)] rounded-lg border border-slate-200/90 bg-white/90 px-2.5 py-1.5 dark:border-slate-800 dark:bg-[#111827]/90 md:left-4 md:top-4 md:max-w-xs md:px-3.5 md:py-2.5">
          {renderMode === 'bohr' ? (
            <>
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-50 md:text-base">
                  {currentBohrElement.names[language]}
                </span>
                <span className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400 md:text-xs">
                  {currentBohrElement.symbol} · Z={currentBohrElement.number}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[10px] text-slate-600 dark:text-slate-300 tabular-nums md:mt-1 md:text-[11px]">
                {t.detail.shells}: {currentBohrElement.shells.join(' · ')}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-bold text-slate-900 dark:text-slate-50 md:text-base">
                  {currentMolecule.names[language]}
                </span>
                <span className="font-mono text-[11px] font-semibold text-sky-600 dark:text-sky-400 md:text-xs">
                  {currentMolecule.formula}
                </span>
              </div>
              <p className="mt-0.5 hidden text-xs text-slate-600 dark:text-slate-400 md:block">
                {currentMolecule.geometry[language]} · {currentMolecule.bondAngle} ·{' '}
                {currentMolecule.polar ? t.molecules.polar : t.molecules.nonpolar}
              </p>
            </>
          )}
        </div>

        {/* Desktop Top-Right Clicked Atom Inspector */}
        {clickedElementData && (
          <div className="hidden md:block absolute right-4 top-4 w-56 rounded-lg border border-sky-500/40 bg-white/95 p-3 dark:border-sky-400/40 dark:bg-[#111827]/95">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.molecules.clickedAtom}
            </div>
            <div className="mt-0.5 flex items-baseline justify-between">
              <span className="text-sm font-bold text-slate-900 dark:text-slate-50">
                {clickedElementData.names[language]}
              </span>
              <span className="font-mono text-xs font-semibold text-sky-600 dark:text-sky-400">
                {clickedElementData.symbol} ({clickedElementData.number})
              </span>
            </div>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
              <span>{clickedElementData.atomicMass.toFixed(2)} u</span>
              <span>
                {clickedElementData.electronegativity !== null
                  ? `χ ${clickedElementData.electronegativity.toFixed(2)}`
                  : 'χ —'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onInspectElementInTable(clickedElementData)}
              className="mt-2 inline-flex w-full items-center justify-center gap-1 rounded-md bg-sky-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-sky-700 dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
            >
              <span>{t.molecules.openInTable}</span>
              <ExternalLink className="h-3 w-3" />
            </button>
          </div>
        )}

        {/* Desktop Collapsible Bottom Control Dock */}
        <div
          className="hidden md:block absolute bottom-4 left-1/2 z-10 w-[min(920px,94%)] -translate-x-1/2 transition-transform duration-200"
          style={{
            transform: dockCollapsed ? 'translate(-50%, calc(100% - 28px))' : 'translate(-50%, 0)',
          }}
        >
          {/* Collapse / Expand tab */}
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((c) => !c)}
              className="inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 cursor-pointer"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  <span>{t.molecules.showControls}</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  <span>{t.molecules.hideControls}</span>
                </>
              )}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white/95 p-3 shadow-sm dark:border-slate-700 dark:bg-[#111827]/95">
            {renderControlsContent(false)}
          </div>
        </div>
      </div>

      {/* Mobile Clicked Atom Card (below 3D stage so it never covers the model) */}
      {clickedElementData && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-sky-500/40 bg-white p-3 dark:border-sky-400/40 dark:bg-[#111827] md:hidden">
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {t.molecules.clickedAtom}
            </div>
            <div className="truncate text-sm font-bold text-slate-900 dark:text-slate-50">
              {clickedElementData.names[language]} ({clickedElementData.symbol} · Z={clickedElementData.number})
            </div>
            <div className="font-mono text-[11px] text-slate-600 dark:text-slate-300 tabular-nums">
              {clickedElementData.atomicMass.toFixed(2)} u
              {clickedElementData.electronegativity !== null
                ? ` · χ ${clickedElementData.electronegativity.toFixed(2)}`
                : ''}
            </div>
          </div>
          <button
            type="button"
            onClick={() => onInspectElementInTable(clickedElementData)}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white dark:bg-sky-500 dark:text-slate-950 cursor-pointer"
          >
            <span>{t.molecules.openInTable}</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Mobile Dedicated Control Panel (below 3D stage, completely outside the canvas) */}
      <div className="rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-[#111827] md:hidden">
        {renderControlsContent(true)}
      </div>

      {/* Molecule Details Summary Strip below controls */}
      {renderMode !== 'bohr' && (
        <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#111827] md:grid-cols-12">
          <div className="md:col-span-6">
            <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              {currentMolecule.names[language]} ({currentMolecule.formula})
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {currentMolecule.descriptions[language]}
            </p>
          </div>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:col-span-6">
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t.molecules.molarMass}</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {currentMolecule.molarMass.toFixed(2)} g/mol
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t.molecules.geometry}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {currentMolecule.geometry[language]}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t.molecules.bondAngle}</dt>
              <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {currentMolecule.bondAngle}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500 dark:text-slate-400">{t.molecules.polarity}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
                {currentMolecule.polar ? t.molecules.polar : t.molecules.nonpolar}
              </dd>
            </div>
          </dl>
        </div>
      )}
    </section>
  );
};
