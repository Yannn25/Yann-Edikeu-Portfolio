"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  useFrame,
  useLoader,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import * as THREE from "three";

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
  const progress = useRef(0);
  const target = useRef(0);
  const hover = useRef(false);
  const dragging = useRef(false);
  const hoverRotation = useRef(0);
  const pointer = useRef(new THREE.Vector2());
  const pointerTarget = useRef(new THREE.Vector2());
  const dragRotation = useRef(new THREE.Vector2());
  const dragVelocity = useRef(new THREE.Vector2());
  const lastPointer = useRef(new THREE.Vector2());
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  const { gl } = useThree();

  const texture = useLoader(THREE.TextureLoader, "/images/crown-fallback.png");
  texture.colorSpace = THREE.SRGBColorSpace;

  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(3.7, 3.7, 48, 48);
    const position = plane.attributes.position as THREE.BufferAttribute;
    for (let index = 0; index < position.count; index += 1) {
      const x = position.getX(index) / 1.85;
      const y = position.getY(index) / 1.85;
      position.setZ(
        index,
        0.16 * Math.max(0, 1 - x * x) * Math.max(0, 1 - y * y),
      );
    }
    plane.computeVertexNormals();
    return plane;
  }, []);

  useEffect(() => {
    if (!scrollDriven) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target.current = max > 0 ? window.scrollY / max : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [scrollDriven]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;
    progress.current = THREE.MathUtils.damp(
      progress.current,
      target.current,
      3,
      delta,
    );
    const time = state.clock.elapsedTime;
    if (!dragging.current) {
      dragRotation.current.x += dragVelocity.current.x;
      dragRotation.current.y += dragVelocity.current.y;
      const friction = Math.exp(-2.2 * delta);
      dragVelocity.current.multiplyScalar(friction);
    }

    const hoverAmount = hover.current ? 1 : 0;
    pointer.current.x = THREE.MathUtils.damp(
      pointer.current.x,
      hover.current || dragging.current ? pointerTarget.current.x : 0,
      5,
      delta,
    );
    pointer.current.y = THREE.MathUtils.damp(
      pointer.current.y,
      hover.current || dragging.current ? pointerTarget.current.y : 0,
      5,
      delta,
    );

    const scrollRotation = scrollDriven ? progress.current * Math.PI * 2.4 : 0;
    const idleRotation = scrollDriven ? 0 : time * spin;
    if (hover.current && !dragging.current) {
      hoverRotation.current += delta * 0.18;
    }
    const targetScale = dragging.current ? 1.1 : hoverAmount ? 1.06 : 1;
    group.rotation.y =
      -0.12 +
      idleRotation +
      scrollRotation +
      dragRotation.current.y +
      hoverRotation.current +
      pointer.current.x * 0.3;
    group.rotation.x =
      0.04 +
      progress.current * 0.38 +
      dragRotation.current.x +
      pointer.current.y * -0.38 +
      Math.sin(time * 0.08) * 0.012;
    group.rotation.z = THREE.MathUtils.damp(
      group.rotation.z,
      -pointer.current.x * 0.08,
      3,
      delta,
    );
    group.position.y = THREE.MathUtils.damp(
      group.position.y,
      Math.sin(progress.current * Math.PI) * 0.12 +
        (hover.current ? 0.035 : 0),
      3,
      delta,
    );
    group.scale.setScalar(
      THREE.MathUtils.damp(group.scale.x, targetScale, 5, delta),
    );
    if (materialRef.current) {
      materialRef.current.emissiveIntensity = THREE.MathUtils.damp(
        materialRef.current.emissiveIntensity,
        hover.current ? 0.16 : 0.025,
        4,
        delta,
      );
    }
  });

  const updatePointer = (event: PointerEvent) => {
    const bounds = gl.domElement.getBoundingClientRect();
    pointerTarget.current.set(
      ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    );
  };

  const onPointerDown = (event: ThreeEvent<PointerEvent>) => {
    dragging.current = true;
    lastPointer.current.set(event.nativeEvent.clientX, event.nativeEvent.clientY);
    dragVelocity.current.set(0, 0);
    gl.domElement.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: ThreeEvent<PointerEvent>) => {
    updatePointer(event.nativeEvent);
    if (!dragging.current) return;
    const current = new THREE.Vector2(
      event.nativeEvent.clientX,
      event.nativeEvent.clientY,
    );
    const delta = current.clone().sub(lastPointer.current);
    dragRotation.current.y += delta.x * 0.008;
    dragRotation.current.x = THREE.MathUtils.clamp(
      dragRotation.current.x + delta.y * 0.008,
      -1.2,
      1.2,
    );
    dragVelocity.current.set(delta.y * 0.0007, delta.x * 0.0007);
    lastPointer.current.copy(current);
  };

  const onPointerUp = (event: ThreeEvent<PointerEvent>) => {
    dragging.current = false;
    if (gl.domElement.hasPointerCapture(event.pointerId)) {
      gl.domElement.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <group ref={groupRef} scale={1}>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 4, 6]} intensity={1.1} />
      <directionalLight position={[-4, -2, -3]} intensity={0.35} />
      <mesh
        geometry={geometry}
        onPointerOver={(event) => {
          hover.current = true;
          updatePointer(event.nativeEvent);
        }}
        onPointerOut={() => {
          hover.current = false;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <meshStandardMaterial
          ref={materialRef}
          map={texture}
          color={color}
          emissive={color}
          emissiveIntensity={0.025}
          alphaTest={0.08}
          side={THREE.DoubleSide}
          roughness={0.62}
          metalness={0.06}
        />
      </mesh>
    </group>
  );
}
