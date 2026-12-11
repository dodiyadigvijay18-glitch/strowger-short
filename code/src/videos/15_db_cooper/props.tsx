// 15_db_cooper props: Full Flight 305 Cabin Interior, Briefcase Bomb, Seattle Airport Terminal + Control Tower + Runway + Jet,
// Stormy Washington Woods below Rear-Stair Jump, and 1980 Columbia Riverbank + FBI Tent & Bridge!
import React, {useMemo} from 'react';
import * as THREE from 'three';

type V3 = [number, number, number];

function signTex(lines: string[], bg = '#1c3d6e', fg = '#ffffff'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const x = c.getContext('2d')!;
  x.fillStyle = bg;
  x.fillRect(0, 0, 512, 192);
  x.strokeStyle = '#111111';
  x.lineWidth = 14;
  x.strokeRect(7, 7, 498, 178);
  x.fillStyle = fg;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = 'bold 44px sans-serif';
  lines.forEach((line, i) => {
    const y = lines.length === 1 ? 96 : 62 + i * 68;
    x.fillText(line, 256, y);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export const MysteryBanner: React.FC<{p: V3; title: string[]; bg?: string}> = ({p, title, bg = '#1c3d6e'}) => {
  const tex = useMemo(() => signTex(title, bg), [title.join('|'), bg]);
  return (
    <group position={p}>
      <mesh>
        <boxGeometry args={[3.5, 1.25, 0.14]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const PlaneCabinProp: React.FC<{p: V3}> = ({p}) => (
  <group position={p}>
    {/* Cabin floor + red aisle carpet */}
    <mesh position={[0, 0.04, 0.6]}>
      <boxGeometry args={[8.4, 0.08, 3.8]} />
      <meshStandardMaterial color="#364fc7" roughness={0.9} />
    </mesh>
    <mesh position={[0, 0.09, 1.15]}>
      <boxGeometry args={[8.4, 0.02, 0.9]} />
      <meshStandardMaterial color="#c92a2a" roughness={0.85} />
    </mesh>
    {/* Cabin wall + windows */}
    <mesh position={[0, 1.65, -0.95]}>
      <boxGeometry args={[8.4, 3.2, 0.2]} />
      <meshStandardMaterial color="#f1f3f5" roughness={0.6} />
    </mesh>
    {/* Overhead luggage bins */}
    <mesh position={[0, 2.75, -0.55]}>
      <boxGeometry args={[8.2, 0.55, 0.7]} />
      <meshStandardMaterial color="#dee2e6" roughness={0.5} />
    </mesh>
    {/* Cabin ceiling */}
    <mesh position={[0, 3.25, 0.5]}>
      <boxGeometry args={[8.4, 0.16, 3.6]} />
      <meshStandardMaterial color="#e9ecef" roughness={0.6} />
    </mesh>
    {/* Cockpit door on left */}
    <mesh position={[-3.55, 1.35, -0.82]}>
      <boxGeometry args={[0.9, 2.1, 0.08]} />
      <meshStandardMaterial color="#495057" roughness={0.7} />
    </mesh>
    {[-2.4, -1.2, 0, 1.2, 2.4].map((x, i) => (
      <mesh key={i} position={[x, 1.65, -0.82]}>
        <boxGeometry args={[0.55, 0.72, 0.06]} />
        <meshStandardMaterial color="#74c0fc" emissive="#339af0" emissiveIntensity={0.45} />
      </mesh>
    ))}
    {/* Blue airplane seats */}
    {[-2.2, -0.8, 0.6, 2.0].map((x, i) => (
      <group key={i} position={[x, 0, 0.15]}>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[0.95, 0.18, 0.7]} />
          <meshStandardMaterial color="#1971c2" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.95, -0.28]}>
          <boxGeometry args={[0.95, 0.95, 0.16]} />
          <meshStandardMaterial color="#1864ab" roughness={0.7} />
        </mesh>
      </group>
    ))}
  </group>
);

export const BriefcaseBombProp: React.FC<{p: V3; open?: boolean; lf?: number}> = ({p, open = false, lf = 0}) => {
  const blink = Math.floor(lf / 6) % 2 === 0;
  return (
    <group position={p}>
      <mesh position={[0, 0.72, 0]}>
        <boxGeometry args={[1.1, 0.08, 0.65]} />
        <meshStandardMaterial color="#ced4da" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.84, 0]}>
        <boxGeometry args={[0.72, 0.16, 0.48]} />
        <meshStandardMaterial color="#212529" roughness={0.5} />
      </mesh>
      <mesh position={[0, open ? 1.12 : 0.94, open ? -0.22 : 0]} rotation={[open ? -1.25 : 0, 0, 0]}>
        <boxGeometry args={[0.72, 0.07, 0.48]} />
        <meshStandardMaterial color="#111111" roughness={0.4} />
      </mesh>
      {open && (
        <group position={[0, 0.94, 0]}>
          {[-0.14, 0, 0.14].map((x, i) => (
            <mesh key={i} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.045, 0.045, 0.28, 10]} />
              <meshStandardMaterial color="#e03131" roughness={0.4} />
            </mesh>
          ))}
          <mesh position={[0.2, 0.06, 0.1]}>
            <sphereGeometry args={[0.05, 10, 10]} />
            <meshStandardMaterial color="#ff2a2a" emissive="#ff2a2a" emissiveIntensity={blink ? 2.2 : 0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const RansomTarmacProp: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => signTex(['$200,000 CASH', '4 PARACHUTES'], '#2b8a3e', '#fff9db'), []);
  const termTex = useMemo(() => signTex(['SEATTLE', 'AIRPORT'], '#1864ab', '#ffffff'), []);
  return (
    <group position={p}>
      {/* Airport asphalt tarmac + white runway dashes */}
      <mesh position={[0, 0.02, 0.6]}>
        <boxGeometry args={[12.0, 0.04, 6.0]} />
        <meshStandardMaterial color="#343a40" roughness={0.95} />
      </mesh>
      {[-4.0, -2.0, 0, 2.0, 4.0].map((x, i) => (
        <mesh key={i} position={[x, 0.05, 1.9]}>
          <boxGeometry args={[1.0, 0.02, 0.16]} />
          <meshStandardMaterial color="#f8f9fa" />
        </mesh>
      ))}
      {/* Airport Terminal Building (left background) */}
      <group position={[-3.8, 0, -1.5]}>
        <mesh position={[0, 1.35, 0]}>
          <boxGeometry args={[4.2, 2.7, 1.8]} />
          <meshStandardMaterial color="#ced4da" roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.45, 0.92]}>
          <boxGeometry args={[3.6, 1.1, 0.06]} />
          <meshStandardMaterial color="#4dabf7" emissive="#228be6" emissiveIntensity={0.3} />
        </mesh>
        <mesh position={[0, 2.35, 0.94]}>
          <boxGeometry args={[2.1, 0.65, 0.08]} />
          <meshBasicMaterial map={termTex} />
        </mesh>
      </group>
      {/* Air Traffic Control Tower (right background) */}
      <group position={[4.1, 0, -1.6]}>
        <mesh position={[0, 2.1, 0]}>
          <cylinderGeometry args={[0.45, 0.6, 4.2, 10]} />
          <meshStandardMaterial color="#adb5bd" roughness={0.7} />
        </mesh>
        <mesh position={[0, 4.45, 0]}>
          <cylinderGeometry args={[1.05, 0.75, 0.85, 12]} />
          <meshStandardMaterial color="#339af0" emissive="#1c7ed6" emissiveIntensity={0.4} />
        </mesh>
        <mesh position={[0, 4.95, 0]}>
          <cylinderGeometry args={[1.1, 1.1, 0.14, 12]} />
          <meshStandardMaterial color="#212529" />
        </mesh>
      </group>
      {/* Green cash duffel bag + dollar stacks */}
      <mesh position={[-0.75, 0.35, 0.2]}>
        <boxGeometry args={[0.95, 0.58, 0.55]} />
        <meshStandardMaterial color="#2b8a3e" roughness={0.7} />
      </mesh>
      {[-0.95, -0.75, -0.55].map((x, i) => (
        <mesh key={i} position={[x, 0.68, 0.2]}>
          <boxGeometry args={[0.16, 0.12, 0.3]} />
          <meshStandardMaterial color="#40c057" roughness={0.5} />
        </mesh>
      ))}
      {/* 4 Parachute packs stacked */}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[0.65 + (i % 2) * 0.55, 0.22 + Math.floor(i / 2) * 0.38, 0.2]}>
          <boxGeometry args={[0.46, 0.32, 0.4]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#e67700' : '#d9480f'} roughness={0.6} />
        </mesh>
      ))}
      <mesh position={[0, 1.55, -0.3]}>
        <boxGeometry args={[1.9, 0.72, 0.08]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const PlaneRearJumpProp: React.FC<{p: V3; lf: number; cooperY: number}> = ({p, lf, cooperY}) => {
  const lightning = lf % 75 < 4;
  const openChute = lf >= 95;
  return (
    <group position={p}>
      {/* Dark Washington pine forest & hills below */}
      {[-4.2, -2.5, -0.8, 1.0, 2.8, 4.4].map((x, i) => (
        <group key={i} position={[x, 0, -1.6 + (i % 2) * 0.6]}>
          <mesh position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.12, 0.16, 0.9, 8]} />
            <meshStandardMaterial color="#3b2818" />
          </mesh>
          <mesh position={[0, 1.35, 0]}>
            <coneGeometry args={[0.75, 1.6, 8]} />
            <meshStandardMaterial color="#1b4332" roughness={0.9} />
          </mesh>
        </group>
      ))}
      {/* Boeing 727 fuselage tail */}
      <mesh position={[-0.9, 2.55, -0.2]}>
        <boxGeometry args={[4.4, 1.6, 1.6]} />
        <meshStandardMaterial color={lightning ? '#ffffff' : '#dee2e6'} roughness={0.4} />
      </mesh>
      {/* Tail fin */}
      <mesh position={[-2.2, 3.8, -0.2]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[1.2, 1.5, 0.2]} />
        <meshStandardMaterial color="#c92a2a" roughness={0.5} />
      </mesh>
      {/* Lowered rear airstair */}
      <mesh position={[1.1, 1.4, 0.35]} rotation={[0, 0, -0.65]}>
        <boxGeometry args={[1.9, 0.16, 0.75]} />
        <meshStandardMaterial color="#adb5bd" metalness={0.5} roughness={0.4} />
      </mesh>
      {/* Open parachute canopy above Cooper as he drops */}
      {openChute && (
        <group position={[1.7, cooperY + 2.35, 1.1]}>
          <mesh>
            <sphereGeometry args={[1.15, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color="#ff922b" side={THREE.DoubleSide} roughness={0.6} />
          </mesh>
          <mesh position={[-0.45, -0.55, 0]} rotation={[0, 0, -0.25]}>
            <cylinderGeometry args={[0.015, 0.015, 1.2, 6]} />
            <meshStandardMaterial color="#f8f9fa" />
          </mesh>
          <mesh position={[0.45, -0.55, 0]} rotation={[0, 0, 0.25]}>
            <cylinderGeometry args={[0.015, 0.015, 1.2, 6]} />
            <meshStandardMaterial color="#f8f9fa" />
          </mesh>
        </group>
      )}
    </group>
  );
};

export const RiverbankMysteryProp: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => signTex(['1980: $6,000 FOUND', 'CASE UNSOLVED!'], '#c92a2a', '#ffffff'), []);
  return (
    <group position={p}>
      {/* Columbia River water strip */}
      <mesh position={[0, 0.04, -1.2]}>
        <boxGeometry args={[10.5, 0.08, 2.4]} />
        <meshStandardMaterial color="#1c7ed6" roughness={0.2} />
      </mesh>
      {/* Sandy riverbank */}
      <mesh position={[0, 0.06, 0.9]}>
        <boxGeometry args={[10.5, 0.12, 2.6]} />
        <meshStandardMaterial color="#e9c46a" roughness={0.95} />
      </mesh>
      {/* Distant wooden riverside cabin & pine trees */}
      <group position={[-3.8, 0, -2.6]}>
        <mesh position={[0, 0.75, 0]}>
          <boxGeometry args={[1.8, 1.5, 1.4]} />
          <meshStandardMaterial color="#8d5524" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.75, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.45, 0.9, 4]} />
          <meshStandardMaterial color="#a63a2b" roughness={0.8} />
        </mesh>
      </group>
      {[2.6, 3.9, -2.1].map((x, i) => (
        <group key={i} position={[x, 0, -2.5]}>
          <mesh position={[0, 0.5, 0]}>
            <cylinderGeometry args={[0.12, 0.16, 1.0, 8]} />
            <meshStandardMaterial color="#5c3a21" />
          </mesh>
          <mesh position={[0, 1.5, 0]}>
            <coneGeometry args={[0.8, 1.7, 8]} />
            <meshStandardMaterial color="#2b9348" roughness={0.85} />
          </mesh>
        </group>
      ))}
      {/* Scattered $20 bills on sand */}
      {[-0.9, -0.3, 0.4, 0.9].map((x, i) => (
        <mesh key={i} position={[x, 0.15, 0.8 + (i % 2) * 0.25]} rotation={[0, i * 0.6, 0]}>
          <boxGeometry args={[0.28, 0.02, 0.14]} />
          <meshStandardMaterial color="#2f9e44" roughness={0.6} />
        </mesh>
      ))}
      {/* FBI Unsolved Board */}
      <mesh position={[0, 1.45, 0.1]}>
        <cylinderGeometry args={[0.07, 0.08, 1.8, 8]} />
        <meshStandardMaterial color="#343a40" />
      </mesh>
      <mesh position={[0, 2.1, 0.15]}>
        <boxGeometry args={[2.3, 0.85, 0.1]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};
