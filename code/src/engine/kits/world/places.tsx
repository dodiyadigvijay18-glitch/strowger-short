// ENGINE kits/world/places: Reusable 3D World Places & Biomes (Toon-World Inked Style).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../core/clock';
import {INK} from '../../look/ink';
import {drawSign} from '../../look/draw';

const mInk = new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide});

export function BoxInk({
  pos,
  size,
  color,
  rot = [0, 0, 0],
  pad = 0.015,
}: {
  pos: V3;
  size: V3;
  color: string;
  rot?: V3;
  pad?: number;
}) {
  return (
    <group position={pos} rotation={rot}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial color={color} roughness={0.85} />
      </mesh>
      <mesh material={mInk}>
        <boxGeometry args={[size[0] + pad, size[1] + pad, size[2] + pad]} />
      </mesh>
    </group>
  );
}

/** 1. Lush Forest & River */
export const ForestEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 18]} />
      <meshStandardMaterial color="#589c34" roughness={0.95} />
    </mesh>
    <mesh position={[0, 0.02, -1.8]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[24, 1.4]} />
      <meshStandardMaterial color="#4dabf7" roughness={0.3} />
    </mesh>
    {[-6, -3.5, -1, 2, 4.8, 6.8].map((tx, i) => (
      <group key={i} position={[tx, 0, -3.8 - (i % 2) * 1.2]}>
        <BoxInk pos={[0, 0.7, 0]} size={[0.28, 1.4, 0.28]} color="#6b4226" />
        <mesh position={[0, 1.85, 0]} castShadow>
          <coneGeometry args={[0.95, 2.2, 8]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#2b8a3e' : '#37b24d'} roughness={0.85} />
        </mesh>
      </group>
    ))}
  </group>
);

/** 2. Desert Dunes, Pyramids & Cacti */
export const DesertEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 18]} />
      <meshStandardMaterial color="#f2c97d" roughness={0.95} />
    </mesh>
    {/* Pyramids */}
    <mesh position={[-4.5, 2.0, -5.8]} rotation={[0, 0.4, 0]}>
      <coneGeometry args={[3.4, 4.0, 4]} />
      <meshStandardMaterial color="#e0a952" roughness={0.9} />
    </mesh>
    <mesh position={[4.2, 1.4, -5.2]} rotation={[0, 0.2, 0]}>
      <coneGeometry args={[2.4, 2.8, 4]} />
      <meshStandardMaterial color="#d49b42" roughness={0.9} />
    </mesh>
    {/* Cacti */}
    {[-2.5, 2.2, 5.5].map((kx, i) => (
      <group key={i} position={[kx, 0, -2.6]}>
        <BoxInk pos={[0, 0.75, 0]} size={[0.24, 1.5, 0.24]} color="#2f9e44" />
        <BoxInk pos={[-0.26, 0.9, 0]} size={[0.3, 0.18, 0.18]} color="#2f9e44" />
        <BoxInk pos={[-0.36, 1.15, 0]} size={[0.18, 0.45, 0.18]} color="#2f9e44" />
      </group>
    ))}
  </group>
);

/** 3. Snowy Mountain & Pine Cabin */
export const SnowMountainEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 18]} />
      <meshStandardMaterial color="#edf2ff" roughness={0.85} />
    </mesh>
    {[-5, 0, 5].map((mx, i) => (
      <group key={i} position={[mx, 0, -6.0]}>
        <mesh position={[0, 2.4, 0]}>
          <coneGeometry args={[3.2, 4.8, 6]} />
          <meshStandardMaterial color="#748cab" roughness={0.9} />
        </mesh>
        <mesh position={[0, 3.7, 0]}>
          <coneGeometry args={[1.5, 2.2, 6]} />
          <meshStandardMaterial color="#ffffff" roughness={0.7} />
        </mesh>
      </group>
    ))}
    {[-3.2, 3.4].map((tx, i) => (
      <group key={i} position={[tx, 0, -3.2]}>
        <BoxInk pos={[0, 0.5, 0]} size={[0.22, 1.0, 0.22]} color="#5c3a21" />
        <mesh position={[0, 1.4, 0]}>
          <coneGeometry args={[0.8, 1.6, 8]} />
          <meshStandardMaterial color="#ffffff" roughness={0.8} />
        </mesh>
      </group>
    ))}
  </group>
);

/** 4. Sunny Beach, Ocean Waves & Palm Trees */
export const BeachOceanEnv: React.FC<{centre: [number, number]; lf?: number}> = ({centre: [cx, cz], lf = 0}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 1.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 10]} />
      <meshStandardMaterial color="#f5d598" roughness={0.95} />
    </mesh>
    <mesh position={[0, 0.02, -4.5 + Math.sin(lf * 0.08) * 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[24, 8]} />
      <meshStandardMaterial color="#228be6" roughness={0.3} />
    </mesh>
    {[-4.5, 4.5].map((px, i) => (
      <group key={i} position={[px, 0, -1.8]}>
        <BoxInk pos={[0, 1.2, 0]} size={[0.22, 2.4, 0.22]} color="#8c5a32" rot={[0, 0, i === 0 ? -0.15 : 0.15]} />
        {[0, 1.2, 2.4, 3.6, 4.8].map((a, j) => (
          <BoxInk key={j} pos={[Math.cos(a) * 0.6, 2.45, Math.sin(a) * 0.6]} size={[0.9, 0.08, 0.3]} color="#40c057" rot={[0, -a, -0.25]} />
        ))}
      </group>
    ))}
  </group>
);

/** 5. Outer Space Station & Glowing Planet */
export const SpaceStationEnv: React.FC<{centre: [number, number]; lf?: number}> = ({centre: [cx, cz], lf = 0}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[18, 12]} />
      <meshStandardMaterial color="#3b4252" roughness={0.7} />
    </mesh>
    <mesh position={[0, 3.2, -5.5]} rotation={[0, lf * 0.01, 0]}>
      <sphereGeometry args={[2.1, 20, 20]} />
      <meshStandardMaterial color="#1c7ed6" roughness={0.6} />
    </mesh>
    <mesh position={[0, 3.2, -5.5]} rotation={[1.2, 0.3, 0]}>
      <torusGeometry args={[2.9, 0.18, 8, 28]} />
      <meshStandardMaterial color="#ffd43b" roughness={0.5} />
    </mesh>
  </group>
);

/** 6. Village Farm, Red Barn & Windmill */
export const VillageFarmEnv: React.FC<{centre: [number, number]; lf?: number}> = ({centre: [cx, cz], lf = 0}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 18]} />
      <meshStandardMaterial color="#74b843" roughness={0.95} />
    </mesh>
    {/* Red Barn */}
    <group position={[-4.2, 0, -3.5]}>
      <BoxInk pos={[0, 1.1, 0]} size={[2.6, 2.2, 2.2]} color="#d93829" />
      <BoxInk pos={[0, 2.4, 0]} size={[2.8, 0.5, 2.4]} color="#5c3a21" />
      <BoxInk pos={[0, 0.7, 1.12]} size={[0.9, 1.4, 0.06]} color="#f8f9fa" />
    </group>
    {/* Windmill */}
    <group position={[4.5, 0, -3.5]}>
      <BoxInk pos={[0, 1.5, 0]} size={[0.9, 3.0, 0.9]} color="#f8f9fa" />
      <group position={[0, 2.7, 0.52]} rotation={[0, 0, lf * 0.06]}>
        <BoxInk pos={[0, 0, 0]} size={[2.4, 0.16, 0.06]} color="#8c5a32" />
        <BoxInk pos={[0, 0, 0]} size={[0.16, 2.4, 0.06]} color="#8c5a32" />
      </group>
    </group>
  </group>
);

/** 7. Ancient Stone Temple & Pillars */
export const AncientTempleEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[20, 14]} />
      <meshStandardMaterial color="#d8c3a5" roughness={0.95} />
    </mesh>
    {[-3.5, -1.2, 1.2, 3.5].map((px, i) => (
      <BoxInk key={i} pos={[px, 1.5, -3.2]} size={[0.45, 3.0, 0.45]} color="#e8dcc8" />
    ))}
    <BoxInk pos={[0, 3.2, -3.2]} size={[8.2, 0.5, 0.7]} color="#cbb696" />
  </group>
);

/** 8. Modern City Skyline */
export const CitySkylineEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 16]} />
      <meshStandardMaterial color="#6c757d" roughness={0.9} />
    </mesh>
    {[
      [-5.2, 2.6, '#4c6ef5'],
      [-2.6, 3.6, '#3b5bdb'],
      [0.2, 3.0, '#748ffc'],
      [3.0, 4.0, '#364fc7'],
      [5.5, 2.4, '#5c7cfa'],
    ].map(([bx, bh, bcol], i) => (
      <BoxInk key={i} pos={[bx as number, (bh as number) / 2, -5.2]} size={[1.8, bh as number, 1.6]} color={bcol as string} />
    ))}
  </group>
);

/** 9. Science / Medical Lab */
export const LabHospitalEnv: React.FC<{centre: [number, number]; title?: string[]}> = ({centre: [cx, cz], title}) => {
  const tex = useMemo(() => (title ? drawSign(title, {w: 512, h: 128, bg: '#1864ab', fg: '#ffffff'}) : null), [title ? title.join('|') : '']);
  return (
    <group position={[cx, 0, cz]}>
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 9]} />
        <meshStandardMaterial color="#e7f5ff" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.5, -3.7]} receiveShadow>
        <boxGeometry args={[14, 5.0, 0.2]} />
        <meshStandardMaterial color="#f8f9fa" roughness={0.85} />
      </mesh>
      <BoxInk pos={[-3.2, 0.45, -2.8]} size={[2.2, 0.9, 0.8]} color="#adb5bd" />
      <BoxInk pos={[3.2, 0.45, -2.8]} size={[2.2, 0.9, 0.8]} color="#adb5bd" />
      {tex && (
        <mesh position={[0, 2.5, -3.56]}>
          <planeGeometry args={[2.8, 0.7]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      )}
    </group>
  );
};

/** 10. Sports Stadium & Arena */
export const StadiumArenaEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[24, 16]} />
      <meshStandardMaterial color="#37b24d" roughness={0.9} />
    </mesh>
    <BoxInk pos={[0, 0.02, -1.5]} size={[22, 0.02, 1.4]} color="#e03131" pad={0.005} />
    <BoxInk pos={[0, 1.2, -4.5]} size={[14, 2.4, 1.8]} color="#495057" />
    {[-5.5, 5.5].map((lx, i) => (
      <group key={i} position={[lx, 0, -4.5]}>
        <BoxInk pos={[0, 2.2, 0]} size={[0.18, 4.4, 0.18]} color="#ced4da" />
        <BoxInk pos={[0, 4.4, 0.1]} size={[1.1, 0.5, 0.2]} color="#fff3bf" />
      </group>
    ))}
  </group>
);

/** 11. Cozy Home Living Room */
export const HomeLivingEnv: React.FC<{centre: [number, number]}> = ({centre: [cx, cz]}) => (
  <group position={[cx, 0, cz]}>
    <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[12, 9]} />
      <meshStandardMaterial color="#e6ccb2" roughness={0.9} />
    </mesh>
    <mesh position={[0, 2.4, -3.7]} receiveShadow>
      <boxGeometry args={[12, 4.8, 0.2]} />
      <meshStandardMaterial color="#faedcd" roughness={0.9} />
    </mesh>
    <BoxInk pos={[0, 0.02, -0.5]} size={[4.2, 0.02, 2.6]} color="#e07a5f" pad={0.005} />
    <BoxInk pos={[-2.4, 0.45, -2.7]} size={[2.2, 0.85, 0.9]} color="#3d5a80" />
    <BoxInk pos={[2.6, 1.1, -3.2]} size={[1.4, 2.2, 0.5]} color="#9c6644" />
  </group>
);
