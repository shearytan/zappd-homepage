"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Suspense, useEffect, type ReactNode } from "react";
import type { RobotPartId } from "@/lib/robot-parts";

const metal = "#e1e2dc";
const darkMetal = "#818783";
const jointMetal = "#343b3b";
const accent = "#ffe44d";

type RobotCanvasProps = {
  wireframe: boolean;
  selectedPart: RobotPartId | null;
  onSelectPart: (part: RobotPartId) => void;
  onHoverPart: (part: RobotPartId | null) => void;
  onInteraction: () => void;
  controlsEnabled: boolean;
  autoRotate: boolean;
  mobile: boolean;
  resetVersion: number;
};

type PartGroupProps = {
  id: RobotPartId;
  selectedPart: RobotPartId | null;
  onSelectPart: (part: RobotPartId) => void;
  onHoverPart: (part: RobotPartId | null) => void;
  children: ReactNode;
};

function PartGroup({ id, selectedPart, onSelectPart, onHoverPart, children }: PartGroupProps) {
  const highlighted = selectedPart === id;
  return (
    <group
      onPointerOver={(event) => { event.stopPropagation(); onHoverPart(id); }}
      onPointerOut={(event) => { event.stopPropagation(); onHoverPart(null); }}
      onClick={(event) => { event.stopPropagation(); onSelectPart(id); }}
    >
      {children}
      {highlighted && <mesh visible={false}><sphereGeometry args={[0.01]}/><meshBasicMaterial color={accent}/></mesh>}
    </group>
  );
}

function Arm({ wireframe, selectedPart, onSelectPart, onHoverPart }: Omit<RobotCanvasProps, "onInteraction" | "controlsEnabled" | "autoRotate" | "mobile" | "resetVersion">) {
  const highlighted = (part: RobotPartId) => selectedPart === part ? accent : null;
  const bodyMaterial = (part: RobotPartId, baseColor: string, metalness = 0.82) => (
    <meshStandardMaterial color={highlighted(part) ?? baseColor} metalness={metalness} roughness={0.24} wireframe={wireframe}/>
  );
  const groupProps = { selectedPart, onSelectPart, onHoverPart };

  return (
    <group position={[0, -0.08, 0]}>
      <PartGroup id="base" {...groupProps}>
        <mesh position={[0, -1.34, 0]} castShadow receiveShadow><cylinderGeometry args={[0.82, 0.94, 0.22, 48]}/>{bodyMaterial("base", darkMetal)}</mesh>
        <mesh position={[0, -1.18, 0]} castShadow><cylinderGeometry args={[0.48, 0.63, 0.2, 48]}/>{bodyMaterial("base", metal)}</mesh>
        <mesh position={[0, -1.02, 0]} castShadow><cylinderGeometry args={[0.29, 0.43, 0.23, 48]}/>{bodyMaterial("base", darkMetal)}</mesh>
      </PartGroup>
      <group position={[0, -0.91, 0]}>
        <PartGroup id="shoulder" {...groupProps}>
          <mesh castShadow><sphereGeometry args={[0.32, 32, 32]}/>{bodyMaterial("shoulder", jointMetal, 0.92)}</mesh>
          <mesh position={[0, 0, 0.285]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.16, 0.16, 0.055, 32]}/>{bodyMaterial("shoulder", darkMetal)}</mesh>
          <mesh position={[0, 0, 0.32]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.055, 0.055, 0.06, 24]}/><meshStandardMaterial color={accent} metalness={0.7} roughness={0.23}/></mesh>
        </PartGroup>
        <PartGroup id="upper-link" {...groupProps}>
          <mesh position={[0, 0.48, 0]} rotation={[0, 0, -0.31]} castShadow><cylinderGeometry args={[0.18, 0.23, 0.99, 32]}/>{bodyMaterial("upper-link", metal)}</mesh>
          <mesh position={[0, 0.47, 0.2]} rotation={[0, 0, -0.31]}><cylinderGeometry args={[0.085, 0.1, 0.82, 24]}/>{bodyMaterial("upper-link", darkMetal, 0.9)}</mesh>
          <mesh position={[0.08, 0.52, -0.15]} rotation={[0, 0, -0.31]}><boxGeometry args={[0.12, 0.66, 0.06]}/><meshStandardMaterial color={highlighted("upper-link") ?? "#aeb2ad"} metalness={0.76} roughness={0.3} wireframe={wireframe}/></mesh>
        </PartGroup>
        <group position={[-0.29, 0.98, 0]} rotation={[0, 0, -0.56]}>
          <PartGroup id="elbow" {...groupProps}>
            <mesh castShadow><sphereGeometry args={[0.28, 32, 32]}/>{bodyMaterial("elbow", jointMetal, 0.92)}</mesh>
            <mesh position={[0, 0, 0.25]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.07, 32]}/>{bodyMaterial("elbow", darkMetal)}</mesh>
            <mesh position={[0, 0, 0.295]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.045, 0.045, 0.075, 24]}/><meshStandardMaterial color={accent} metalness={0.7} roughness={0.23}/></mesh>
          </PartGroup>
          <PartGroup id="forearm" {...groupProps}>
            <mesh position={[0, 0.49, 0]} rotation={[0, 0, -0.13]} castShadow><cylinderGeometry args={[0.14, 0.19, 0.98, 32]}/>{bodyMaterial("forearm", metal)}</mesh>
            <mesh position={[0, 0.51, 0.15]} rotation={[0, 0, -0.13]}><cylinderGeometry args={[0.055, 0.075, 0.83, 20]}/>{bodyMaterial("forearm", darkMetal, 0.91)}</mesh>
            <mesh position={[0.055, 0.5, -0.11]} rotation={[0, 0, -0.13]}><boxGeometry args={[0.085, 0.65, 0.045]}/><meshStandardMaterial color={highlighted("forearm") ?? "#acb0aa"} metalness={0.76} roughness={0.3} wireframe={wireframe}/></mesh>
          </PartGroup>
          <group position={[-0.08, 0.97, 0]} rotation={[0, 0, 0.45]}>
            <PartGroup id="wrist" {...groupProps}>
              <mesh castShadow><sphereGeometry args={[0.22, 32, 32]}/>{bodyMaterial("wrist", jointMetal, 0.92)}</mesh>
              <mesh position={[0, 0, 0.19]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.055, 28]}/>{bodyMaterial("wrist", darkMetal)}</mesh>
            </PartGroup>
            <mesh position={[0, 0.26, 0]}><cylinderGeometry args={[0.1, 0.14, 0.48, 28]}/>{bodyMaterial("wrist", metal)}</mesh>
            <PartGroup id="gripper" {...groupProps}>
              <mesh position={[0, 0.56, 0.02]} castShadow><boxGeometry args={[0.4, 0.18, 0.3]}/>{bodyMaterial("gripper", darkMetal)}</mesh>
              <mesh position={[-0.2, 0.75, 0]} rotation={[0, 0, -0.22]} castShadow><boxGeometry args={[0.1, 0.42, 0.12]}/>{bodyMaterial("gripper", metal)}</mesh>
              <mesh position={[0.2, 0.75, 0]} rotation={[0, 0, 0.22]} castShadow><boxGeometry args={[0.1, 0.42, 0.12]}/>{bodyMaterial("gripper", metal)}</mesh>
              <mesh position={[-0.2, 0.55, 0.08]}><cylinderGeometry args={[0.025, 0.025, 0.06, 16]}/><meshStandardMaterial color={accent} metalness={0.65} roughness={0.25} wireframe={wireframe}/></mesh>
              <mesh position={[0.2, 0.55, 0.08]}><cylinderGeometry args={[0.025, 0.025, 0.06, 16]}/><meshStandardMaterial color={accent} metalness={0.65} roughness={0.25} wireframe={wireframe}/></mesh>
            </PartGroup>
          </group>
        </group>
      </group>
      <mesh position={[0, -1.28, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.7, 0.012, 8, 72]}/><meshBasicMaterial color={accent} transparent opacity={wireframe ? 0.72 : 0.2}/></mesh>
    </group>
  );
}

function Scene({ wireframe, selectedPart, onSelectPart, onHoverPart, onInteraction, controlsEnabled, autoRotate }: RobotCanvasProps) {
  const invalidate = useThree((state) => state.invalidate);

  useFrame(() => {
    if (autoRotate) invalidate();
  });
  useEffect(() => { invalidate(); }, [autoRotate, invalidate]);

  return (
    <>
      <ambientLight intensity={0.82}/>
      <directionalLight position={[4, 7, 5]} intensity={4.1} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
      <directionalLight position={[-4, 2, -3]} color="#ffe44d" intensity={2.3}/>
      <pointLight position={[2, 1, 4]} color="#dbe8e5" intensity={38} distance={8}/>
      <gridHelper args={[8, 32, "#4f492d", "#29271f"]} position={[0, -1.49, 0]}/>
      <Arm wireframe={wireframe} selectedPart={selectedPart} onSelectPart={onSelectPart} onHoverPart={onHoverPart}/>
      <OrbitControls
        makeDefault
        enabled={controlsEnabled}
        enablePan={false}
        minDistance={3.8}
        maxDistance={8.4}
        target={[0, 0.12, 0]}
        autoRotate={autoRotate}
        autoRotateSpeed={0.28}
        onStart={onInteraction}
        onChange={() => invalidate()}
      />
    </>
  );
}

export function RobotCanvas({ onReady, ...props }: RobotCanvasProps & { onReady: () => void }) {
  return (
    <Canvas
      key={props.resetVersion}
      camera={{ position: [3.5, 2.5, 4.2], fov: 40 }}
      dpr={props.mobile ? [1, 1.15] : [1, 1.4]}
      frameloop="demand"
      shadows
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      onCreated={({ invalidate }) => { invalidate(); onReady(); }}
    >
      <Suspense fallback={null}><Scene {...props}/></Suspense>
    </Canvas>
  );
}
