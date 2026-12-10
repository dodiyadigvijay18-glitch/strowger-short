// 08_pickles props: Hyper-detailed Rick's Clips 3D props for every beat of the 1966 World Cup Trophy & Pickles the Dog story.
// Palette: warm oranges/reds (#c8432a, #d0532f, #f2b234), teals/blues (#2f6f73, #2a5f9a), creams (#f4ead6), ink (#241726).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {V3} from '../../engine/core/clock';
import {INK} from '../../engine/look/ink';
import {drawSign} from '../../engine/look/draw';
import {BoxInk} from '../../engine/kits/world/places';

/** Reusable Memoized Rick's Clips Banner Sign */
export const LondonBanner: React.FC<{p: V3; title: string[]; bg?: string; fg?: string; w?: number; h?: number}> = ({
  p,
  title,
  bg = '#2f6f73',
  fg = '#fbf3e0',
  w = 3.0,
  h = 0.84,
}) => {
  const tex = useMemo(() => drawSign(title, {w: 640, h: 170, bg, fg}), [title.join('|'), bg, fg]);
  return (
    <group position={p}>
      <BoxInk pos={[-w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[0, 0, -0.02]} size={[w, h, 0.07]} color="#241726" pad={0.014} />
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[w - 0.14, h - 0.12]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 1. Solid-Gold Jules Rimet World Cup Trophy (lapis base, "BRAZIL 1962" plaque, winged Nike & octagonal cup) */
export const JulesRimetTrophy: React.FC<{
  p: V3;
  scale?: number;
  ry?: number;
  lf?: number;
  sparkle?: boolean;
}> = ({p, scale = 1, ry = 0, lf = 0, sparkle = true}) => {
  const spin = Math.sin(lf * 0.06) * 0.12;
  const gleam = 1 + Math.sin(lf * 0.2) * 0.05;
  return (
    <group position={p} rotation={[0, ry + spin, 0]} scale={[scale, scale, scale]}>
      {/* Lapis-lazuli octagonal stepped base */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.16, 0.19, 0.2, 8]} />
        <meshStandardMaterial color="#2a5f9a" roughness={0.35} />
      </mesh>
      {/* Gold "BRAZIL 1962" winner plaque on front */}
      <BoxInk pos={[0, 0.1, 0.16]} size={[0.18, 0.09, 0.02]} color="#f2b234" pad={0.004} />
      {/* Gold stem */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.045, 0.08, 0.18, 8]} />
        <meshStandardMaterial color="#f2b234" roughness={0.25} metalness={0.3} />
      </mesh>
      {/* Winged Nike figurine torso & raised arms */}
      <BoxInk pos={[0, 0.44, 0]} size={[0.08, 0.18, 0.06]} color="#ffd43b" pad={0.005} />
      <BoxInk pos={[-0.08, 0.49, -0.02]} size={[0.11, 0.14, 0.02]} color="#f2b234" rot={[0, 0, 0.38]} pad={0.004} />
      <BoxInk pos={[0.08, 0.49, -0.02]} size={[0.11, 0.14, 0.02]} color="#f2b234" rot={[0, 0, -0.38]} pad={0.004} />
      <mesh position={[0, 0.56, 0]}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshStandardMaterial color="#ffd43b" roughness={0.25} />
      </mesh>
      {/* Octagonal Gold Cup overhead */}
      <mesh position={[0, 0.67, 0]}>
        <cylinderGeometry args={[0.14, 0.06, 0.16, 8]} />
        <meshStandardMaterial color="#ffd43b" roughness={0.2} metalness={0.35} />
      </mesh>
      {sparkle && (
        <group position={[0.18, 0.72, 0.05]} scale={[gleam, gleam, gleam]} rotation={[0, 0, lf * 0.08]}>
          <BoxInk pos={[0, 0, 0]} size={[0.14, 0.03, 0.02]} color="#fff3bf" pad={0.002} />
          <BoxInk pos={[0, 0, 0]} size={[0.03, 0.14, 0.02]} color="#fff3bf" pad={0.002} />
        </group>
      )}
    </group>
  );
};

/** 2. Westminster Hall Glass Display Cabinet (intact OR shattered open with glass shards & £30,000 plaque) */
export const TrophyDisplayCase: React.FC<{
  p: V3;
  lf?: number;
  broken?: boolean;
  hasTrophy?: boolean;
}> = ({p, lf = 0, broken = false, hasTrophy = true}) => {
  const tex = useMemo(
    () => drawSign(['JULES RIMET', broken ? 'STOLEN! £30,000' : '£30,000 GOLD'], {w: 360, h: 110, bg: broken ? '#b2391f' : '#2f6f73', fg: '#fbf3e0'}),
    [broken],
  );
  return (
    <group position={p}>
      {/* Dark mahogany museum pedestal */}
      <BoxInk pos={[0, 0.45, 0]} size={[0.92, 0.9, 0.92]} color="#5c3a21" />
      <BoxInk pos={[0, 0.92, 0]} size={[1.02, 0.08, 1.02]} color="#f2b234" pad={0.008} />
      {/* Red velvet cushion */}
      <BoxInk pos={[0, 0.98, 0]} size={[0.66, 0.08, 0.66]} color="#b2391f" pad={0.006} />
      {/* Front plaque */}
      <mesh position={[0, 0.52, 0.47]}>
        <planeGeometry args={[0.72, 0.22]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Trophy inside (if not stolen yet) */}
      {hasTrophy && <JulesRimetTrophy p={[0, 1.02, 0]} scale={0.95} lf={lf} />}
      {/* Glass Cabinet Frame (gold corner posts) */}
      {[
        [-0.42, 1.48, 0.42],
        [0.42, 1.48, 0.42],
        [-0.42, 1.48, -0.42],
        [0.42, 1.48, -0.42],
      ].map(([cx, cy, cz], i) => (
        <BoxInk key={i} pos={[cx, cy, cz]} size={[0.05, 1.04, 0.05]} color="#f2b234" pad={0.004} />
      ))}
      <BoxInk pos={[0, 2.02, 0]} size={[0.92, 0.06, 0.92]} color="#5c3a21" />
      {/* Glass panels (intact vs shattered front with shards on floor) */}
      <mesh position={[0, 1.48, -0.42]}>
        <boxGeometry args={[0.8, 0.98, 0.02]} />
        <meshStandardMaterial color="#d0ebff" transparent opacity={0.35} roughness={0.1} />
      </mesh>
      {!broken ? (
        <mesh position={[0, 1.48, 0.42]}>
          <boxGeometry args={[0.8, 0.98, 0.02]} />
          <meshStandardMaterial color="#d0ebff" transparent opacity={0.38} roughness={0.1} />
        </mesh>
      ) : (
        <>
          {/* Jagged broken glass edges */}
          <BoxInk pos={[-0.28, 1.15, 0.42]} size={[0.22, 0.28, 0.02]} color="#a5d8ff" rot={[0, 0, -0.25]} pad={0.003} />
          <BoxInk pos={[0.28, 1.82, 0.42]} size={[0.24, 0.3, 0.02]} color="#a5d8ff" rot={[0, 0, 0.2]} pad={0.003} />
          {/* Shards scattered on floor */}
          <BoxInk pos={[-0.25, 0.02, 0.72]} size={[0.12, 0.02, 0.14]} color="#d0ebff" rot={[0, 0.4, 0]} pad={0.002} />
          <BoxInk pos={[0.18, 0.02, 0.85]} size={[0.14, 0.02, 0.1]} color="#a5d8ff" rot={[0, -0.6, 0]} pad={0.002} />
          <BoxInk pos={[0.02, 0.02, 0.65]} size={[0.09, 0.02, 0.11]} color="#d0ebff" rot={[0, 0.9, 0]} pad={0.002} />
        </>
      )}
    </group>
  );
};

/** 3. £3 Million Rare Stamps Display Board (untouched by the thief!) */
export const RareStampsBoard: React.FC<{p: V3; ry?: number}> = ({p, ry = 0}) => {
  const tex = useMemo(() => drawSign(['£3,000,000', 'RARE STAMPS'], {w: 380, h: 120, bg: '#3d4a66', fg: '#f2b234'}), []);
  const stampColors = ['#d0532f', '#2f6f73', '#f2b234', '#5b7fb5', '#c8432a', '#3f9a8c'];
  return (
    <group position={p} rotation={[0, ry, 0]}>
      {/* Wooden museum easel stand */}
      <BoxInk pos={[-0.65, 0.9, 0]} size={[0.09, 1.8, 0.09]} color="#7a3b22" />
      <BoxInk pos={[0.65, 0.9, 0]} size={[0.09, 1.8, 0.09]} color="#7a3b22" />
      <BoxInk pos={[0, 1.35, 0]} size={[1.55, 1.25, 0.08]} color="#f4ead6" />
      {/* Header sign */}
      <mesh position={[0, 2.15, 0.04]}>
        <planeGeometry args={[1.35, 0.36]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* 6 Colorful Framed Rare Stamps */}
      {stampColors.map((col, idx) => {
        const colIdx = idx % 3;
        const rowIdx = Math.floor(idx / 3);
        const sx = -0.44 + colIdx * 0.44;
        const sy = 1.62 - rowIdx * 0.48;
        return (
          <group key={idx} position={[sx, sy, 0.05]}>
            <BoxInk pos={[0, 0, 0]} size={[0.32, 0.38, 0.02]} color="#fdf9f6" pad={0.004} />
            <BoxInk pos={[0, 0, 0.015]} size={[0.24, 0.3, 0.01]} color={col} pad={0.002} />
            <mesh position={[0, 0.02, 0.025]}>
              <circleGeometry args={[0.065, 12]} />
              <meshBasicMaterial color="#fdf9f6" />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

/** 4. Classic Red British Telephone Box + Pulsing "£15,000 RANSOM" Badge */
export const BritishPhoneBooth: React.FC<{p: V3; lf?: number; showRansom?: boolean}> = ({p, lf = 0, showRansom = true}) => {
  const ring = Math.sin(lf * 0.45) * 0.04;
  const tex = useMemo(() => drawSign(['£15,000', 'RANSOM CALL!'], {w: 360, h: 120, bg: '#b2391f', fg: '#ffd43b'}), []);
  return (
    <group position={p}>
      {/* Iconic Red K6 Telephone Box */}
      <BoxInk pos={[0, 1.15, 0]} size={[0.92, 2.3, 0.92]} color="#c8432a" />
      {/* Domed roof */}
      <BoxInk pos={[0, 2.36, 0]} size={[0.98, 0.16, 0.98]} color="#b2391f" />
      <BoxInk pos={[0, 2.48, 0]} size={[0.7, 0.12, 0.7]} color="#c8432a" />
      {/* Cream "TELEPHONE" top bar */}
      <BoxInk pos={[0, 2.16, 0.47]} size={[0.72, 0.16, 0.03]} color="#fbf3e0" pad={0.003} />
      {/* Grid glass door panes */}
      <BoxInk pos={[0, 1.2, 0.47]} size={[0.64, 1.48, 0.02]} color="#d0ebff" pad={0.004} />
      <BoxInk pos={[0, 1.2, 0.485]} size={[0.04, 1.48, 0.02]} color="#c8432a" pad={0.002} />
      {[-0.4, 0, 0.4].map((gy, i) => (
        <BoxInk key={i} pos={[0, 1.2 + gy, 0.485]} size={[0.64, 0.04, 0.02]} color="#c8432a" pad={0.002} />
      ))}
      {/* Black handset shaking/ringing */}
      <BoxInk pos={[0.28, 1.45, 0.56]} size={[0.1, 0.36, 0.1]} color="#241726" rot={[0, 0, ring * 3]} pad={0.005} />
      {showRansom && (
        <group position={[0, 2.86 + Math.abs(ring), 0.1]}>
          <BoxInk pos={[0, 0, -0.02]} size={[1.55, 0.54, 0.06]} color="#241726" pad={0.01} />
          <mesh position={[0, 0, 0.02]}>
            <planeGeometry args={[1.44, 0.46]} />
            <meshBasicMaterial map={tex} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** 5. Scotland Yard Detective Evidence Board (London map, red-string clues, magnifying glass, "7 DAYS - NO CLUE") */
export const DetectiveBoard: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['SCOTLAND YARD', '7 DAYS - NO CLUE'], {w: 440, h: 120, bg: '#241726', fg: '#ffd43b'}), []);
  const magX = Math.sin(lf * 0.08) * 0.35;
  return (
    <group position={p}>
      <BoxInk pos={[-0.95, 0.95, 0]} size={[0.1, 1.9, 0.1]} color="#5c3a21" />
      <BoxInk pos={[0.95, 0.95, 0]} size={[0.1, 1.9, 0.1]} color="#5c3a21" />
      {/* Corkboard */}
      <BoxInk pos={[0, 1.55, 0]} size={[2.2, 1.35, 0.09]} color="#c99762" />
      <mesh position={[0, 2.42, 0.04]}>
        <planeGeometry args={[1.8, 0.44]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Pinned London Map & Clue Cards */}
      <BoxInk pos={[-0.58, 1.68, 0.06]} size={[0.62, 0.52, 0.02]} color="#f4ead6" pad={0.003} />
      <BoxInk pos={[0.58, 1.68, 0.06]} size={[0.56, 0.48, 0.02]} color="#fbf3e0" pad={0.003} />
      <BoxInk pos={[0.02, 1.25, 0.06]} size={[0.5, 0.36, 0.02]} color="#f2e3c0" pad={0.003} />
      {/* Red string connections */}
      <BoxInk pos={[0, 1.68, 0.08]} size={[0.85, 0.025, 0.01]} color="#e03131" rot={[0, 0, -0.05]} pad={0.001} />
      <BoxInk pos={[-0.25, 1.45, 0.08]} size={[0.65, 0.025, 0.01]} color="#e03131" rot={[0, 0, -0.68]} pad={0.001} />
      <BoxInk pos={[0.28, 1.45, 0.08]} size={[0.65, 0.025, 0.01]} color="#e03131" rot={[0, 0, 0.65]} pad={0.001} />
      {/* Animated Magnifying Glass */}
      <group position={[magX, 1.52, 0.14]} rotation={[0, 0, -0.45]}>
        <mesh>
          <torusGeometry args={[0.18, 0.03, 8, 18]} />
          <meshStandardMaterial color="#241726" roughness={0.4} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.16, 16]} />
          <meshStandardMaterial color="#d0ebff" transparent opacity={0.45} />
        </mesh>
        <BoxInk pos={[0, -0.32, 0]} size={[0.05, 0.3, 0.04]} color="#7a3b22" pad={0.003} />
      </group>
    </group>
  );
};

/** 6. Hero Dog: Pickles the Black-and-White Collie (wagging tail, sniffing animation, silver medal for finale!) */
export const PicklesDog: React.FC<{
  p: V3;
  ry?: number;
  lf?: number;
  walking?: boolean;
  sniffing?: boolean;
  hasMedal?: boolean;
  scale?: number;
}> = ({p, ry = 0, lf = 0, walking = false, sniffing = false, hasMedal = false, scale = 1}) => {
  const swing = walking ? Math.sin(lf * 0.32) * 0.38 : 0;
  const wag = Math.sin(lf * 0.42) * 0.35;
  const headPitch = sniffing ? -0.58 + Math.sin(lf * 0.35) * 0.12 : Math.sin(lf * 0.1) * 0.06;

  return (
    <group position={p} rotation={[0, ry, 0]} scale={[scale, scale, scale]}>
      {/* Black-and-White Collie Body */}
      <BoxInk pos={[0, 0.44, 0]} size={[0.72, 0.34, 0.32]} color="#241726" />
      {/* Fluffy White Collie Chest Ruff */}
      <BoxInk pos={[0.3, 0.44, 0]} size={[0.2, 0.32, 0.33]} color="#fdf9f6" pad={0.006} />
      {/* White Belly Patch */}
      <BoxInk pos={[0, 0.32, 0]} size={[0.48, 0.12, 0.3]} color="#fdf9f6" pad={0.004} />

      {/* Wagging Tail */}
      <group position={[-0.38, 0.54, 0]} rotation={[0, wag, 0.55]}>
        <BoxInk pos={[-0.14, 0.06, 0]} size={[0.3, 0.09, 0.09]} color="#241726" />
        <BoxInk pos={[-0.27, 0.06, 0]} size={[0.09, 0.09, 0.09]} color="#fdf9f6" pad={0.003} />
      </group>

      {/* Head & Snout (dips down when sniffing!) */}
      <group position={[0.38, 0.58, 0]} rotation={[0, 0, headPitch]}>
        <BoxInk pos={[0.08, 0.08, 0]} size={[0.26, 0.24, 0.24]} color="#241726" />
        {/* White blaze on snout */}
        <BoxInk pos={[0.23, 0.03, 0]} size={[0.16, 0.12, 0.14]} color="#fdf9f6" pad={0.004} />
        <BoxInk pos={[0.31, 0.06, 0]} size={[0.05, 0.05, 0.06]} color="#111111" pad={0.002} />
        {/* Dot eyes */}
        <BoxInk pos={[0.14, 0.12, 0.125]} size={[0.04, 0.04, 0.02]} color="#fdf9f6" pad={0.001} />
        <BoxInk pos={[0.14, 0.12, -0.125]} size={[0.04, 0.04, 0.02]} color="#fdf9f6" pad={0.001} />
        {/* Pointed Collie Ears */}
        <BoxInk pos={[0.02, 0.24, 0.08]} size={[0.07, 0.11, 0.05]} color="#241726" rot={[0, 0, -0.2]} pad={0.003} />
        <BoxInk pos={[0.02, 0.24, -0.08]} size={[0.07, 0.11, 0.05]} color="#241726" rot={[0, 0, -0.2]} pad={0.003} />
        {/* Sniffing scent rings */}
        {sniffing && (
          <mesh position={[0.38, -0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[1 + ((lf % 18) / 18) * 0.7, 1 + ((lf % 18) / 18) * 0.7, 1]}>
            <ringGeometry args={[0.08, 0.12, 14]} />
            <meshBasicMaterial color="#ffd43b" transparent opacity={0.85 - ((lf % 18) / 18) * 0.75} side={THREE.DoubleSide} />
          </mesh>
        )}
      </group>

      {/* Optional Hero Silver Medal around collar */}
      {hasMedal && (
        <group position={[0.42, 0.36, 0]}>
          <BoxInk pos={[0, 0.08, 0]} size={[0.06, 0.16, 0.28]} color="#c8432a" pad={0.003} />
          <mesh position={[0.05, -0.02, 0]} rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry args={[0.075, 0.075, 0.025, 14]} />
            <meshStandardMaterial color="#e9ecef" roughness={0.2} metalness={0.5} />
          </mesh>
        </group>
      )}

      {/* 4 Legs */}
      {[
        [-0.24, 0.16, 0.1, swing],
        [0.24, 0.16, 0.1, -swing],
        [-0.24, 0.16, -0.1, -swing],
        [0.24, 0.16, -0.1, swing],
      ].map(([lx, ly, lz, rot], i) => (
        <BoxInk key={i} pos={[lx, ly, lz]} size={[0.09, 0.32, 0.09]} color="#fdf9f6" rot={[0, 0, rot]} />
      ))}
    </group>
  );
};

/** 7. South London Park Bush + Newspaper-Wrapped Bundle ("BOMB?!" scare -> Tearing open to reveal Gold Trophy!) */
export const ParkBushBundle: React.FC<{
  p: V3;
  lf?: number;
  bombScare?: boolean;
  reveal?: number; // 0 = wrapped bundle, 1 = torn open showing Jules Rimet Trophy!
}> = ({p, lf = 0, bombScare = false, reveal = 0}) => {
  const pulse = 1 + Math.sin(lf * 0.3) * 0.08;
  return (
    <group position={p}>
      {/* Layered Low-Poly Park Bush */}
      <BoxInk pos={[-0.45, 0.45, -0.35]} size={[0.9, 0.85, 0.75]} color="#2f9e44" />
      <BoxInk pos={[0.35, 0.38, -0.4]} size={[0.8, 0.7, 0.7]} color="#37b24d" />
      <BoxInk pos={[-0.05, 0.78, -0.45]} size={[0.95, 0.65, 0.65]} color="#40c057" />

      {/* Newspaper-wrapped bundle on the ground in front of bush */}
      <group position={[0.12, 0, 0.28]}>
        {reveal < 0.6 ? (
          <group>
            {/* Crumpled newspaper parcel + twine */}
            <BoxInk pos={[0, 0.18, 0]} size={[0.42, 0.32, 0.56]} color="#f4ead6" rot={[0.05, 0.22, 0]} />
            <BoxInk pos={[0, 0.19, 0]} size={[0.44, 0.34, 0.05]} color="#7a3b22" rot={[0.05, 0.22, 0]} pad={0.003} />
            <BoxInk pos={[0, 0.35, 0.05]} size={[0.3, 0.02, 0.12]} color="#241726" rot={[0, 0.22, 0]} pad={0.001} />
          </group>
        ) : (
          <>
            {/* Torn newspaper flaps on the ground */}
            <BoxInk pos={[-0.26, 0.03, 0.08]} size={[0.28, 0.04, 0.34]} color="#f4ead6" rot={[0, 0.4, -0.15]} pad={0.003} />
            <BoxInk pos={[0.26, 0.03, -0.05]} size={[0.28, 0.04, 0.34]} color="#e8d8b0" rot={[0, -0.3, 0.15]} pad={0.003} />
            {/* Gleaming Jules Rimet Trophy emerging! */}
            <JulesRimetTrophy p={[0, 0.05, 0]} scale={1.15} lf={lf} sparkle />
          </>
        )}

        {/* Comedic Red "BOMB?!" Warning Sphere when David thinks it's a bomb */}
        {bombScare && reveal < 0.6 && (
          <group position={[0, 0.65, 0]} scale={[pulse, pulse, pulse]}>
            <mesh>
              <sphereGeometry args={[0.16, 12, 12]} />
              <meshBasicMaterial color="#e03131" />
            </mesh>
            <BoxInk pos={[0, 0.22, 0]} size={[0.05, 0.16, 0.05]} color="#ffd43b" pad={0.002} />
          </group>
        )}
      </group>
    </group>
  );
};

/** 8. Police Station Interrogation Desk ("SUSPECT?" -> "CLEARED! £5,000 REWARD") */
export const PoliceInterrogationProp: React.FC<{p: V3; cleared?: boolean}> = ({p, cleared = false}) => {
  const tex = useMemo(
    () =>
      drawSign(
        cleared ? ['CLEARED!', '£5,000 REWARD'] : ['SUSPECT?!', 'POLICE QUESTIONING'],
        {w: 420, h: 120, bg: cleared ? '#2f9e44' : '#b2391f', fg: '#fbf3e0'},
      ),
    [cleared],
  );
  return (
    <group position={p}>
      {/* Wooden Desk */}
      <BoxInk pos={[0, 0.42, 0]} size={[1.45, 0.84, 0.72]} color="#7a3b22" />
      <BoxInk pos={[0, 0.86, 0]} size={[1.55, 0.08, 0.78]} color="#8a5a32" />
      {/* Case file & desk lamp */}
      <BoxInk pos={[-0.3, 0.92, 0.1]} size={[0.34, 0.04, 0.42]} color="#f4ead6" pad={0.003} />
      <BoxInk pos={[0.45, 1.15, -0.15]} size={[0.07, 0.5, 0.07]} color="#241726" />
      <BoxInk pos={[0.45, 1.42, -0.05]} size={[0.24, 0.14, 0.24]} color="#f2b234" />
      {/* Status Banner above desk */}
      <mesh position={[0, 1.85, 0]}>
        <planeGeometry args={[1.45, 0.4]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 9. Grand Finale: Dog of the Year Podium + Spillers 1-Year Free Dog Food Stack + Giant Golden Bone */
export const PicklesRewardPodium: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['DOG OF THE YEAR', '1 YEAR FREE FOOD!'], {w: 520, h: 140, bg: '#c8432a', fg: '#ffd43b'}), []);
  const bob = Math.sin(lf * 0.14) * 0.05;
  return (
    <group position={p}>
      {/* Red-carpeted Hero Podium */}
      <BoxInk pos={[0, 0.22, 0]} size={[1.6, 0.44, 1.2]} color="#c8432a" />
      <BoxInk pos={[0, 0.46, 0]} size={[1.68, 0.08, 1.28]} color="#f2b234" pad={0.008} />
      {/* Banner behind podium */}
      <LondonBanner p={[0, 2.35, -0.75]} title={['DOG OF THE YEAR', 'FREE FOOD 1 YEAR!']} bg="#c8432a" fg="#ffd43b" w={2.8} />
      {/* Stack of Colorful Dog Food Cans & Bags on left/right */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} position={[-0.95, 0.18 + i * 0.34, 0.1]}>
          <cylinderGeometry args={[0.16, 0.16, 0.32, 12]} />
          <meshStandardMaterial color={i === 1 ? '#f2b234' : '#2f6f73'} roughness={0.4} />
        </mesh>
      ))}
      <BoxInk pos={[0.98, 0.35, 0.05]} size={[0.46, 0.7, 0.32]} color="#f4ead6" />
      <BoxInk pos={[0.98, 0.42, 0.22]} size={[0.34, 0.22, 0.02]} color="#c8432a" pad={0.002} />
      {/* Floating Giant Golden Bone */}
      <group position={[0.98, 0.98 + bob, 0.1]} rotation={[0, 0, 0.18]}>
        <BoxInk pos={[0, 0, 0]} size={[0.42, 0.1, 0.1]} color="#ffd43b" pad={0.004} />
        <BoxInk pos={[-0.22, 0.04, 0]} size={[0.1, 0.14, 0.1]} color="#ffd43b" pad={0.003} />
        <BoxInk pos={[-0.22, -0.04, 0]} size={[0.1, 0.14, 0.1]} color="#ffd43b" pad={0.003} />
        <BoxInk pos={[0.22, 0.04, 0]} size={[0.1, 0.14, 0.1]} color="#ffd43b" pad={0.003} />
        <BoxInk pos={[0.22, -0.04, 0]} size={[0.1, 0.14, 0.1]} color="#ffd43b" pad={0.003} />
      </group>
      {/* Front plaque */}
      <mesh position={[0, 0.22, 0.62]}>
        <planeGeometry args={[1.15, 0.32]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};
