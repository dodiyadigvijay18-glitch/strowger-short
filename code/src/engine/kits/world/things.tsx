// ENGINE kits/world/things: Small-to-Big Everyday & Iconic 3D Things (Phone, Laptop, Money, Trophy -> Car, Bus, Airplane, Rocket, Ship, Lighthouse).
import React from 'react';
import type {V3} from '../../core/clock';
import {BoxInk} from './places';

// ---- SMALL THINGS ----
export const PhoneProp: React.FC<{p: V3; rot?: V3}> = ({p, rot = [0, 0, 0]}) => (
  <group position={p} rotation={rot}>
    <BoxInk pos={[0, 0, 0]} size={[0.14, 0.26, 0.02]} color="#212529" pad={0.005} />
    <BoxInk pos={[0, 0, 0.012]} size={[0.11, 0.21, 0.005]} color="#4dabf7" pad={0.002} />
  </group>
);

export const LaptopProp: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.02, 0]} size={[0.45, 0.03, 0.32]} color="#adb5bd" pad={0.008} />
    <BoxInk pos={[0, 0.18, -0.15]} size={[0.45, 0.3, 0.025]} color="#495057" rot={[-0.2, 0, 0]} pad={0.008} />
    <BoxInk pos={[0, 0.18, -0.135]} size={[0.4, 0.24, 0.01]} color="#74c0fc" rot={[-0.2, 0, 0]} pad={0.003} />
  </group>
);

export const MoneyStack: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.04, 0]} size={[0.32, 0.08, 0.16]} color="#2f9e44" pad={0.006} />
    <BoxInk pos={[0.02, 0.12, 0]} size={[0.32, 0.08, 0.16]} color="#40c057" pad={0.006} />
    <BoxInk pos={[0, 0.12, 0]} size={[0.06, 0.09, 0.17]} color="#f8f9fa" pad={0.004} />
  </group>
);

export const TrophyProp: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.06, 0]} size={[0.24, 0.12, 0.24]} color="#5c3a21" pad={0.006} />
    <BoxInk pos={[0, 0.2, 0]} size={[0.08, 0.18, 0.08]} color="#fcc419" pad={0.005} />
    <mesh position={[0, 0.38, 0]}>
      <cylinderGeometry args={[0.16, 0.08, 0.24, 14]} />
      <meshStandardMaterial color="#ffd43b" roughness={0.3} />
    </mesh>
  </group>
);

export const BookProp: React.FC<{p: V3; color?: string}> = ({p, color = '#e03131'}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.05, 0]} size={[0.28, 0.08, 0.36]} color={color} pad={0.006} />
    <BoxInk pos={[0.01, 0.05, 0]} size={[0.25, 0.06, 0.33]} color="#fdf9f0" pad={0.003} />
  </group>
);

export const MicroscopeProp: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.04, 0]} size={[0.24, 0.08, 0.28]} color="#dee2e6" pad={0.006} />
    <BoxInk pos={[0, 0.22, -0.08]} size={[0.08, 0.32, 0.08]} color="#495057" pad={0.005} />
    <BoxInk pos={[0, 0.32, 0.04]} size={[0.08, 0.24, 0.08]} color="#adb5bd" rot={[0.4, 0, 0]} pad={0.005} />
  </group>
);

// ---- MEDIUM THINGS ----
export const CampfireProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.06, 0]} size={[0.6, 0.1, 0.14]} color="#6b4226" rot={[0, 0.5, 0]} />
    <BoxInk pos={[0, 0.06, 0]} size={[0.6, 0.1, 0.14]} color="#6b4226" rot={[0, -0.5, 0]} />
    <mesh position={[0, 0.28 + Math.sin(lf * 0.3) * 0.04, 0]}>
      <coneGeometry args={[0.2, 0.45, 8]} />
      <meshBasicMaterial color="#ff922b" />
    </mesh>
    <mesh position={[0, 0.24, 0]}>
      <coneGeometry args={[0.12, 0.3, 8]} />
      <meshBasicMaterial color="#ffd43b" />
    </mesh>
  </group>
);

export const TentProp: React.FC<{p: V3; color?: string}> = ({p, color = '#fd7e14'}) => (
  <mesh position={[p[0], p[1] + 0.75, p[2]]} castShadow>
    <coneGeometry args={[1.25, 1.5, 4]} />
    <meshStandardMaterial color={color} roughness={0.85} />
  </mesh>
);

export const BicycleProp: React.FC<{p: V3; ry?: number; color?: string}> = ({p, ry = 0, color = '#e03131'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    {[-0.45, 0.45].map((wx, i) => (
      <mesh key={i} position={[wx, 0.32, 0]}>
        <torusGeometry args={[0.3, 0.05, 8, 16]} />
        <meshStandardMaterial color="#212529" roughness={0.7} />
      </mesh>
    ))}
    <BoxInk pos={[0, 0.48, 0]} size={[0.85, 0.08, 0.08]} color={color} pad={0.005} />
    <BoxInk pos={[0.36, 0.68, 0]} size={[0.08, 0.42, 0.08]} color="#adb5bd" pad={0.005} />
  </group>
);

// ---- BIG THINGS ----
export const BusProp: React.FC<{p: V3; ry?: number; color?: string}> = ({p, ry = 0, color = '#fcc419'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.95, 0]} size={[4.2, 1.4, 1.5]} color={color} />
    <BoxInk pos={[0, 1.15, 0.76]} size={[3.6, 0.48, 0.04]} color="#74c0fc" pad={0.008} />
    {[-1.3, 1.3].map((wx, i) => (
      <mesh key={i} position={[wx, 0.28, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.28, 0.28, 1.56, 14]} />
        <meshStandardMaterial color="#212529" roughness={0.7} />
      </mesh>
    ))}
  </group>
);

export const AirplaneProp: React.FC<{p: V3; ry?: number; color?: string}> = ({p, ry = 0, color = '#f8f9fa'}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.45, 0.45, 3.6, 16]} />
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
    <BoxInk pos={[0, 0, 0]} size={[0.9, 0.08, 3.8]} color="#1c7ed6" />
    <BoxInk pos={[-1.4, 0.55, 0]} size={[0.55, 0.85, 0.08]} color="#e03131" />
  </group>
);

export const RocketProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={p}>
    <mesh position={[0, 1.6, 0]} castShadow>
      <cylinderGeometry args={[0.45, 0.55, 2.4, 16]} />
      <meshStandardMaterial color="#f8f9fa" roughness={0.5} />
    </mesh>
    <mesh position={[0, 3.1, 0]}>
      <coneGeometry args={[0.45, 0.85, 16]} />
      <meshStandardMaterial color="#e03131" roughness={0.5} />
    </mesh>
    <mesh position={[0, 1.6, 0.46]}>
      <sphereGeometry args={[0.18, 12, 12]} />
      <meshBasicMaterial color="#74c0fc" />
    </mesh>
    <mesh position={[0, 0.2 + Math.sin(lf * 0.4) * 0.08, 0]} rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[0.35, 0.8, 10]} />
      <meshBasicMaterial color="#ff922b" />
    </mesh>
  </group>
);

export const BoatShipProp: React.FC<{p: V3; ry?: number; lf?: number}> = ({p, ry = 0, lf = 0}) => (
  <group position={[p[0], p[1] + Math.sin(lf * 0.1) * 0.05, p[2]]} rotation={[0, ry, Math.sin(lf * 0.1) * 0.03]}>
    <BoxInk pos={[0, 0.35, 0]} size={[3.4, 0.7, 1.3]} color="#d93829" />
    <BoxInk pos={[-0.3, 0.95, 0]} size={[1.8, 0.65, 0.95]} color="#f8f9fa" />
    <BoxInk pos={[0.2, 1.5, 0]} size={[0.25, 0.55, 0.25]} color="#212529" />
  </group>
);

export const LighthouseProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={p}>
    <mesh position={[0, 2.0, 0]} castShadow>
      <cylinderGeometry args={[0.45, 0.75, 4.0, 14]} />
      <meshStandardMaterial color="#f8f9fa" roughness={0.7} />
    </mesh>
    <mesh position={[0, 2.0, 0]}>
      <cylinderGeometry args={[0.58, 0.64, 0.8, 14]} />
      <meshStandardMaterial color="#e03131" roughness={0.7} />
    </mesh>
    <mesh position={[0, 4.2, 0]}>
      <sphereGeometry args={[0.36, 12, 12]} />
      <meshBasicMaterial color="#fff3bf" />
    </mesh>
    <mesh position={[1.4, 4.2, 0]} rotation={[0, lf * 0.08, Math.PI / 2]}>
      <coneGeometry args={[0.6, 2.4, 12, 1, true]} />
      <meshBasicMaterial color="#fff3bf" transparent opacity={0.18} depthWrite={false} side={THREE.DoubleSide} />
    </mesh>
  </group>
);
