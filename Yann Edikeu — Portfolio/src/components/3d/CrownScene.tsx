"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const RADIUS = 1.12;
const DEG = Math.PI / 180;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeBranch(
  startDeg: number,
  endDeg: number,
  seed: number,
  radialOffset = 0,
) {
  const random = mulberry32(seed);
  const points: THREE.Vector3[] = [];
  const steps = 34;

  for (let index = 0; index <= steps; index += 1) {
    const t = index / steps;
    const angle = (startDeg + (endDeg - startDeg) * t) * DEG;
    const radius =
      RADIUS + radialOffset + Math.sin(t * Math.PI * 3 + seed) * 0.022;
    points.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        Math.sin(angle * 2.2 + seed) * 0.045 + (random() - 0.5) * 0.035,
      ),
    );
  }

  return new THREE.CatmullRomCurve3(points, false, "centripetal");
}

export default function CrownScene({
  color = "#1c56c9",
  spin = 0.12,
  scrollDriven = false,
}: {
  color?: string;
  spin?: number;
  scrollDriven?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const thornsRef = useRef<THREE.InstancedMesh>(null);
  const leavesRef = useRef<THREE.InstancedMesh>(null);
  const progress = useRef(0);
  const targetProgress = useRef(0);

  // Scroll progress is read outside the canvas, then damped inside the frame loop.
  useEffect(() => {
    if (!scrollDriven) return;
    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      targetProgress.current = max > 0 ? window.scrollY / max : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scrollDriven]);

  const thornCurve = useMemo(() => makeBranch(88, 258, 4), []);
  const thornCurveInner = useMemo(() => makeBranch(96, 252, 11, -0.035), []);
  const laurelCurve = useMemo(() => makeBranch(282, 448, 7, 0.008), []);

  const leafGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.055, 0.045, 0.105, 0.145, 0.07, 0.26);
    shape.bezierCurveTo(0.045, 0.33, 0.015, 0.36, 0, 0.365);
    shape.bezierCurveTo(-0.015, 0.36, -0.045, 0.33, -0.07, 0.26);
    shape.bezierCurveTo(-0.105, 0.145, -0.055, 0.045, 0, 0);
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.008,
      bevelEnabled: true,
      bevelSize: 0.004,
      bevelThickness: 0.003,
      bevelSegments: 1,
      curveSegments: 6,
    });
    const position = geometry.attributes.position as THREE.BufferAttribute;
    for (let index = 0; index < position.count; index += 1) {
      const y = position.getY(index);
      position.setZ(index, position.getZ(index) + y * y * 0.22);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  const thornGeometry = useMemo(() => {
    const geometry = new THREE.ConeGeometry(1, 1, 6, 4).translate(0, 0.5, 0);
    const position = geometry.attributes.position as THREE.BufferAttribute;
    for (let index = 0; index < position.count; index += 1) {
      const y = position.getY(index);
      position.setX(index, position.getX(index) + y * y * 0.3);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, []);

  const thornMatrices = useMemo(() => {
    const random = mulberry32(21);
    const matrices: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const direction = new THREE.Vector3();
    const quaternion = new THREE.Quaternion();

    const place = (
      count: number,
      from: number,
      to: number,
      offset: number,
      inward = false,
    ) => {
      for (let index = 0; index < count; index += 1) {
        const t = (index + 0.5) / count;
        const angle = (from + (to - from) * t) * DEG;
        const radius = RADIUS + offset;
        const base = new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          Math.sin(angle * 2.2) * 0.045,
        );

        const outward = inward ? -1 : 1;
        direction
          .set(
            Math.cos(angle) * outward,
            Math.sin(angle) * outward,
            (random() - 0.5) * 1.4,
          )
          .add(
            new THREE.Vector3(
              (random() - 0.5) * 0.45,
              (random() - 0.5) * 0.45,
              0,
            ),
          )
          .normalize();

        quaternion.setFromUnitVectors(up, direction);
        const length = 0.2 + random() * 0.26;
        dummy.position.copy(base);
        dummy.quaternion.copy(quaternion);
        dummy.scale.set(
          0.02 + random() * 0.012,
          length,
          0.02 + random() * 0.012,
        );
        dummy.updateMatrix();
        matrices.push(dummy.matrix.clone());
      }
    };

    place(12, 92, 256, 0.012);
    place(6, 104, 246, -0.042, true);
    place(5, 118, 238, 0.032);

    return matrices;
  }, []);

  const leafMatrices = useMemo(() => {
    const random = mulberry32(31);
    const matrices: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();

    const placeRow = (
      count: number,
      from: number,
      to: number,
      radial: number,
      sizeFrom: number,
      sizeTo: number,
      tilt: number,
    ) => {
      for (let index = 0; index < count; index += 1) {
        const t = (index + 0.5) / count;
        const angle = (from + (to - from) * t) * DEG;
        const radius = RADIUS + radial;
        const base = new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius,
          Math.sin(angle * 2.2) * 0.045,
        );
        base.x += Math.cos(angle) * 0.02;
        base.y += Math.sin(angle) * 0.02;

        const scale =
          (sizeFrom + (sizeTo - sizeFrom) * t) * (0.9 + random() * 0.18);

        dummy.position.copy(base);
        dummy.rotation.set(
          (random() - 0.5) * 0.18,
          tilt + (random() - 0.5) * 0.18,
          angle - Math.PI / 2 + tilt * 0.9,
        );
        dummy.scale.set(scale, scale, scale);
        dummy.updateMatrix();
        matrices.push(dummy.matrix.clone());
      }
    };

    placeRow(14, 288, 446, 0.06, 1.4, 0.85, 0.42);
    placeRow(11, 296, 440, 0.024, 1.08, 0.62, -0.34);
    placeRow(7, 308, 432, 0.098, 0.82, 0.52, 0.62);

    return matrices;
  }, []);

  useLayoutEffect(() => {
    if (thornsRef.current) {
      thornMatrices.forEach((matrix, index) =>
        thornsRef.current!.setMatrixAt(index, matrix),
      );
      thornsRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [thornMatrices]);

  useLayoutEffect(() => {
    if (leavesRef.current) {
      leafMatrices.forEach((matrix, index) =>
        leavesRef.current!.setMatrixAt(index, matrix),
      );
      leavesRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [leafMatrices]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    progress.current = THREE.MathUtils.damp(
      progress.current,
      targetProgress.current,
      3,
      delta,
    );

    const time = state.clock.elapsedTime;
    const baseSpin = scrollDriven ? 0 : time * spin;

    group.rotation.y =
      -0.22 +
      baseSpin +
      progress.current * 0.9 +
      Math.sin(time * 0.11) * 0.035;
    group.rotation.x =
      0.12 + progress.current * 0.24 + Math.sin(time * 0.08) * 0.018;
    group.rotation.z = -0.03 + Math.sin(time * 0.06) * 0.012;
    group.position.y = Math.sin(progress.current * Math.PI) * 0.07;
  });

  const branchMaterial = (
    <meshStandardMaterial color={color} roughness={0.62} metalness={0.18} />
  );

  return (
    <group ref={groupRef} scale={0.98}>
      <ambientLight intensity={0.72} />
      <directionalLight position={[3.5, 5, 5]} intensity={1.35} />
      <directionalLight position={[-4, -2, -4]} intensity={0.45} />

      <mesh>
        <tubeGeometry args={[thornCurve, 220, 0.03, 8, false]} />
        {branchMaterial}
      </mesh>
      <mesh>
        <tubeGeometry args={[thornCurveInner, 200, 0.023, 8, false]} />
        {branchMaterial}
      </mesh>
      <mesh>
        <tubeGeometry args={[laurelCurve, 200, 0.02, 8, false]} />
        {branchMaterial}
      </mesh>

      <instancedMesh
        ref={thornsRef}
        args={[thornGeometry, undefined, thornMatrices.length]}
      >
        <meshStandardMaterial color={color} roughness={0.7} metalness={0.12} />
      </instancedMesh>

      <instancedMesh
        ref={leavesRef}
        args={[leafGeometry, undefined, leafMatrices.length]}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.66}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </instancedMesh>
    </group>
  );
}
