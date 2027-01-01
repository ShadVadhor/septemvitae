import { ContactShadows, OrbitControls } from "@react-three/drei";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { STRAINS, type Strain } from "@/content/strains";
import { useReducedMotion } from "framer-motion";
import { Maximize2, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
type OrbitControlsImpl = NonNullable<React.ComponentRef<typeof OrbitControls>>;

/* ------------------------------------------------------------------ */
/* Carrier lattice                                                     */
/* ------------------------------------------------------------------ */

function useLattice(radius = 2.1, detail = 1) {
  return useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(radius, detail);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const verts: THREE.Vector3[] = [];
    const key = (v: THREE.Vector3) =>
      `${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`;
    const index = new Map<string, number>();
    const edges = new Map<string, [THREE.Vector3, THREE.Vector3]>();
    for (let i = 0; i < pos.count; i += 3) {
      const tri: THREE.Vector3[] = [0, 1, 2].map(k => {
        const v = new THREE.Vector3().fromBufferAttribute(pos, i + k);
        const kk = key(v);
        if (!index.has(kk)) {
          index.set(kk, verts.length);
          verts.push(v);
        }
        return v;
      });
      for (let k = 0; k < 3; k++) {
        const a = tri[k];
        const b = tri[(k + 1) % 3];
        const ea = key(a);
        const eb = key(b);
        const ek = ea < eb ? `${ea}|${eb}` : `${eb}|${ea}`;
        if (!edges.has(ek)) edges.set(ek, [a, b]);
      }
    }
    geo.dispose();
    return { verts, edges: Array.from(edges.values()) };
  }, [radius, detail]);
}

function Lattice({ visible }: { visible: boolean }) {
  const { verts, edges } = useLattice();
  const beadRef = useRef<THREE.InstancedMesh>(null);
  const strutRef = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 1, 0);
    const mid = new THREE.Vector3();
    const dir = new THREE.Vector3();
    const s = new THREE.Vector3();

    verts.forEach((v, i) => {
      m.makeTranslation(v.x, v.y, v.z);
      beadRef.current?.setMatrixAt(i, m);
    });
    edges.forEach(([a, b], i) => {
      dir.subVectors(b, a);
      const len = dir.length();
      mid.addVectors(a, b).multiplyScalar(0.5);
      q.setFromUnitVectors(up, dir.normalize());
      s.set(1, len, 1);
      m.compose(mid, q, s);
      strutRef.current?.setMatrixAt(i, m);
    });
    if (beadRef.current) beadRef.current.instanceMatrix.needsUpdate = true;
    if (strutRef.current) strutRef.current.instanceMatrix.needsUpdate = true;
  }, [verts, edges]);

  useFrame(() => {
    if (!matRef.current) return;
    const target = visible ? 0.55 : 0.16;
    matRef.current.opacity += (target - matRef.current.opacity) * 0.08;
  });

  return (
    <group>
      <instancedMesh ref={beadRef} args={[undefined, undefined, verts.length]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshStandardMaterial
          ref={matRef}
          color="#ffffff"
          emissive="#dfe8ef"
          emissiveIntensity={0.25}
          roughness={0.25}
          metalness={0.1}
          transparent
          opacity={0.55}
        />
      </instancedMesh>
      <instancedMesh ref={strutRef} args={[undefined, undefined, edges.length]}>
        <cylinderGeometry args={[0.013, 0.013, 1, 8, 1, true]} />
        <meshStandardMaterial
          color="#eef2f5"
          roughness={0.4}
          transparent
          opacity={visible ? 0.85 : 0.3}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

function FresnelShell() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uTint: { value: new THREE.Color("#b9cad8") } },
        vertexShader: `
          varying vec3 vN; varying vec3 vV;
          void main(){
            vec4 mv = modelViewMatrix * vec4(position,1.0);
            vN = normalize(normalMatrix * normal);
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `
          uniform vec3 uTint; varying vec3 vN; varying vec3 vV;
          void main(){
            float f = pow(1.0 - clamp(dot(vN, vV), 0.0, 1.0), 2.4);
            vec3 col = mix(vec3(1.0), uTint, f);
            gl_FragColor = vec4(col, f * 0.55 + 0.025);
          }`,
      }),
    [],
  );
  return (
    <mesh material={material} scale={1.005}>
      <icosahedronGeometry args={[2.1, 3]} />
    </mesh>
  );
}

function StudioEnv() {
  const { scene, gl } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pm.dispose();
    };
  }, [gl, scene]);
  return null;
}

function Motes() {
  const positions = useMemo(() => {
    const arr = new Float32Array(90 * 3);
    for (let i = 0; i < 90; i++) {
      const r = 2.45 + Math.random() * 0.9;
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(p) * Math.cos(t);
      arr[i * 3 + 1] = r * Math.cos(p);
      arr[i * 3 + 2] = r * Math.sin(p) * Math.sin(t);
    }
    return arr;
  }, []);
  const ref = useRef<THREE.Points>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#9fb3c4" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Microorganisms                                                      */
/* ------------------------------------------------------------------ */

function useFlagellum(length = 0.6, amp = 0.09, turns = 2.2) {
  return useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push(
        new THREE.Vector3(
          -t * length,
          Math.sin(t * Math.PI * 2 * turns) * amp * (0.3 + t),
          Math.cos(t * Math.PI * 2 * turns) * amp * (0.3 + t),
        ),
      );
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.016, 6);
  }, [length, amp, turns]);
}

function useHelix() {
  return useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      pts.push(
        new THREE.Vector3((t - 0.5) * 0.75, Math.sin(t * Math.PI * 4) * 0.13, Math.cos(t * Math.PI * 4) * 0.13),
      );
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.085, 10);
  }, []);
}

type CellMatProps = { color: string; dim: boolean; active: boolean };

function CellMat({ color, dim, active }: CellMatProps) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={0.38}
      metalness={0.08}
      envMapIntensity={0.5}
      emissive={color}
      emissiveIntensity={active ? 0.38 : 0.1}
      transparent={dim}
      opacity={dim ? 0.3 : 1}
      depthWrite={!dim}
    />
  );
}

function Flagella({ count = 2 }: { count?: number }) {
  const f = useFlagellum();
  return (
    <group position={[0.42, 0, 0]}>
      {Array.from({ length: count }).map((_, i) => (
        <mesh key={i} geometry={f} rotation={[(i - (count - 1) / 2) * 0.35, 0, 0]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#9fadb8" roughness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function Organism({ strain, dim, active }: { strain: Strain; dim: boolean; active: boolean }) {
  const helix = useHelix();
  const mat = <CellMat color={strain.color} dim={dim} active={active} />;
  switch (strain.shape) {
    case "chain":
      return (
        <group>
          {[-0.4, -0.14, 0.14, 0.4].map((x, i) => (
            <mesh key={i} position={[x, Math.sin(i * 1.7) * 0.05, 0]} rotation={[0, 0, Math.PI / 2 + (i % 2 ? 0.12 : -0.12)]}>
              <capsuleGeometry args={[0.14, 0.16, 6, 16]} />
              {mat}
            </mesh>
          ))}
        </group>
      );
    case "yeast":
      return (
        <group>
          <mesh>
            <sphereGeometry args={[0.38, 32, 32]} />
            {mat}
          </mesh>
          <mesh position={[0.34, 0.16, 0.02]}>
            <sphereGeometry args={[0.2, 24, 24]} />
            {mat}
          </mesh>
          <mesh position={[0.47, 0.31, 0.02]}>
            <sphereGeometry args={[0.09, 16, 16]} />
            {mat}
          </mesh>
        </group>
      );
    case "curved":
      return (
        <mesh rotation={[Math.PI / 2, 0, 0.6]}>
          <torusGeometry args={[0.4, 0.15, 16, 32, Math.PI * 0.85]} />
          {mat}
        </mesh>
      );
    case "rodFlagella":
      return (
        <group>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.16, 0.5, 6, 16]} />
            {mat}
          </mesh>
          <Flagella count={3} />
        </group>
      );
    case "rodSpore":
      return (
        <group>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.18, 0.48, 6, 16]} />
            {mat}
          </mesh>
          <mesh position={[0.14, 0, 0]}>
            <sphereGeometry args={[0.085, 16, 16]} />
            <meshStandardMaterial color="#f3f5e8" emissive="#ffffff" emissiveIntensity={0.35} roughness={0.3} />
          </mesh>
        </group>
      );
    case "oval":
      return (
        <mesh>
          <capsuleGeometry args={[0.32, 0.36, 8, 20]} />
          {mat}
        </mesh>
      );
    case "helix":
      return (
        <mesh geometry={helix}>
          {mat}
        </mesh>
      );
  }
}

function Microbe({
  strain,
  index,
  hovered,
  selected,
  onHover,
  onSelect,
}: {
  strain: Strain;
  index: number;
  hovered: boolean;
  selected: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const active = hovered || selected;
  const dim = selected && !active ? false : false;
  useFrame((state, d) => {
    const g = ref.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    // gentle self-motion
    g.rotation.y = strain.rotation[1] + t * 0.25 + index * 1.3;
    const bob = Math.sin(t * 0.8 + index) * 0.05;
    g.position.set(strain.position[0], strain.position[1] + bob, strain.position[2]);
    const target = active ? 1.22 : 1;
    const s = g.scale.x + (target - g.scale.x) * Math.min(1, d * 8);
    g.scale.setScalar(s);
  });

  const stop = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "pointer";
    onHover(strain.id);
  };
  const leave = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = "auto";
    onHover(null);
  };

  return (
    <group
      ref={ref}
      onPointerOver={stop}
      onPointerMove={stop}
      onPointerOut={leave}
      onClick={(e: ThreeEvent<MouseEvent>) => {
        e.stopPropagation();
        onSelect(strain.id);
      }}
    >
      <Organism strain={strain} dim={dim} active={active} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

type SceneProps = {
  hovered: string | null;
  selected: string | null;
  auto: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string | null) => void;
  controls: React.RefObject<OrbitControlsImpl | null>;
};

function Scene({ hovered, selected, onHover, onSelect, auto, controls }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.6, 6.2], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onPointerMissed={() => onSelect(null)}
    >
      <StudioEnv />
      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 5]} intensity={0.9} />
      <directionalLight position={[-5, -3, -4]} intensity={0.25} color="#cfe0ee" />
      <ContactShadows position={[0, -2.32, 0]} opacity={0.22} scale={8} blur={2.6} far={4.5} resolution={512} color="#24425f" />
      <FresnelShell />
      <Lattice visible={!selected} />
      <Motes />
      {STRAINS.map((s, i) => (
        <Microbe
          key={s.id}
          strain={s}
          index={i}
          hovered={hovered === s.id}
          selected={selected === s.id}
          onHover={onHover}
          onSelect={id => onSelect(id)}
        />
      ))}
      <OrbitControls
        ref={controls}
        enablePan={false}
        enableZoom
        minDistance={4.2}
        maxDistance={9}
        enableDamping
        dampingFactor={0.08}
        autoRotate={auto}
        autoRotateSpeed={0.7}
      />
    </Canvas>
  );
}


/* ------------------------------------------------------------------ */
/* Wrapper UI                                                          */
/* ------------------------------------------------------------------ */

function supportsWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function CarrierViewer() {
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [auto, setAuto] = useState(!reduce);
  const [webgl] = useState(() => typeof window !== "undefined" && supportsWebGL());
  const controls = useRef<OrbitControlsImpl | null>(null);

  useEffect(() => {
    if (controls.current) controls.current.autoRotate = auto;
  }, [auto]);

  const current = STRAINS.find(s => s.id === (hovered ?? selected));
  const chosen = STRAINS.find(s => s.id === selected);
  const order = (id: string) => String(STRAINS.findIndex(s => s.id === id) + 1).padStart(2, "0");

  return (
    <div className="border hairline bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b hairline px-5 py-3">
        <span className="label-mono text-[0.6rem] text-steel">
          Interactive model · BM7 carrier · seven-member consortium
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setAuto(v => !v)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.75rem] text-ink-soft transition-colors hover:bg-paper hover:text-navy"
            aria-pressed={auto}
          >
            {auto ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {auto ? "Pause rotation" : "Auto-rotate"}
          </button>
          <button
            type="button"
            onClick={() => {
              controls.current?.reset();
              setSelected(null);
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[0.75rem] text-ink-soft transition-colors hover:bg-paper hover:text-navy"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Canvas */}
        <div className="relative h-[380px] border-b hairline bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#f6f8f9_70%,#eef2f4_100%)] sm:h-[460px] lg:col-span-8 lg:h-[540px] lg:border-b-0 lg:border-r">
          {webgl ? (
            <Scene
              hovered={hovered}
              selected={selected}
              auto={auto}
              onHover={setHovered}
              onSelect={setSelected}
              controls={controls}
            />
          ) : (
            <img
              src="/assets/nanocarrier.webp"
              alt="Conceptual illustration of the chitosan nanocarrier with microorganisms"
              className="h-full w-full object-cover"
            />
          )}

          {/* Hover readout */}
          <div className="pointer-events-none absolute left-4 top-4 max-w-[85%]">
            {current ? (
              <div className="border hairline bg-white/90 px-3 py-2 shadow-sm backdrop-blur">
                <p className="label-mono text-[0.55rem] text-steel">
                  {order(current.id)} / 07 · {current.category}
                </p>
                <p className="mt-0.5 font-serif text-[0.95rem] italic text-ink">{current.name}</p>
              </div>
            ) : (
              <p className="label-mono text-[0.55rem] text-muted-ink">
                Drag to rotate · Scroll to zoom · Select an organism
              </p>
            )}
          </div>
        </div>

        {/* Detail + legend */}
        <div className="flex flex-col lg:col-span-4">
          <div className="border-b hairline p-6">
            {chosen ? (
              <>
                <p className="label-mono text-[0.55rem] text-steel">
                  Organism {order(chosen.id)} / 07
                </p>
                <h4 className="mt-2 font-serif text-2xl italic leading-tight text-ink">{chosen.name}</h4>
                <p className="label-mono mt-2 text-[0.55rem] text-muted-ink">{chosen.category}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink">{chosen.role}</p>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted-ink">{chosen.rationale}</p>
              </>
            ) : (
              <>
                <h4 className="font-serif text-2xl leading-tight text-ink">Seven living members, one carrier.</h4>
                <p className="mt-3 text-[0.8125rem] leading-relaxed text-muted-ink">
                  Select a microorganism in the model or the list below to view its function. The chitosan
                  matrix is shown as a translucent lattice; whole cells are not converted into nanoparticles.
                </p>
              </>
            )}
          </div>
          <ul className="flex-1">
            {STRAINS.map((s, i) => {
              const active = selected === s.id || hovered === s.id;
              return (
                <li key={s.id} className="border-b hairline last:border-b-0">
                  <button
                    type="button"
                    onClick={() => setSelected(sel => (sel === s.id ? null : s.id))}
                    onMouseEnter={() => setHovered(s.id)}
                    onMouseLeave={() => setHovered(h => (h === s.id ? null : h))}
                    onFocus={() => setHovered(s.id)}
                    onBlur={() => setHovered(h => (h === s.id ? null : h))}
                    aria-pressed={selected === s.id}
                    className={`flex w-full items-center gap-3 px-6 py-3 text-left transition-colors ${
                      selected === s.id
                        ? "bg-accent shadow-[inset_2px_0_0_#3e6a8c]"
                        : active
                          ? "bg-paper"
                          : "hover:bg-paper/70"
                    }`}
                  >
                    <span className="label-mono w-5 text-[0.6rem] text-steel">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="whitespace-nowrap font-serif text-[0.95rem] italic text-ink">{s.short}</span>
                    <span className="ml-auto hidden whitespace-nowrap text-[0.7rem] text-muted-ink xl:block">{s.category}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-between border-t hairline px-5 py-2.5">
        <p className="label-mono text-[0.55rem] text-muted-ink">
          Fig. 3 — Conceptual 3D model; morphology and scale are schematic, not microscopy.
        </p>
        <span className="label-mono hidden items-center gap-1 text-[0.55rem] text-muted-ink sm:flex">
          <Maximize2 className="h-3 w-3" /> 7 organisms
        </span>
      </div>
    </div>
  );
}
