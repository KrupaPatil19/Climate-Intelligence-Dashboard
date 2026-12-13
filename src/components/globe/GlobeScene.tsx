import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import { EarthGlobe } from './EarthGlobe';
import type { CityId, CityClimateSnapshot } from '../../types/climate';

interface GlobeSceneProps {
  snapshots: CityClimateSnapshot[];
  activeCityId: CityId;
  onCitySelect: (id: CityId) => void;
  className?: string;
}

/** Fallback shown while Three.js loads */
const GlobeFallback: React.FC = () => (
  <div
    className="w-full h-full flex items-center justify-center"
    style={{
      background: 'radial-gradient(circle at 40% 35%, #0a3050 0%, #04111f 50%, #020912 100%)',
      borderRadius: '50%',
    }}
  >
    <div className="text-center">
      <div className="w-16 h-16 border-2 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin mx-auto mb-3" />
      <p className="text-cyan-400/60 text-xs font-mono">Initializing WebGL</p>
    </div>
  </div>
);

/** WebGL not supported fallback */
const NoWebGLFallback: React.FC = () => (
  <div
    className="w-full h-full flex items-center justify-center"
    style={{
      background: 'radial-gradient(circle at 42% 38%, rgba(0,200,232,0.45) 0%, rgba(20,184,166,0.18) 45%, transparent 72%), radial-gradient(circle at 35% 30%, #1a5070 0%, #0c3550 14%, #073060 34%, #031830 58%, #010810 100%)',
      borderRadius: '50%',
      boxShadow: '0 0 80px rgba(0,180,230,0.35)',
    }}
  >
    <p className="text-slate-400 text-xs text-center px-4">
      WebGL unavailable — enable hardware acceleration
    </p>
  </div>
);

export const GlobeScene: React.FC<GlobeSceneProps> = ({
  snapshots,
  activeCityId,
  onCitySelect,
  className = '',
}) => {
  // Check WebGL support
  const hasWebGL = (() => {
    try {
      const canvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
      );
    } catch {
      return false;
    }
  })();

  if (!hasWebGL) return <NoWebGLFallback />;

  return (
    <div className={`relative ${className}`} aria-label="Interactive 3D Earth Globe">
      <Canvas
        camera={{
          position: [0, 0, 2.8],
          fov: 45,
          near: 0.1,
          far: 100,
        }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        {/* Ambient lighting */}
        <ambientLight intensity={0.18} color="#a0d8f8" />

        {/* Key light — sun direction */}
        <directionalLight
          position={[3, 1.5, 2]}
          intensity={1.8}
          color="#fff8f0"
          castShadow={false}
        />

        {/* Fill light */}
        <directionalLight
          position={[-2, -1, -1]}
          intensity={0.15}
          color="#1a4a80"
        />

        {/* Deep space star field */}
        <Stars
          radius={60}
          depth={30}
          count={2000}
          factor={3}
          saturation={0.2}
          fade
          speed={0.3}
        />

        <Suspense fallback={null}>
          <EarthGlobe
            snapshots={snapshots}
            activeCityId={activeCityId}
            onCitySelect={onCitySelect}
          />
        </Suspense>

        {/* Interactive controls */}
        <OrbitControls
          enableZoom
          enablePan={false}
          enableRotate
          zoomSpeed={0.5}
          rotateSpeed={0.5}
          minDistance={1.6}
          maxDistance={5}
          autoRotate={false}
          dampingFactor={0.08}
          enableDamping
        />
      </Canvas>
    </div>
  );
};
