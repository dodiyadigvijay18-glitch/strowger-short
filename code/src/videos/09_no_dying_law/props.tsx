// 09_no_dying_law props: Hyper-detailed Rick's Clips 3D props for Sarpourenx, France (2008 "No Dying" Law).
// Follows Rick's Clips Master Spec: saturated palette, #241726 ink outlines, memoized drawSign, zero pure black.
import React, {useMemo} from 'react';
import type {V3} from '../../engine/core/clock';
import {drawSign} from '../../engine/look/draw';
import {BoxInk} from '../../engine/kits/world/places';

/** Reusable Memoized French Village Banner */
export const FrenchBanner: React.FC<{p: V3; title: string[]; bg?: string; fg?: string; w?: number; h?: number}> = ({
  p,
  title,
  bg = '#2a5f9a',
  fg = '#fbf3e0',
  w = 3.0,
  h = 0.84,
}) => {
  const tex = useMemo(() => drawSign(title, {w: 640, h: 170, bg, fg}), [title.join('|'), bg, fg]);
  return (
    <group position={p}>
      <BoxInk pos={[-w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      <BoxInk pos={[w * 0.36, -1.35, -0.05]} size={[0.11, 2.7, 0.11]} color="#5c3a21" pad={0.01} />
      {/* French Tricolor accent strip on top */}
      <BoxInk pos={[-w * 0.32, h * 0.56, -0.01]} size={[w * 0.32, 0.09, 0.06]} color="#2a5f9a" pad={0.004} />
      <BoxInk pos={[0, h * 0.56, -0.01]} size={[w * 0.32, 0.09, 0.06]} color="#fdf9f6" pad={0.004} />
      <BoxInk pos={[w * 0.32, h * 0.56, -0.01]} size={[w * 0.32, 0.09, 0.06]} color="#c8432a" pad={0.004} />
      <BoxInk pos={[0, 0, -0.02]} size={[w, h, 0.07]} color="#241726" pad={0.014} />
      <mesh position={[0, 0, 0.02]}>
        <planeGeometry args={[w - 0.14, h - 0.12]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 1. Town Hall "NO DYING!" Decree Sign + Red Prohibition Crossed-Out Gravestone */
export const NoDyingSignPost: React.FC<{p: V3; lf?: number; showPenalty?: boolean}> = ({
  p,
  lf = 0,
  showPenalty = true,
}) => {
  const tex = useMemo(
    () =>
      drawSign(
        showPenalty ? ['NO DYING!', 'HEAVY PENALTY!'] : ['SARPOURENX', '260 RESIDENTS'],
        {w: 440, h: 140, bg: showPenalty ? '#b2391f' : '#2a5f9a', fg: '#fbf3e0'},
      ),
    [showPenalty],
  );
  const pulse = 1 + Math.sin(lf * 0.22) * 0.05;

  return (
    <group position={p}>
      {/* Wooden signpost */}
      <BoxInk pos={[0, 0.95, 0]} size={[0.14, 1.9, 0.14]} color="#6b4226" />
      <BoxInk pos={[0, 1.85, 0.02]} size={[1.48, 0.56, 0.08]} color="#241726" pad={0.012} />
      <mesh position={[0, 1.85, 0.07]}>
        <planeGeometry args={[1.38, 0.46]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Red Prohibition Ring + Crossed-Out Mini Gravestone */}
      <group position={[0, 2.55, 0.05]} scale={[pulse, pulse, pulse]}>
        <BoxInk pos={[0, -0.04, 0]} size={[0.24, 0.34, 0.08]} color="#cbd5e1" pad={0.005} />
        <mesh>
          <torusGeometry args={[0.3, 0.05, 8, 20]} />
          <meshStandardMaterial color="#e03131" roughness={0.35} />
        </mesh>
        <BoxInk pos={[0, 0, 0.05]} size={[0.56, 0.07, 0.04]} color="#e03131" rot={[0, 0, 0.78]} pad={0.004} />
      </group>
    </group>
  );
};

/** 2. Packed French Village Cemetery ("0 PLOTS LEFT!" / "CEMETERY FULL!") */
export const FullCemeteryProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['CEMETERY FULL!', '0 PLOTS LEFT'], {w: 420, h: 120, bg: '#b2391f', fg: '#ffd43b'}), []);
  const stones: [number, number, number][] = [
    [-0.75, -0.2, 0.06],
    [-0.25, -0.25, -0.05],
    [0.25, -0.2, 0.04],
    [0.75, -0.25, -0.07],
    [-0.5, 0.28, -0.04],
    [0.0, 0.3, 0.05],
    [0.5, 0.28, -0.06],
  ];
  const blink = 0.85 + Math.sin(lf * 0.25) * 0.15;

  return (
    <group position={p}>
      {/* Stone & Grass Plot Base */}
      <BoxInk pos={[0, 0.06, 0]} size={[2.3, 0.12, 1.35]} color="#3f7d44" />
      {/* Low Stone Wall at Back */}
      <BoxInk pos={[0, 0.38, -0.62]} size={[2.3, 0.56, 0.16]} color="#64748b" />
      {/* Packed Rows of Tilted Stone Headstones */}
      {stones.map(([sx, sz, tilt], i) => (
        <group key={i} position={[sx, 0.35, sz]} rotation={[0, 0, tilt]}>
          <BoxInk pos={[0, 0, 0]} size={[0.28, 0.46, 0.1]} color="#cbd5e1" pad={0.006} />
          <BoxInk pos={[0, 0.06, 0.055]} size={[0.16, 0.04, 0.01]} color="#475569" pad={0.002} />
          <BoxInk pos={[0, 0.06, 0.055]} size={[0.04, 0.18, 0.01]} color="#475569" pad={0.002} />
        </group>
      ))}
      {/* Cypress Trees */}
      {[-1.05, 1.05].map((tx, i) => (
        <group key={i} position={[tx, 0.1, -0.5]}>
          <BoxInk pos={[0, 0.3, 0]} size={[0.1, 0.5, 0.1]} color="#5c3a21" />
          <BoxInk pos={[0, 0.9, 0]} size={[0.32, 0.9, 0.32]} color="#2f6f73" />
        </group>
      ))}
      {/* "CEMETERY FULL!" Banner */}
      <group position={[0, 1.45, -0.35]} scale={[blink, blink, blink]}>
        <BoxInk pos={[0, 0, -0.02]} size={[1.55, 0.48, 0.06]} color="#241726" pad={0.01} />
        <mesh position={[0, 0, 0.02]}>
          <planeGeometry args={[1.45, 0.4]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      </group>
    </group>
  );
};

/** 3. French Courtroom Bench + Animated Slamming Gavel + "REJECTED!" Land Request */
export const FrenchCourtroomBench: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(() => drawSign(['LAND REQUEST', 'REJECTED!'], {w: 400, h: 120, bg: '#b2391f', fg: '#fbf3e0'}), []);
  const gavelSwing = -Math.abs(Math.sin(lf * 0.22)) * 0.65;

  return (
    <group position={p}>
      {/* Tall Mahogany Judge's Bench */}
      <BoxInk pos={[0, 0.55, 0]} size={[1.85, 1.1, 0.78]} color="#5c3a21" />
      <BoxInk pos={[0, 1.14, 0]} size={[1.95, 0.1, 0.86]} color="#8a5a32" />
      {/* Golden Scales of Justice on Left */}
      <group position={[-0.58, 1.45, 0.1]}>
        <BoxInk pos={[0, -0.1, 0]} size={[0.05, 0.38, 0.05]} color="#f2b234" pad={0.003} />
        <BoxInk pos={[0, 0.08, 0]} size={[0.36, 0.03, 0.03]} color="#f2b234" pad={0.003} />
        <BoxInk pos={[-0.16, -0.02, 0]} size={[0.12, 0.04, 0.12]} color="#ffd43b" pad={0.003} />
        <BoxInk pos={[0.16, -0.02, 0]} size={[0.12, 0.04, 0.12]} color="#ffd43b" pad={0.003} />
      </group>
      {/* Animated Slamming Gavel on Right */}
      <group position={[0.52, 1.25, 0.12]} rotation={[0, 0, gavelSwing]}>
        <BoxInk pos={[-0.15, 0.06, 0]} size={[0.34, 0.05, 0.05]} color="#7a3b22" pad={0.003} />
        <BoxInk pos={[0.04, 0.08, 0]} size={[0.12, 0.2, 0.12]} color="#5c3a21" pad={0.004} />
      </group>
      {/* "LAND REQUEST REJECTED!" Sign */}
      <mesh position={[0, 0.62, 0.41]}>
        <planeGeometry args={[1.25, 0.36]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 4. Mayor Gerard's Office Desk (Warm Lamp, Official Decree & Animated Red Stamp!) */
export const MayorOfficeDesk: React.FC<{p: V3; lf?: number; stamped?: boolean}> = ({
  p,
  lf = 0,
  stamped = true,
}) => {
  const tex = useMemo(() => drawSign(['MAYOR GERARD', 'NEW LAW 2008'], {w: 400, h: 110, bg: '#2f6f73', fg: '#ffd43b'}), []);
  const stampY = stamped ? 0.98 + Math.abs(Math.sin(lf * 0.2)) * 0.28 : 1.32;

  return (
    <group position={p}>
      {/* Wooden Office Desk */}
      <BoxInk pos={[0, 0.42, 0]} size={[1.65, 0.84, 0.78]} color="#7a3b22" />
      <BoxInk pos={[0, 0.87, 0]} size={[1.75, 0.08, 0.85]} color="#8a5a32" />
      {/* Warm Glowing Desk Lamp with Bloom */}
      <BoxInk pos={[-0.58, 1.15, -0.18]} size={[0.06, 0.5, 0.06]} color="#241726" />
      <BoxInk pos={[-0.54, 1.4, -0.1]} size={[0.28, 0.16, 0.28]} color="#2f6f73" />
      <mesh position={[-0.54, 1.32, -0.1]}>
        <sphereGeometry args={[0.1, 10, 10]} />
        <meshBasicMaterial color="#ffd43b" />
      </mesh>
      {/* Official Decree Parchment & Animated Red Stamp */}
      <BoxInk pos={[0.05, 0.92, 0.08]} size={[0.52, 0.03, 0.62]} color="#fbf3e0" pad={0.003} />
      <group position={[0.05, stampY, 0.12]}>
        <BoxInk pos={[0, 0.06, 0]} size={[0.18, 0.07, 0.18]} color="#c8432a" pad={0.004} />
        <BoxInk pos={[0, 0.16, 0]} size={[0.07, 0.16, 0.07]} color="#5c3a21" pad={0.003} />
      </group>
      {/* Inkwell & Pen */}
      <BoxInk pos={[0.52, 0.95, 0.1]} size={[0.1, 0.1, 0.1]} color="#241726" pad={0.002} />
      <BoxInk pos={[0.56, 1.08, 0.1]} size={[0.03, 0.24, 0.03]} color="#f2b234" rot={[0, 0, -0.35]} pad={0.002} />
      {/* Mayor Nameplate */}
      <mesh position={[0, 0.48, 0.41]}>
        <planeGeometry args={[1.18, 0.32]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

/** 5. Village Notice Wall with Giant Pinned "NO DYING ALLOWED" Poster */
export const VillageNoticeWall: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(
    () => drawSign(['NO DYING HERE!', 'BY ORDER OF MAYOR'], {w: 480, h: 150, bg: '#fbf3e0', fg: '#b2391f'}),
    [],
  );
  const seal = 1 + Math.sin(lf * 0.24) * 0.06;

  return (
    <group position={p}>
      {/* Cream French Plaster Wall */}
      <BoxInk pos={[0, 1.15, -0.15]} size={[2.3, 2.3, 0.24]} color="#e8d8b0" />
      <BoxInk pos={[0, 2.34, -0.15]} size={[2.44, 0.16, 0.3]} color="#c8432a" />
      {/* Giant Pinned Decree Poster */}
      <BoxInk pos={[0, 1.32, 0]} size={[1.55, 0.95, 0.04]} color="#241726" pad={0.01} />
      <mesh position={[0, 1.32, 0.03]}>
        <planeGeometry args={[1.45, 0.46]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Wax Red Seal */}
      <mesh position={[0.45, 0.98, 0.04]} scale={[seal, seal, seal]}>
        <cylinderGeometry args={[0.11, 0.11, 0.03, 14]} />
        <meshStandardMaterial color="#e03131" roughness={0.4} />
      </mesh>
    </group>
  );
};

/** 6. Comedic Finale Gag: Tombstone Behind Jail Bars ("CAN'T JAIL A GHOST!") + Govt Attention Banner */
export const ComedicGraveJailProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const tex = useMemo(
    () => drawSign(["CAN'T JAIL", 'A GHOST!'], {w: 380, h: 120, bg: '#2f6f73', fg: '#ffd43b'}),
    [],
  );
  const wobble = Math.sin(lf * 0.2) * 0.05;

  return (
    <group position={p}>
      <BoxInk pos={[0, 0.12, 0]} size={[1.4, 0.24, 0.9]} color="#475569" />
      {/* Stone Tombstone inside mini-jail */}
      <BoxInk pos={[0, 0.62, -0.05]} size={[0.52, 0.76, 0.16]} color="#cbd5e1" rot={[0, 0, wobble]} />
      {/* Prison Bars in front of Tombstone */}
      {[-0.36, -0.18, 0, 0.18, 0.36].map((bx, i) => (
        <BoxInk key={i} pos={[bx, 0.72, 0.25]} size={[0.045, 1.0, 0.045]} color="#241726" pad={0.003} />
      ))}
      <BoxInk pos={[0, 1.2, 0.25]} size={[0.92, 0.07, 0.07]} color="#241726" pad={0.004} />
      {/* Comedic Sign */}
      <mesh position={[0, 1.68, 0.08]}>
        <planeGeometry args={[1.25, 0.38]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};
