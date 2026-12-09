// 06_railroad props: God-level 3D railway crossing, detailed locomotive + coach, animated sun-kink, cone wheel rig & stone ballast
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {INK} from '../../engine/look/ink';
import {drawSign} from '../../engine/look/draw';

const mInk = new THREE.MeshBasicMaterial({color: INK, side: THREE.BackSide});

function BoxInk({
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

/** Detailed Railway Engineering Lab / Depot with overhead beams, pendant lights, crates, spare rails & signal */
export const YardRoom: React.FC<{
  centre: [number, number];
  wallCol: string;
  floorCol: string;
  trimCol: string;
  title?: string[];
  titleBg?: string;
}> = ({centre, wallCol, floorCol, trimCol, title, titleBg = '#241726'}) => {
  const [cx, cz] = centre;
  const signTex = useMemo(
    () => (title ? drawSign(title, {w: 640, h: 160, bg: titleBg, fg: '#fbf3e0'}) : null),
    [title, titleBg],
  );

  return (
    <group position={[cx, 0, cz]}>
      {/* Textured Workshop Floor + Safety Stripe */}
      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[14, 9]} />
        <meshStandardMaterial color={floorCol} roughness={0.92} />
      </mesh>
      <BoxInk pos={[0, 0.015, -0.2]} size={[12.8, 0.02, 0.14]} color="#f59f00" pad={0.004} />

      {/* Tall Back & Side Walls (5.6m tall so skyline never peeks awkwardly) */}
      <mesh position={[0, 2.8, -3.7]} receiveShadow>
        <boxGeometry args={[14, 5.6, 0.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      <mesh position={[-6.8, 2.8, 0.4]} receiveShadow>
        <boxGeometry args={[0.2, 5.6, 8.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      <mesh position={[6.8, 2.8, 0.4]} receiveShadow>
        <boxGeometry args={[0.2, 5.6, 8.2]} />
        <meshStandardMaterial color={wallCol} roughness={0.9} />
      </mesh>
      {/* Ceiling Beam & Overhead Industrial Truss */}
      <BoxInk pos={[0, 4.7, -2.5]} size={[13.6, 0.25, 0.25]} color="#343a40" pad={0.015} />
      {[-3.2, 0, 3.2].map((lx, i) => (
        <group key={i} position={[lx, 4.1, -2.2]}>
          <BoxInk pos={[0, 0.35, 0]} size={[0.06, 0.6, 0.06]} color="#212529" pad={0.008} />
          <mesh position={[0, 0, 0]}>
            <coneGeometry args={[0.32, 0.26, 12]} />
            <meshStandardMaterial color="#495057" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <sphereGeometry args={[0.1, 10, 10]} />
            <meshBasicMaterial color="#fff3bf" />
          </mesh>
        </group>
      ))}

      {/* Lower Wainscoting Trim */}
      <BoxInk pos={[0, 0.42, -3.58]} size={[13.4, 0.84, 0.06]} color={trimCol} pad={0.01} />

      {/* Sunlit Arched Window + Golden Beam */}
      <group position={[-3.3, 2.25, -3.56]}>
        <BoxInk pos={[0, 0, 0]} size={[1.55, 1.3, 0.05]} color="#ffffff" pad={0.015} />
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[1.35, 1.1]} />
          <meshBasicMaterial color="#9ad4f5" />
        </mesh>
        <BoxInk pos={[0, 0, 0.04]} size={[1.35, 0.05, 0.02]} color="#ffffff" pad={0.005} />
        <BoxInk pos={[0, 0, 0.04]} size={[0.05, 1.1, 0.02]} color="#ffffff" pad={0.005} />
        <mesh position={[0.9, -0.75, 1.2]} rotation={[0.4, 0.2, -0.45]}>
          <planeGeometry args={[1.8, 3.4]} />
          <meshBasicMaterial color="#ffe58a" transparent opacity={0.12} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* Wall Clock */}
      <group position={[3.3, 2.35, -3.55]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.34, 0.34, 0.05, 20]} />
          <meshStandardMaterial color="#b2391f" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <circleGeometry args={[0.27, 20]} />
          <meshBasicMaterial color="#fdf9f0" />
        </mesh>
        <mesh position={[0, 0.07, 0.035]}>
          <boxGeometry args={[0.024, 0.15, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
        <mesh position={[0.06, 0, 0.035]}>
          <boxGeometry args={[0.12, 0.022, 0.01]} />
          <meshBasicMaterial color={INK} />
        </mesh>
      </group>

      {/* Left Side Workshop Props: Wooden Crates + Spare Steel Rails + Safety Cone */}
      <group position={[-4.5, 0, -2.5]}>
        <BoxInk pos={[0, 0.35, 0]} size={[0.75, 0.7, 0.75]} color="#b07d4f" />
        <BoxInk pos={[0.8, 0.25, 0.1]} size={[0.55, 0.5, 0.55]} color="#c99762" />
        <BoxInk pos={[0.15, 0.9, -0.05]} size={[0.45, 0.4, 0.45]} color="#d4a373" />
        {/* Spare Rails */}
        <BoxInk pos={[1.8, 0.08, -0.2]} size={[1.4, 0.12, 0.12]} color="#748cab" />
        <BoxInk pos={[1.8, 0.08, 0.02]} size={[1.4, 0.12, 0.12]} color="#748cab" />
        <BoxInk pos={[1.8, 0.2, -0.09]} size={[1.4, 0.12, 0.12]} color="#8d99ae" />
      </group>

      {/* Right Side Props: Railway Signal Post + Safety Cone */}
      <group position={[4.2, 0, -2.4]}>
        <BoxInk pos={[0, 0.1, 0]} size={[0.45, 0.2, 0.45]} color="#495057" />
        <BoxInk pos={[0, 1.35, 0]} size={[0.12, 2.5, 0.12]} color="#adb5bd" />
        <BoxInk pos={[0, 2.35, 0.08]} size={[0.32, 0.65, 0.14]} color="#212529" />
        <mesh position={[0, 2.5, 0.16]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color="#e03131" />
        </mesh>
        <mesh position={[0, 2.22, 0.16]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial color="#40c057" />
        </mesh>
        {/* Orange Safety Cone */}
        <mesh position={[-0.75, 0.26, 0.35]} castShadow>
          <coneGeometry args={[0.18, 0.52, 12]} />
          <meshStandardMaterial color="#fd7e14" roughness={0.6} />
        </mesh>
      </group>

      {/* Large Crisp Title Banner */}
      {signTex && (
        <group position={[0, 2.55, -3.56]}>
          <BoxInk pos={[0, 0, -0.02]} size={[3.1, 0.86, 0.05]} color="#2b2d42" pad={0.015} />
          <mesh position={[0, 0, 0.015]}>
            <planeGeometry args={[2.95, 0.74]} />
            <meshBasicMaterial map={signTex} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Outdoor Railway Crossing Gate with Flashing Twin Red Lights */
export const CrossingGate: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const blink = Math.floor(lf / 8) % 2 === 0;
  return (
    <group position={p}>
      <BoxInk pos={[0, 0.12, 0]} size={[0.36, 0.24, 0.36]} color="#495057" />
      <BoxInk pos={[0, 1.25, 0]} size={[0.1, 2.2, 0.1]} color="#dee2e6" />
      {/* Crossbuck X */}
      <BoxInk pos={[0, 2.15, 0.08]} size={[0.85, 0.14, 0.04]} color="#ffffff" rot={[0, 0, 0.6]} pad={0.008} />
      <BoxInk pos={[0, 2.15, 0.08]} size={[0.85, 0.14, 0.04]} color="#ffffff" rot={[0, 0, -0.6]} pad={0.008} />
      {/* Flashing Red Lights */}
      <BoxInk pos={[0, 1.65, 0.08]} size={[0.56, 0.18, 0.08]} color="#212529" pad={0.008} />
      <mesh position={[-0.17, 1.65, 0.13]}>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshBasicMaterial color={blink ? '#ff2a2a' : '#5c1414'} />
      </mesh>
      <mesh position={[0.17, 1.65, 0.13]}>
        <sphereGeometry args={[0.075, 10, 10]} />
        <meshBasicMaterial color={!blink ? '#ff2a2a' : '#5c1414'} />
      </mesh>
      {/* Red/White Barrier Arm */}
      <group position={[0.05, 0.95, 0.08]} rotation={[0, 0, 0.05]}>
        <BoxInk pos={[0.85, 0, 0]} size={[1.7, 0.09, 0.05]} color="#e03131" pad={0.008} />
        {[0.3, 0.85, 1.4].map((sx, i) => (
          <BoxInk key={i} pos={[sx, 0, 0.01]} size={[0.24, 0.095, 0.055]} color="#ffffff" pad={0.005} />
        ))}
      </group>
    </group>
  );
};

/** 3D Railway Track with Iron Tie-Plates, Bolted Fishplates & Animated Expansion Gap */
export const TrainTrack: React.FC<{p: V3; len?: number; showGap?: boolean; pulse?: number}> = ({
  p,
  len = 8,
  showGap = false,
  pulse = 0,
}) => {
  const sleepers = Math.floor(len / 0.5);
  const gapScale = 1 + Math.sin(pulse * 0.18) * 0.18;
  return (
    <group position={p}>
      {Array.from({length: sleepers}).map((_, i) => {
        const x = -len / 2 + 0.25 + i * 0.5;
        return (
          <group key={i} position={[x, 0, 0]}>
            <BoxInk pos={[0, 0.035, 0]} size={[0.2, 0.07, 1.1]} color="#6b4226" pad={0.01} />
            <BoxInk pos={[0, 0.075, -0.35]} size={[0.16, 0.018, 0.16]} color="#495057" pad={0.005} />
            <BoxInk pos={[0, 0.075, 0.35]} size={[0.16, 0.018, 0.16]} color="#495057" pad={0.005} />
          </group>
        );
      })}
      {showGap ? (
        <>
          <BoxInk pos={[-len / 4 - 0.14, 0.125, -0.35]} size={[len / 2 - 0.28, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
          <BoxInk pos={[len / 4 + 0.14, 0.125, -0.35]} size={[len / 2 - 0.28, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
          <BoxInk pos={[-len / 4 - 0.14, 0.125, 0.35]} size={[len / 2 - 0.28, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
          <BoxInk pos={[len / 4 + 0.14, 0.125, 0.35]} size={[len / 2 - 0.28, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
          {/* Glowing Expansion Gap Highlight Marker */}
          <mesh position={[0, 0.14, -0.35]} scale={[gapScale, 1, 1]}>
            <boxGeometry args={[0.24, 0.13, 0.13]} />
            <meshBasicMaterial color="#ffd43b" transparent opacity={0.85} />
          </mesh>
          <mesh position={[0, 0.14, 0.35]} scale={[gapScale, 1, 1]}>
            <boxGeometry args={[0.24, 0.13, 0.13]} />
            <meshBasicMaterial color="#ffd43b" transparent opacity={0.85} />
          </mesh>
        </>
      ) : (
        <>
          <BoxInk pos={[0, 0.125, -0.35]} size={[len, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
          <BoxInk pos={[0, 0.125, 0.35]} size={[len, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
        </>
      )}
    </group>
  );
};

/** Buckled S-curve Sun Kink track that animates from straight -> buckled */
export const SunKinkTrack: React.FC<{p: V3; amount: number; lf?: number}> = ({p, amount, lf = 0}) => (
  <group position={p}>
    {Array.from({length: 13}).map((_, i) => {
      const u = (i - 6) / 6;
      const x = u * 2.7;
      const z = Math.sin(u * Math.PI) * 0.72 * amount;
      const ry = -Math.cos(u * Math.PI) * 0.5 * amount;
      return (
        <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
          <BoxInk pos={[0, 0.035, 0]} size={[0.2, 0.07, 1.05]} color="#6b4226" pad={0.01} />
          <BoxInk pos={[0, 0.12, -0.35]} size={[0.5, 0.1, 0.09]} color="#e03131" pad={0.01} />
          <BoxInk pos={[0, 0.12, 0.35]} size={[0.5, 0.1, 0.09]} color="#e03131" pad={0.01} />
        </group>
      );
    })}
    {/* Pulsing Red Stress Ring at Peak Buckle */}
    <mesh position={[1.35, 0.18, 0.65 * amount]} rotation={[-Math.PI / 2, 0, 0]} scale={[1 + ((lf % 18) / 18) * 0.8, 1 + ((lf % 18) / 18) * 0.8, 1]}>
      <ringGeometry args={[0.22, 0.3, 18]} />
      <meshBasicMaterial color="#ff6b6b" transparent opacity={0.8 - ((lf % 18) / 18) * 0.7} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

/** Curved Railway Track for Curve Shot */
export const CurvedTrack: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    {Array.from({length: 11}).map((_, i) => {
      const u = (i - 5) / 5;
      const x = u * 2.6;
      const z = u * u * 0.55;
      const ry = -u * 0.38;
      return (
        <group key={i} position={[x, 0, z]} rotation={[0, ry, 0]}>
          <BoxInk pos={[0, 0.035, 0]} size={[0.2, 0.07, 1.08]} color="#6b4226" pad={0.01} />
          <BoxInk pos={[0, 0.12, -0.35]} size={[0.56, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
          <BoxInk pos={[0, 0.12, 0.35]} size={[0.56, 0.1, 0.09]} color="#9aa5b4" pad={0.01} />
        </group>
      );
    })}
  </group>
);

/** God-Level Detailed 3D Locomotive + Optional Passenger Coach */
export const CartoonTrain: React.FC<{
  p: V3;
  tilt?: number;
  ry?: number;
  lf?: number;
  withCoach?: boolean;
}> = ({p, tilt = 0, ry = 0, lf = 0, withCoach = false}) => {
  const wheelRot = -lf * 0.25;
  const rodX = Math.cos(wheelRot) * 0.09;
  const rodY = Math.sin(wheelRot) * 0.09;

  return (
    <group position={p} rotation={[tilt, ry, tilt * 0.35]}>
      {/* Chassis Frame + Red Bumper */}
      <BoxInk pos={[0, 0.28, 0]} size={[2.35, 0.16, 1.0]} color="#2b2d42" />
      <BoxInk pos={[1.22, 0.24, 0]} size={[0.22, 0.22, 0.92]} color="#e03131" />

      {/* Cylindrical Crimson Boiler + Brass Bands */}
      <mesh position={[0.28, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.42, 0.42, 1.55, 18]} />
        <meshStandardMaterial color="#d93829" roughness={0.65} />
      </mesh>
      {[-0.25, 0.25, 0.75].map((bx, i) => (
        <mesh key={i} position={[bx, 0.68, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.435, 0.435, 0.06, 18]} />
          <meshStandardMaterial color="#f4c44e" roughness={0.4} />
        </mesh>
      ))}
      {/* Black Smokebox Nose + Glowing Headlamp */}
      <mesh position={[1.08, 0.68, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.425, 0.425, 0.26, 18]} />
        <meshStandardMaterial color="#212529" roughness={0.7} />
      </mesh>
      <mesh position={[1.23, 0.72, 0]}>
        <sphereGeometry args={[0.12, 12, 12]} />
        <meshBasicMaterial color="#fff3bf" />
      </mesh>
      <mesh position={[1.75, 0.72, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.42, 1.1, 14, 1, true]} />
        <meshBasicMaterial color="#fff3bf" transparent opacity={0.14} depthWrite={false} side={THREE.DoubleSide} />
      </mesh>

      {/* Cab with Roof & Windows */}
      <BoxInk pos={[-0.72, 0.92, 0]} size={[0.88, 1.05, 1.02]} color="#f4c44e" />
      <BoxInk pos={[-0.72, 1.48, 0]} size={[1.0, 0.1, 1.14]} color="#2b2d42" />
      <BoxInk pos={[-0.72, 1.02, 0.52]} size={[0.48, 0.36, 0.03]} color="#74c0fc" pad={0.01} />
      <BoxInk pos={[-0.72, 1.02, -0.52]} size={[0.48, 0.36, 0.03]} color="#74c0fc" pad={0.01} />

      {/* Smokestack + 3 Rising Steam Puffs */}
      <mesh position={[0.92, 1.2, 0]} castShadow>
        <cylinderGeometry args={[0.14, 0.1, 0.42, 12]} />
        <meshStandardMaterial color="#212529" roughness={0.7} />
      </mesh>
      {[0, 1, 2].map((k) => {
        const u = ((lf + k * 8) % 24) / 24;
        return (
          <mesh key={k} position={[0.92 - u * 0.55, 1.48 + u * 0.65, 0]}>
            <sphereGeometry args={[0.13 + u * 0.14, 10, 10]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.85 * (1 - u * 0.65)} />
          </mesh>
        );
      })}

      {/* 6 Spoked Wheels + Brass Connecting Rods */}
      {[-0.78, 0.05, 0.85].map((wx, i) => (
        <group key={i} position={[wx, 0.2, 0]} rotation={[0, 0, wheelRot]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 1.08, 16]} />
            <meshStandardMaterial color="#2b2d42" roughness={0.55} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.11, 0.11, 1.11, 12]} />
            <meshStandardMaterial color="#e03131" roughness={0.5} />
          </mesh>
        </group>
      ))}
      <BoxInk pos={[rodX + 0.05, 0.2 + rodY, 0.56]} size={[1.7, 0.055, 0.03]} color="#ffd43b" pad={0.005} />
      <BoxInk pos={[rodX + 0.05, 0.2 + rodY, -0.56]} size={[1.7, 0.055, 0.03]} color="#ffd43b" pad={0.005} />

      {/* Derailment Sparks & Shockwave Ring when tilted */}
      {tilt > 0.1 && (
        <group position={[0.4, 0.25, 0.5]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[1 + ((lf % 12) / 12) * 1.2, 1 + ((lf % 12) / 12) * 1.2, 1]}>
            <ringGeometry args={[0.25, 0.36, 16]} />
            <meshBasicMaterial color="#ffd43b" transparent opacity={0.9 - ((lf % 12) / 12) * 0.8} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {/* Coupled Passenger Coach */}
      {withCoach && (
        <group position={[-2.45, 0, 0]}>
          <BoxInk pos={[1.15, 0.26, 0]} size={[0.35, 0.08, 0.14]} color="#212529" pad={0.008} />
          <BoxInk pos={[0, 0.26, 0]} size={[2.0, 0.14, 0.96]} color="#2b2d42" />
          <BoxInk pos={[0, 0.78, 0]} size={[1.95, 0.88, 0.96]} color="#1c7ed6" />
          <BoxInk pos={[0, 1.26, 0]} size={[2.05, 0.1, 1.04]} color="#f8f9fa" />
          {[-0.55, 0, 0.55].map((wx, i) => (
            <group key={i}>
              <BoxInk pos={[wx, 0.84, 0.49]} size={[0.36, 0.34, 0.03]} color="#fff3bf" pad={0.006} />
              <BoxInk pos={[wx, 0.84, -0.49]} size={[0.36, 0.34, 0.03]} color="#fff3bf" pad={0.006} />
            </group>
          ))}
          {[-0.65, 0.65].map((wx, i) => (
            <mesh key={i} position={[wx, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 1.04, 14]} />
              <meshStandardMaterial color="#212529" roughness={0.6} />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};

/** Blazing Animated 3D Sun with Rotating Rays + Giant Rising Thermometer */
export const SunHeat: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const level = Math.min(1, lf / 38);
  return (
    <group position={p}>
      {/* Glowing Sun + Rotating Rays */}
      <group position={[-0.2, 2.05, -0.3]}>
        <mesh>
          <sphereGeometry args={[0.38, 18, 18]} />
          <meshBasicMaterial color="#ffd43b" />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.48, 16, 16]} />
          <meshBasicMaterial color="#ffa94d" transparent opacity={0.32} />
        </mesh>
        <group rotation={[0, 0, lf * 0.04]}>
          {Array.from({length: 8}).map((_, i) => {
            const ang = (i * Math.PI) / 4;
            return (
              <mesh key={i} position={[Math.cos(ang) * 0.58, Math.sin(ang) * 0.58, 0]} rotation={[0, 0, ang - Math.PI / 2]}>
                <coneGeometry args={[0.08, 0.22, 6]} />
                <meshBasicMaterial color="#ffd43b" />
              </mesh>
            );
          })}
        </group>
      </group>

      {/* Giant 3D Thermometer */}
      <group position={[0.7, 0, 0.1]}>
        <BoxInk pos={[0, 1.05, 0]} size={[0.24, 1.6, 0.12]} color="#ffffff" pad={0.012} />
        <mesh position={[0, 0.28, 0.06]}>
          <sphereGeometry args={[0.19, 14, 14]} />
          <meshStandardMaterial color="#e03131" roughness={0.4} />
        </mesh>
        <BoxInk pos={[0, 0.4 + level * 0.52, 0.05]} size={[0.11, 0.35 + level * 1.04, 0.06]} color="#e03131" pad={0.008} />
      </group>
    </group>
  );
};

/** Elevated Workshop Rig for Flat vs Cone Wheel Physics */
export const WheelDemo: React.FC<{p: V3; cone: boolean; lf: number}> = ({p, cone, lf}) => {
  const wobble = cone ? 0 : Math.sin(lf * 0.25) * 0.18;
  return (
    <group position={p}>
      {/* Display Pedestal */}
      <BoxInk pos={[0, 0.28, 0]} size={[1.2, 0.56, 0.72]} color="#3b4252" />
      <BoxInk pos={[0, 0.62, 0]} size={[1.1, 0.08, 0.12]} color="#9aa5b4" pad={0.01} />
      {/* Spinning Wheel */}
      <group position={[wobble, 1.05, 0]} rotation={[0, 0, cone ? 0 : Math.sin(lf * 0.25) * 0.15]}>
        <mesh rotation={[lf * 0.12, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[cone ? 0.26 : 0.38, 0.38, 0.4, 22]} />
          <meshStandardMaterial color={cone ? '#2f9e44' : '#e03131'} roughness={0.45} />
        </mesh>
        <mesh rotation={[lf * 0.12, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.12, 0.12, 0.46, 12]} />
          <meshStandardMaterial color="#f8f9fa" roughness={0.5} />
        </mesh>
      </group>
      {/* Status Badge Above Wheel (Red X vs Green Check) */}
      <group position={[0, 1.72, 0]}>
        {cone ? (
          <>
            <BoxInk pos={[-0.1, -0.05, 0]} size={[0.24, 0.08, 0.06]} color="#40c057" rot={[0, 0, -0.7]} pad={0.008} />
            <BoxInk pos={[0.1, 0.03, 0]} size={[0.42, 0.08, 0.06]} color="#40c057" rot={[0, 0, 0.75]} pad={0.008} />
          </>
        ) : (
          <>
            <BoxInk pos={[0, 0, 0]} size={[0.45, 0.08, 0.06]} color="#ff4d4f" rot={[0, 0, 0.78]} pad={0.008} />
            <BoxInk pos={[0, 0, 0]} size={[0.45, 0.08, 0.06]} color="#ff4d4f" rot={[0, 0, -0.78]} pad={0.008} />
          </>
        )}
      </group>
    </group>
  );
};

/** Rigid Cracked Concrete Slab (for "stone1" contrast) */
export const ConcreteSlab: React.FC<{p: V3; lf: number}> = ({p, lf}) => (
  <group position={p}>
    <BoxInk pos={[0, 0.1, 0]} size={[4.6, 0.2, 1.5]} color="#ced4da" />
    {/* Zig-zag Red Crack */}
    <BoxInk pos={[-0.2, 0.21, 0.1]} size={[0.6, 0.02, 0.06]} color="#e03131" rot={[0, 0.5, 0]} pad={0.004} />
    <BoxInk pos={[0.25, 0.21, -0.05]} size={[0.65, 0.02, 0.06]} color="#e03131" rot={[0, -0.4, 0]} pad={0.004} />
    {/* Bouncing Shock Ring */}
    <mesh position={[0, 0.25, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1 + ((lf % 16) / 16) * 1.1, 1 + ((lf % 16) / 16) * 1.1, 1]}>
      <ringGeometry args={[0.25, 0.34, 18]} />
      <meshBasicMaterial color="#ff4d4f" transparent opacity={0.85 - ((lf % 16) / 16) * 0.75} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

/** Multi-Layered Crushed Stone Ballast Bed + 3D Rain Cloud & Splashes */
export const BallastBed: React.FC<{p: V3; rain?: boolean; lf?: number}> = ({p, rain = false, lf = 0}) => {
  const stoneCols = ['#adb5bd', '#868e96', '#b8b0a2'];
  return (
    <group position={p}>
      <BoxInk pos={[0, 0.09, 0]} size={[5.2, 0.18, 1.55]} color="#747b82" pad={0.01} />
      {Array.from({length: 36}).map((_, i) => {
        const x = -2.35 + (i % 18) * 0.275;
        const z = (Math.floor(i / 18) === 0 ? -0.45 : 0.45) + ((i % 3) - 1) * 0.12;
        return (
          <mesh key={i} position={[x, 0.2, z]} rotation={[i * 0.5, i * 0.8, 0]} castShadow>
            <dodecahedronGeometry args={[0.095, 0]} />
            <meshStandardMaterial color={stoneCols[i % 3]} roughness={0.92} />
          </mesh>
        );
      })}
      {rain && (
        <group>
          {/* Cute 3D Rain Cloud */}
          <group position={[0, 2.35, 0]}>
            {[
              [-0.45, 0, 0, 0.32],
              [0, 0.12, 0, 0.42],
              [0.45, 0.02, 0, 0.34],
              [-0.2, -0.05, 0.18, 0.28],
              [0.25, -0.05, 0.18, 0.28],
            ].map(([cx, cy, cz, r], i) => (
              <mesh key={i} position={[cx, cy, cz]}>
                <sphereGeometry args={[r, 12, 12]} />
                <meshStandardMaterial color="#4c6ef5" roughness={0.8} />
              </mesh>
            ))}
          </group>
          {/* Falling 3D Raindrops */}
          {Array.from({length: 16}).map((_, i) => {
            const u = (lf * 0.09 + i * 0.0625) % 1;
            const rx = -1.35 + (i % 8) * 0.38;
            const rz = i >= 8 ? 0.25 : -0.25;
            return (
              <mesh key={i} position={[rx, 2.1 - u * 1.85, rz]}>
                <cylinderGeometry args={[0.022, 0.022, 0.16, 6]} />
                <meshBasicMaterial color="#4dabf7" />
              </mesh>
            );
          })}
          {/* Water Soak Rings on Ballast */}
          {[-0.6, 0.6].map((sx, i) => {
            const u = ((lf + i * 9) % 18) / 18;
            return (
              <mesh key={i} position={[sx, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[0.6 + u * 0.9, 0.6 + u * 0.9, 1]}>
                <ringGeometry args={[0.14, 0.2, 14]} />
                <meshBasicMaterial color="#74c0fc" transparent opacity={0.85 * (1 - u)} side={THREE.DoubleSide} />
              </mesh>
            );
          })}
        </group>
      )}
    </group>
  );
};
