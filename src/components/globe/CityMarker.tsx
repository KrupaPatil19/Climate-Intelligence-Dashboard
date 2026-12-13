import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface CityMarkerProps {
  lat: number;
  lon: number;
  name: string;
  temp: number;
  condition: string;
  humidity: number;
  isActive: boolean;
  onClick: () => void;
}

/** Convert lat/lon degrees to 3D point on unit sphere */
function latLonToVec3(lat: number, lon: number, radius: number = 1.02): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export const CityMarker: React.FC<CityMarkerProps> = ({
  lat, lon, name, temp, condition, humidity, isActive, onClick
}) => {
  const markerRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const outerRingRef = useRef<THREE.Mesh>(null!);

  const position = useMemo(() => latLonToVec3(lat, lon, 1.02), [lat, lon]);

  // For the label: slightly further out
  const labelPosition = useMemo(() => latLonToVec3(lat, lon, 1.18), [lat, lon]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (markerRef.current) {
      // Bobbing animation
      const bobAmplitude = isActive ? 0.012 : 0.006;
      markerRef.current.position.copy(
        position.clone().multiplyScalar(1 + Math.sin(t * 2 + lat) * bobAmplitude)
      );
      // Scale pulse for active
      const targetScale = isActive ? 1.6 + Math.sin(t * 3) * 0.15 : 1.0;
      markerRef.current.scale.setScalar(targetScale);
    }

    if (ringRef.current) {
      // Expand and fade ring for active city
      if (isActive) {
        const phase = (t % 2) / 2; // 0 to 1
        ringRef.current.scale.setScalar(1 + phase * 2.5);
        (ringRef.current.material as THREE.MeshBasicMaterial).opacity = 1 - phase;
      } else {
        ringRef.current.scale.setScalar(1);
        (ringRef.current.material as THREE.MeshBasicMaterial).opacity = 0;
      }
    }

    if (outerRingRef.current) {
      if (isActive) {
        const phase2 = ((t + 1) % 2) / 2;
        outerRingRef.current.scale.setScalar(1 + phase2 * 2.5);
        (outerRingRef.current.material as THREE.MeshBasicMaterial).opacity = (1 - phase2) * 0.5;
      } else {
        outerRingRef.current.scale.setScalar(1);
        (outerRingRef.current.material as THREE.MeshBasicMaterial).opacity = 0;
      }
    }
  });

  const activeColor = '#00e5ff';
  const inactiveColor = '#4dcfef';

  return (
    <group>
      {/* Outer ping ring */}
      <mesh ref={outerRingRef} position={position}>
        <ringGeometry args={[0.012, 0.018, 32]} />
        <meshBasicMaterial
          color={activeColor}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Inner ping ring */}
      <mesh ref={ringRef} position={position}>
        <ringGeometry args={[0.014, 0.022, 32]} />
        <meshBasicMaterial
          color={activeColor}
          transparent
          opacity={0}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Main dot marker */}
      <mesh ref={markerRef} position={position} onClick={onClick}>
        <sphereGeometry args={[isActive ? 0.016 : 0.011, 16, 16]} />
        <meshStandardMaterial
          color={isActive ? activeColor : inactiveColor}
          emissive={isActive ? activeColor : inactiveColor}
          emissiveIntensity={isActive ? 2.5 : 1.0}
          roughness={0}
          metalness={0.5}
        />
      </mesh>

      {/* City info label — only for active city */}
      {isActive && (
        <Html
          position={labelPosition}
          center
          occlude={false}
          style={{ pointerEvents: 'none' }}
        >
          <div
            style={{
              background: 'rgba(3, 12, 28, 0.92)',
              border: '1px solid rgba(0, 229, 255, 0.45)',
              borderRadius: '12px',
              padding: '10px 14px',
              minWidth: '140px',
              boxShadow: '0 8px 32px rgba(0,0,0,0.6), 0 0 16px rgba(0,229,255,0.2)',
              backdropFilter: 'blur(16px)',
              fontFamily: 'Outfit, sans-serif',
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          >
            <div style={{ color: '#00e5ff', fontWeight: 800, fontSize: '12px', letterSpacing: '0.08em', marginBottom: '6px' }}>
              📍 {name}
            </div>
            <div style={{ color: '#ffffff', fontWeight: 700, fontSize: '20px', lineHeight: 1, marginBottom: '4px' }}>
              {temp}°C
            </div>
            <div style={{ color: '#8fc8e8', fontSize: '10px', marginBottom: '4px' }}>
              {condition}
            </div>
            <div style={{ color: '#5a9ab8', fontSize: '10px', fontFamily: 'JetBrains Mono, monospace' }}>
              Humidity {humidity}%
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};
