"use client";

import React, { useRef, useMemo, Suspense, useEffect, Component } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";

const R = 2;
const ORBIT_RADIUS = 2.85;
const ORBIT_SPEED = 0.08;

/* ── Procedural Earth (no textures) ── */
const PROC_VERT = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PROC_FRAG = `
  uniform vec3 sunDir;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  void main() {
    vec3 n = normalize(vNormal);
    float NdotL = dot(n, sunDir);
    float wrap = NdotL * 0.5 + 0.5;
    float lit = smoothstep(0.0, 0.5, wrap);
    vec2 uv = vUv * vec2(8.0, 4.0);
    float n1 = noise(uv);
    float n2 = noise(uv * 2.3 + 1.5);
    float land = smoothstep(0.45, 0.55, n1) * smoothstep(0.4, 0.6, n2);
    float ocean = 1.0 - land * 0.7;
    float base = mix(0.25, 0.7, ocean);
    float shade = mix(0.15, base, lit);
    shade = mix(shade, base * 1.1, land * lit);
    gl_FragColor = vec4(vec3(shade), 1.0);
  }
`;

const CLOUD_FRAG = `
  varying vec2 vUv;
  varying vec3 vNormal;
  uniform float time;
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    v += noise(p) * 0.5;
    v += noise(p * 2.2 + 1.3) * 0.25;
    v += noise(p * 4.5 + 2.1) * 0.125;
    v += noise(p * 8.0 + time * 0.02) * 0.0625;
    return v;
  }
  void main() {
    vec2 uv = vUv * vec2(10.0, 5.0);
    float n = fbm(uv);
    float cloud = smoothstep(0.25, 0.5, n) * smoothstep(0.85, 0.55, n);
    cloud = pow(cloud, 0.7);
    vec3 nNorm = normalize(vNormal);
    float facing = max(dot(nNorm, vec3(0.0, 0.0, 1.0)), 0.0);
    cloud *= 0.5 + 0.5 * facing;
    float vol = cloud * 0.85;
    gl_FragColor = vec4(1.0, 1.0, 1.0, vol);
  }
`;

function ProceduralEarth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const sunDir = useRef(new THREE.Vector3(0.5, 0.3, 0.8).normalize());
  const earthMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { sunDir: { value: sunDir.current } },
        vertexShader: PROC_VERT,
        fragmentShader: PROC_FRAG,
      }),
    []
  );
  const cloudMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: PROC_VERT,
        fragmentShader: CLOUD_FRAG,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    []
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (earthRef.current) earthRef.current.rotation.y -= delta * ((2 * Math.PI) / 120);
    if (cloudsRef.current) cloudsRef.current.rotation.y -= delta * ((2 * Math.PI) / 100);
    const sunAngle = t * ((2 * Math.PI) / 300);
    sunDir.current.set(
      Math.cos(sunAngle) * 0.5, 0.3, 0.8 + Math.sin(sunAngle) * 0.2
    ).normalize();
    earthMat.uniforms.sunDir.value.copy(sunDir.current);
    if (cloudMat.uniforms.time) cloudMat.uniforms.time.value = t;
  });

  return (
    <>
      <directionalLight position={[5, 4, 10]} intensity={0.8} />
      <mesh ref={earthRef} material={earthMat}>
        <sphereGeometry args={[R, 64, 64]} />
      </mesh>
      <mesh ref={cloudsRef} material={cloudMat}>
        <sphereGeometry args={[R * 1.012, 64, 64]} />
      </mesh>
    </>
  );
}

/* ── Low-orbit camera ── */
function LowOrbitCamera() {
  const { camera } = useThree();
  useFrame((state) => {
    const t = state.clock.elapsedTime * ORBIT_SPEED;
    camera.position.set(
      Math.sin(t) * ORBIT_RADIUS,
      0.15,
      Math.cos(t) * ORBIT_RADIUS
    );
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  });
  return null;
}

/* ── Earth surface shader (textured) ── */
const VERT = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormal = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
    vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = `
  uniform sampler2D dayMap;
  uniform sampler2D nightMap;
  uniform vec3 sunDir;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 day = texture2D(dayMap, vUv).rgb;
    vec3 night = texture2D(nightMap, vUv).rgb;
    float NdotL = dot(n, sunDir);
    float wrap = NdotL * 0.5 + 0.5;
    float lit = smoothstep(0.0, 0.55, wrap);
    vec3 darkSide = day * 0.2 + night * 0.5;
    vec3 litSide = day * 0.85;
    vec3 color = mix(darkSide, litSide, lit);
    float lum = dot(color, vec3(0.299, 0.587, 0.114));
    lum = pow(lum, 0.95);
    color = vec3(lum);
    gl_FragColor = vec4(color, 1.0);
  }
`;

/* ── Procedural volumetric clouds (no texture) ── */
function ProceduralCloudLayer() {
  const cloudsRef = useRef<THREE.Mesh>(null);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { time: { value: 0 } },
        vertexShader: VERT,
        fragmentShader: CLOUD_FRAG,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      }),
    []
  );
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (cloudsRef.current) cloudsRef.current.rotation.y -= delta * ((2 * Math.PI) / 100);
    mat.uniforms.time.value = t;
  });
  return (
    <mesh ref={cloudsRef} material={mat}>
      <sphereGeometry args={[R * 1.014, 64, 64]} />
    </mesh>
  );
}

/* ── Main Earth component ── */
function Earth() {
  const earthRef = useRef<THREE.Mesh>(null);
  const dirLightRef = useRef<THREE.DirectionalLight>(null);
  const flashLightRef = useRef<THREE.PointLight>(null);
  const flashV = useRef(0);
  const lastFlashT = useRef(0);

  const textures = useLoader(THREE.TextureLoader, [
    "/textures/earth_day.jpg",
    "/textures/earth_night.jpg",
  ]) as THREE.Texture[];

  const [dayTex, nightTex] = textures;

  const earthMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          dayMap: { value: dayTex },
          nightMap: { value: nightTex },
          sunDir: { value: new THREE.Vector3(0, 0, 1).normalize() },
        },
        vertexShader: VERT,
        fragmentShader: FRAG,
      }),
    [dayTex, nightTex]
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (earthRef.current) earthRef.current.rotation.y -= delta * ((2 * Math.PI) / 120);

    const sunAngle = t * ((2 * Math.PI) / 300);
    earthMat.uniforms.sunDir.value.set(
      Math.cos(sunAngle) * 0.5, 0.3, 0.8 + Math.sin(sunAngle) * 0.2
    ).normalize();
    if (dirLightRef.current) {
      dirLightRef.current.position.set(Math.cos(sunAngle) * 6, 4, 10);
    }

    // Subtle storm flash — single, infrequent, gentle
    if (flashV.current > 0) {
      flashV.current = Math.max(0, flashV.current - delta * 4);
    } else if (t - lastFlashT.current > 8 + Math.random() * 12) {
      lastFlashT.current = t;
      flashV.current = 0.6 + Math.random() * 0.4;
    }
    if (flashLightRef.current) {
      flashLightRef.current.intensity = flashV.current * 1.5;
      // Move flash to different positions occasionally
      if (flashV.current > 0.9) {
        flashLightRef.current.position.set(
          (Math.random() - 0.5) * 3,
          (Math.random() - 0.5) * 2,
          1.5 + Math.random()
        );
      }
    }
  });

  return (
    <>
      <directionalLight ref={dirLightRef} position={[5, 4, 10]} intensity={0.7} />

      <mesh ref={earthRef} material={earthMat}>
        <sphereGeometry args={[R, 64, 64]} />
      </mesh>

      <ProceduralCloudLayer />

      {/* Subtle storm flash light */}
      <pointLight
        ref={flashLightRef}
        position={[1.8, 0.8, 1.5]}
        intensity={0}
        color="#ddeeff"
        distance={4}
        decay={2}
      />

    </>
  );
}

function Starfield() {
  const count = 1000;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 30 + Math.random() * 50;
      arr[i] = r * Math.sin(phi) * Math.cos(theta);
      arr[i + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#ffffff"
        transparent
        opacity={0.22}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SimpleSphere() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.15;
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[R, 32, 32]} />
      <meshStandardMaterial color="#2a3a50" roughness={0.85} metalness={0.15} />
    </mesh>
  );
}

function OnReady({ onReady, children }: { onReady?: () => void; children: React.ReactNode }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return <>{children}</>;
}

class SceneErrorBoundary extends Component<{ fallback: React.ReactNode; children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function GlobeScene({ onReady }: { onReady?: () => void } = {}) {
  return (
    <Canvas
      camera={{ position: [0, 0, ORBIT_RADIUS], fov: 52 }}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      dpr={1}
      frameloop="always"
      style={{ width: "100%", height: "100%", display: "block" }}
      onCreated={({ gl }) => gl.setClearColor("#000000")}
    >
      <color attach="background" args={["#000000"]} />
      <LowOrbitCamera />
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 4, 10]} intensity={0.6} />
      <Suspense fallback={<SimpleSphere />}>
        <SceneErrorBoundary fallback={<ProceduralEarth />}>
          <OnReady onReady={onReady}>
            <Earth />
          </OnReady>
        </SceneErrorBoundary>
      </Suspense>
      <Starfield />
    </Canvas>
  );
}
