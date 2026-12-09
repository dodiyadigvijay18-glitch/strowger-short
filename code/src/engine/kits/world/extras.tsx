// ENGINE kits/world/extras: Additional Places (Courtroom, Classroom, Kitchen, Factory, NightMystery, Castle),
// Animals (Snake, Frog, Shark, Penguin, Camel, Deer, Wolf, Spider, Bee),
// and Tech/History/Medical/Weather/Landmark Props + 3D VFX!
import React from 'react';
import * as THREE from 'three';
import type {V3} from '../../core/clock';
import {BoxInk} from './places';

// ==================== EXTRA PLACES ====================

/** 12. Courtroom & Judge Bench */
export const CourtroomEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 10]} />
      <meshStandardMaterial color="#8c5a32" roughness={0.85} />
    </mesh>
    <mesh position={[0, 2.6, -3.7]} receiveShadow>
      <boxGeometry args={[14, 5.2, 0.2]} />
      <meshStandardMaterial color="#b07d4f" roughness={0.9} />
    </mesh>
    <BoxInk pos={[0, 0.65, -2.2]} size={[4.2, 1.3, 1.1]} color="#5c3a21" />
    <BoxInk pos={[0, 1.35, -2.0]} size={[0.45, 0.14, 0.18]} color="#3b2313" />
    <BoxInk pos={[-3.2, 0.45, 0.2]} size={[2.0, 0.9, 0.7]} color="#6b4226" />
    <BoxInk pos={[3.2, 0.45, 0.2]} size={[2.0, 0.9, 0.7]} color="#6b4226" />
  </group>
);

/** 13. School Classroom & Chalkboard */
export const ClassroomEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 10]} />
      <meshStandardMaterial color="#e6ccb2" roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.5, -3.7]} receiveShadow>
      <boxGeometry args={[14, 5.0, 0.2]} />
      <meshStandardMaterial color="#fff3bf" roughness={0.9} />
    </mesh>
    <BoxInk pos={[0, 2.0, -3.55]} size={[4.6, 1.8, 0.08]} color="#2b8a3e" />
    <BoxInk pos={[0, 1.05, -3.5]} size={[4.8, 0.1, 0.18]} color="#8c5a32" />
    {[-2.4, 0, 2.4].map((dx, i) => (
      <BoxInk key={i} pos={[dx, 0.38, -0.5]} size={[1.1, 0.76, 0.65]} color="#b07d4f" />
    ))}
  </group>
);

/** 14. Kitchen & Restaurant */
export const KitchenRestaurantEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[14, 10]} />
      <meshStandardMaterial color="#f8f9fa" roughness={0.85} />
    </mesh>
    <mesh position={[0, 2.5, -3.7]} receiveShadow>
      <boxGeometry args={[14, 5.0, 0.2]} />
      <meshStandardMaterial color="#ffe8cc" roughness={0.9} />
    </mesh>
    <BoxInk pos={[0, 0.48, -2.5]} size={[5.5, 0.96, 1.0]} color="#adb5bd" />
    <BoxInk pos={[-1.6, 0.98, -2.5]} size={[1.2, 0.08, 0.8]} color="#212529" />
    <BoxInk pos={[1.5, 0.98, -2.5]} size={[0.5, 0.28, 0.5]} color="#dee2e6" />
  </group>
);

/** 15. Industrial Factory & Conveyor */
export const FactoryWorkshopEnv: React.FC<{centre: [number, number]; lf?: number}> = ({centre: [cx, cz], lf = 0}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[16, 10]} />
      <meshStandardMaterial color="#868e96" roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.7, -3.7]} receiveShadow>
      <boxGeometry args={[16, 5.4, 0.2]} />
      <meshStandardMaterial color="#495057" roughness={0.9} />
    </mesh>
    <BoxInk pos={[0, 0.45, -2.2]} size={[7.0, 0.7, 0.9]} color="#343a40" />
    <BoxInk pos={[-1.5 + ((lf % 60) / 60) * 3.0, 0.98, -2.2]} size={[0.45, 0.45, 0.45]} color="#f59f00" />
    <mesh position={[-4.5, 2.4, -3.4]} rotation={[0, 0, lf * 0.04]}>
      <torusGeometry args={[0.7, 0.14, 6, 10]} />
      <meshStandardMaterial color="#adb5bd" roughness={0.5} />
    </mesh>
  </group>
);

/** 16. Night Mystery / Horror Alley */
export const NightMysteryEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[20, 14]} />
      <meshStandardMaterial color="#2b2d42" roughness={0.95} />
    </mesh>
    <mesh position={[3.8, 4.2, -5.8]}>
      <sphereGeometry args={[0.9, 16, 16]} />
      <meshBasicMaterial color="#fff3bf" />
    </mesh>
    {[-4.5, 4.5].map((bx, i) => (
      <BoxInk key={i} pos={[bx, 2.5, -4.2]} size={[3.2, 5.0, 2.5]} color="#1b1d2b" />
    ))}
    <group position={[-2.2, 0, -2.5]}>
      <BoxInk pos={[0, 1.5, 0]} size={[0.12, 3.0, 0.12]} color="#212529" />
      <mesh position={[0, 3.1, 0]}>
        <sphereGeometry args={[0.2, 10, 10]} />
        <meshBasicMaterial color="#ffe066" />
      </mesh>
    </group>
  </group>
);

/** 17. Royal Castle / Palace */
export const CastlePalaceEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[18, 12]} />
      <meshStandardMaterial color="#ced4da" roughness={0.9} />
    </mesh>
    <BoxInk pos={[0, 0.02, -0.5]} size={[2.2, 0.02, 8.0]} color="#c92a2a" pad={0.005} />
    <BoxInk pos={[0, 0.9, -3.2]} size={[1.4, 1.8, 1.0]} color="#fcc419" />
    <BoxInk pos={[0, 0.45, -2.8]} size={[1.1, 0.5, 0.8]} color="#c92a2a" />
    {[-4.2, 4.2].map((tx, i) => (
      <BoxInk key={i} pos={[tx, 2.4, -3.5]} size={[1.6, 4.8, 1.6]} color="#868e96" />
    ))}
  </group>
);

// ==================== EXTRA ANIMALS ====================

export const Snake: React.FC<{p: V3; lf?: number; color?: string}> = ({p, lf = 0, color = '#40c057'}) => (
  <group position={p}>
    {Array.from({length: 7}).map((_, i) => (
      <BoxInk key={i} pos={[-i * 0.16, 0.06, Math.sin(lf * 0.25 + i * 0.7) * 0.14]} size={[0.18, 0.1, 0.12]} color={color} pad={0.006} />
    ))}
  </group>
);

export const Frog: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={[p[0], p[1] + Math.abs(Math.sin(lf * 0.15)) * 0.18, p[2]]}>
    <BoxInk pos={[0, 0.1, 0]} size={[0.28, 0.18, 0.26]} color="#51cf66" pad={0.008} />
    <BoxInk pos={[0.08, 0.22, 0.08]} size={[0.08, 0.08, 0.08]} color="#ffffff" pad={0.004} />
    <BoxInk pos={[0.08, 0.22, -0.08]} size={[0.08, 0.08, 0.08]} color="#ffffff" pad={0.004} />
  </group>
);

export const Penguin: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.35, 0]} size={[0.32, 0.56, 0.28]} color="#212529" />
    <BoxInk pos={[0.06, 0.32, 0]} size={[0.24, 0.42, 0.22]} color="#ffffff" pad={0.005} />
    <BoxInk pos={[0.18, 0.52, 0]} size={[0.12, 0.06, 0.08]} color="#ff922b" pad={0.004} />
  </group>
);

export const Shark: React.FC<{p: V3; ry?: number; lf?: number}> = ({p, ry = 0, lf = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.25, 0]} size={[1.35, 0.38, 0.36]} color="#748cab" />
    <BoxInk pos={[0.05, 0.56, 0]} size={[0.26, 0.32, 0.06]} color="#748cab" rot={[0, 0, -0.3]} />
    <BoxInk pos={[-0.78, 0.28, 0]} size={[0.28, 0.38, 0.06]} color="#748cab" rot={[0, Math.sin(lf * 0.25) * 0.35, 0]} />
  </group>
);

export const Camel: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.95, 0]} size={[1.25, 0.56, 0.52]} color="#d4a373" />
    <BoxInk pos={[0, 1.32, 0]} size={[0.42, 0.34, 0.42]} color="#c99762" />
    <BoxInk pos={[0.7, 1.32, 0]} size={[0.24, 0.65, 0.24]} color="#d4a373" rot={[0, 0, -0.35]} />
    {[[-0.45, 0.36, 0.16], [0.45, 0.36, 0.16], [-0.45, 0.36, -0.16], [0.45, 0.36, -0.16]].map(([lx, ly, lz], i) => (
      <BoxInk key={i} pos={[lx, ly, lz]} size={[0.14, 0.72, 0.14]} color="#d4a373" />
    ))}
  </group>
);

export const Bee: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={[p[0], p[1] + Math.sin(lf * 0.3) * 0.08, p[2]]}>
    <BoxInk pos={[0, 0, 0]} size={[0.18, 0.12, 0.12]} color="#ffd43b" pad={0.005} />
    <BoxInk pos={[-0.02, 0, 0]} size={[0.05, 0.13, 0.13]} color="#212529" pad={0.003} />
    <BoxInk pos={[0, 0.08, 0.08]} size={[0.08, 0.02, 0.12]} color="#ffffff" rot={[Math.sin(lf * 0.8) * 0.6, 0, 0]} pad={0.003} />
    <BoxInk pos={[0, 0.08, -0.08]} size={[0.08, 0.02, 0.12]} color="#ffffff" rot={[-Math.sin(lf * 0.8) * 0.6, 0, 0]} pad={0.003} />
  </group>
);

// ==================== EXTRA PROPS (TECH, HISTORY, MEDICAL, VFX, LANDMARKS) ====================

export const RobotBuddy: React.FC<{p: V3; ry?: number; lf?: number}> = ({p, ry = 0, lf = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <BoxInk pos={[0, 0.55, 0]} size={[0.48, 0.56, 0.36]} color="#748cab" />
    <BoxInk pos={[0, 1.05, 0]} size={[0.42, 0.38, 0.34]} color="#adb5bd" />
    <BoxInk pos={[0, 1.06, 0.18]} size={[0.28, 0.14, 0.03]} color="#4dabf7" pad={0.005} />
    <BoxInk pos={[0, 1.32, 0]} size={[0.04, 0.18, 0.04]} color="#e03131" pad={0.004} />
    <BoxInk pos={[-0.32, 0.6 + Math.sin(lf * 0.2) * 0.08, 0]} size={[0.12, 0.42, 0.12]} color="#748cab" />
    <BoxInk pos={[0.32, 0.6 - Math.sin(lf * 0.2) * 0.08, 0]} size={[0.12, 0.42, 0.12]} color="#748cab" />
  </group>
);

export const TreasureChest: React.FC<{p: V3; open?: boolean}> = ({p, open = true}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.24, 0]} size={[0.75, 0.48, 0.5]} color="#8c5a32" />
    <BoxInk pos={[0, 0.52, open ? -0.18 : 0]} size={[0.76, 0.16, 0.52]} color="#6b4226" rot={[open ? -0.6 : 0, 0, 0]} />
    {open && <BoxInk pos={[0, 0.48, 0]} size={[0.62, 0.12, 0.38]} color="#ffd43b" pad={0.006} />}
  </group>
);

export const CrownProp: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.08, 0]} size={[0.32, 0.16, 0.32]} color="#fcc419" pad={0.006} />
    {[-0.1, 0, 0.1].map((cx, i) => (
      <BoxInk key={i} pos={[cx, 0.2, 0.12]} size={[0.06, 0.12, 0.06]} color="#ffd43b" pad={0.004} />
    ))}
  </group>
);

export const GlobeStand: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.1, 0]} size={[0.3, 0.2, 0.3]} color="#5c3a21" pad={0.006} />
    <mesh position={[0, 0.55, 0]} rotation={[0, lf * 0.05, 0]}>
      <sphereGeometry args={[0.32, 16, 16]} />
      <meshStandardMaterial color="#1c7ed6" roughness={0.6} />
    </mesh>
  </group>
);

export const HelicopterProp: React.FC<{p: V3; lf?: number; color?: string}> = ({p, lf = 0, color = '#2f9e44'}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.65, 0]} size={[1.8, 0.85, 0.9]} color={color} />
    <BoxInk pos={[-1.4, 0.7, 0]} size={[1.3, 0.22, 0.22]} color={color} />
    <BoxInk pos={[0.45, 0.72, 0]} size={[0.6, 0.45, 0.82]} color="#74c0fc" pad={0.01} />
    <BoxInk pos={[0, 1.18, 0]} size={[2.8, 0.06, 0.16]} color="#212529" rot={[0, lf * 0.55, 0]} pad={0.006} />
  </group>
);

export const SubmarineProp: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.5, 0.5, 2.8, 16]} />
      <meshStandardMaterial color="#fcc419" roughness={0.5} />
    </mesh>
    <BoxInk pos={[0, 0.65, 0]} size={[0.7, 0.5, 0.4]} color="#f59f00" />
    <BoxInk pos={[0.1, 1.05, 0]} size={[0.1, 0.45, 0.1]} color="#495057" pad={0.006} />
  </group>
);

export const QuestionMark3D: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={[p[0], p[1] + Math.sin(lf * 0.15) * 0.08, p[2]]}>
    <BoxInk pos={[0, 0.45, 0]} size={[0.24, 0.1, 0.1]} color="#ffd43b" pad={0.006} />
    <BoxInk pos={[0.1, 0.32, 0]} size={[0.1, 0.22, 0.1]} color="#ffd43b" pad={0.006} />
    <BoxInk pos={[0, 0.18, 0]} size={[0.1, 0.14, 0.1]} color="#ffd43b" pad={0.006} />
    <BoxInk pos={[0, 0.02, 0]} size={[0.1, 0.1, 0.1]} color="#ffd43b" pad={0.006} />
  </group>
);

export const Exclamation3D: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => (
  <group position={[p[0], p[1] + Math.sin(lf * 0.25) * 0.08, p[2]]}>
    <BoxInk pos={[0, 0.34, 0]} size={[0.12, 0.42, 0.12]} color="#ff4d4f" pad={0.006} />
    <BoxInk pos={[0, 0.02, 0]} size={[0.12, 0.12, 0.12]} color="#ff4d4f" pad={0.006} />
  </group>
);

export const LightningBolt: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0.08, 0.4, 0]} size={[0.14, 0.45, 0.08]} color="#ffd43b" rot={[0, 0, -0.35]} pad={0.006} />
    <BoxInk pos={[-0.04, 0.12, 0]} size={[0.14, 0.45, 0.08]} color="#ffd43b" rot={[0, 0, -0.35]} pad={0.006} />
  </group>
);

export const TajDome: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.8, 0]} size={[3.6, 1.6, 2.4]} color="#f8f9fa" />
    <mesh position={[0, 2.1, 0]}>
      <sphereGeometry args={[0.95, 16, 16]} />
      <meshStandardMaterial color="#ffffff" roughness={0.6} />
    </mesh>
    {[-1.5, 1.5].map((mx, i) => (
      <mesh key={i} position={[mx, 1.4, 0.9]}>
        <cylinderGeometry args={[0.14, 0.18, 2.8, 12]} />
        <meshStandardMaterial color="#f8f9fa" roughness={0.7} />
      </mesh>
    ))}
  </group>
);
