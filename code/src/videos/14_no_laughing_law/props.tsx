// 14_no_laughing_law props: Town Law Sign, Police Jail Cell, Gloomy Street, Courtroom Bench, Banana Peel & Dizzy Stars!
import React, {useMemo} from 'react';
import * as THREE from 'three';

type V3 = [number, number, number];

function bannerTex(lines: string[], bg = '#d9480f', fg = '#fff8dc'): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const x = c.getContext('2d')!;
  x.fillStyle = bg;
  x.fillRect(0, 0, 512, 192);
  x.strokeStyle = '#181818';
  x.lineWidth = 14;
  x.strokeRect(7, 7, 498, 178);
  x.fillStyle = fg;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.font = 'bold 46px sans-serif';
  lines.forEach((line, i) => {
    const y = lines.length === 1 ? 96 : 62 + i * 68;
    x.fillText(line, 256, y);
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export const LawBanner: React.FC<{p: V3; title: string[]; bg?: string}> = ({p, title, bg = '#d9480f'}) => {
  const tex = useMemo(() => bannerTex(title, bg), [title.join('|'), bg]);
  return (
    <group position={p}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.4, 1.25, 0.14]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      <mesh position={[-1.4, -0.95, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.7, 8]} />
        <meshStandardMaterial color="#3b2f2f" roughness={0.8} />
      </mesh>
      <mesh position={[1.4, -0.95, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 0.7, 8]} />
        <meshStandardMaterial color="#3b2f2f" roughness={0.8} />
      </mesh>
    </group>
  );
};

export const TownSignProp: React.FC<{p: V3; lf?: number}> = ({p}) => {
  const tex = useMemo(() => bannerTex(['NO LAUGHING!', 'FINE: $500'], '#c92a2a', '#ffffff'), []);
  return (
    <group position={p}>
      {/* Wooden post */}
      <mesh position={[0, 0.9, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 1.8, 10]} />
        <meshStandardMaterial color="#6c492d" roughness={0.8} />
      </mesh>
      {/* Sign board */}
      <mesh position={[0, 1.85, 0.04]}>
        <boxGeometry args={[1.9, 0.85, 0.1]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Crossed-out yellow smiley badge */}
      <mesh position={[0, 2.45, 0.06]}>
        <cylinderGeometry args={[0.28, 0.28, 0.06, 18]} />
        <meshStandardMaterial color="#fcc419" roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.45, 0.1]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.56, 0.07, 0.03]} />
        <meshStandardMaterial color="#e03131" roughness={0.3} />
      </mesh>
    </group>
  );
};

export const JailBarsProp: React.FC<{p: V3; lf?: number}> = ({p, lf = 0}) => {
  const sirenOn = Math.floor(lf / 8) % 2 === 0;
  const tex = useMemo(() => bannerTex(['CITY JAIL', 'NO SMILING!'], '#1c7ed6', '#ffffff'), []);
  return (
    <group position={p}>
      {/* Concrete base */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[2.5, 0.2, 1.5]} />
        <meshStandardMaterial color="#495057" roughness={0.9} />
      </mesh>
      {/* Back wall */}
      <mesh position={[0, 1.35, -0.65]}>
        <boxGeometry args={[2.4, 2.3, 0.16]} />
        <meshStandardMaterial color="#343a40" roughness={0.85} />
      </mesh>
      {/* Top beam */}
      <mesh position={[0, 2.45, 0]}>
        <boxGeometry args={[2.5, 0.22, 1.4]} />
        <meshStandardMaterial color="#212529" roughness={0.8} />
      </mesh>
      {/* Iron bars */}
      {[-0.9, -0.45, 0, 0.45, 0.9].map((x, idx) => (
        <mesh key={idx} position={[x, 1.3, 0.58]}>
          <cylinderGeometry args={[0.04, 0.04, 2.2, 8]} />
          <meshStandardMaterial color="#adb5bd" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      {/* Sign */}
      <mesh position={[0, 2.8, 0.2]}>
        <boxGeometry args={[1.6, 0.52, 0.08]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Flashing police siren */}
      <mesh position={[0, 3.18, 0.2]}>
        <cylinderGeometry args={[0.14, 0.16, 0.2, 12]} />
        <meshStandardMaterial
          color={sirenOn ? '#ff2a2a' : '#228be6'}
          emissive={sirenOn ? '#ff2a2a' : '#228be6'}
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
};

export const GloomyStreetProp: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => bannerTex(['NO JOKES!', 'STAY QUIET'], '#343a40', '#ced4da'), []);
  return (
    <group position={p}>
      {/* Park bench */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[1.9, 0.1, 0.55]} />
        <meshStandardMaterial color="#5c4033" roughness={0.85} />
      </mesh>
      <mesh position={[0, 0.85, -0.22]}>
        <boxGeometry args={[1.9, 0.5, 0.08]} />
        <meshStandardMaterial color="#5c4033" roughness={0.85} />
      </mesh>
      {[-0.75, 0.75].map((x, i) => (
        <mesh key={i} position={[x, 0.22, 0]}>
          <boxGeometry args={[0.12, 0.44, 0.48]} />
          <meshStandardMaterial color="#212529" roughness={0.7} />
        </mesh>
      ))}
      {/* Sign */}
      <mesh position={[1.45, 1.0, -0.1]}>
        <cylinderGeometry args={[0.05, 0.06, 2.0, 8]} />
        <meshStandardMaterial color="#495057" roughness={0.8} />
      </mesh>
      <mesh position={[1.45, 1.9, -0.04]}>
        <boxGeometry args={[1.35, 0.55, 0.08]} />
        <meshBasicMaterial map={tex} />
      </mesh>
    </group>
  );
};

export const CourtBenchProp: React.FC<{p: V3}> = ({p}) => {
  const tex = useMemo(() => bannerTex(['HIGH COURT', 'JUSTICE'], '#7f4f24', '#ffe066'), []);
  return (
    <group position={p}>
      {/* Judge desk */}
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[2.7, 1.3, 0.9]} />
        <meshStandardMaterial color="#6f4518" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.33, 0]}>
        <boxGeometry args={[2.85, 0.1, 1.0]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.6} />
      </mesh>
      {/* Front plaque */}
      <mesh position={[0, 0.72, 0.46]}>
        <boxGeometry args={[1.5, 0.58, 0.04]} />
        <meshBasicMaterial map={tex} />
      </mesh>
      {/* Gavel */}
      <mesh position={[0.7, 1.44, 0.25]} rotation={[0, 0.4, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 0.35, 8]} />
        <meshStandardMaterial color="#4a2c11" roughness={0.5} />
      </mesh>
      <mesh position={[0.56, 1.46, 0.31]} rotation={[0.4, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.22, 10]} />
        <meshStandardMaterial color="#3b230d" roughness={0.5} />
      </mesh>
    </group>
  );
};

export const BananaPeelProp: React.FC<{p: V3; fly?: number}> = ({p, fly = 0}) => {
  // fly: 0 = sitting on floor, >0 = flung sideways after slip!
  const px = p[0] + fly * 1.4;
  const py = p[1] + Math.sin(Math.min(1, fly) * Math.PI) * 1.2;
  const rz = fly * 6.0;
  return (
    <group position={[px, py, p[2]]} rotation={[0, 0, rz]}>
      {/* Center stem */}
      <mesh position={[0, 0.12, 0]}>
        <cylinderGeometry args={[0.06, 0.1, 0.16, 8]} />
        <meshStandardMaterial color="#ffd43b" roughness={0.4} />
      </mesh>
      {/* 3 splayed yellow peel petals */}
      {[0, 2.1, 4.2].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * 0.16, 0.04, Math.sin(ang) * 0.16]}
          rotation={[Math.sin(ang) * 0.9, ang, -Math.cos(ang) * 0.9]}
        >
          <boxGeometry args={[0.1, 0.26, 0.05]} />
          <meshStandardMaterial color="#fcc419" roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
};

export const DizzyStarsProp: React.FC<{p: V3; lf: number}> = ({p, lf}) => {
  const spin = lf * 0.22;
  return (
    <group position={p} rotation={[0, spin, 0]}>
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42]}>
            <octahedronGeometry args={[0.1, 0]} />
            <meshStandardMaterial color="#ffd43b" emissive="#fab005" emissiveIntensity={0.8} />
          </mesh>
        );
      })}
    </group>
  );
};
