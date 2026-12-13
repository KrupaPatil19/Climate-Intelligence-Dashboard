import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface AtmosphereProps {
  radius?: number;
  cityColor?: string;
}

export const Atmosphere: React.FC<AtmosphereProps> = ({ radius = 1.08, cityColor = '#00c8e8' }) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  // Parse city color for the uniform
  const colorVec = useMemo(() => {
    const c = new THREE.Color(cityColor);
    return [c.r, c.g, c.b];
  }, [cityColor]);

  const atmosphereShader = useMemo(
    () => ({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        uniform vec3 glowColor;
        uniform float intensity;
        void main() {
          float strength = dot(vNormal, vec3(0.0, 0.0, 1.0));
          strength = 1.0 - abs(strength);
          strength = pow(strength, 3.0) * intensity;
          gl_FragColor = vec4(glowColor, strength * 0.85);
        }
      `,
      uniforms: {
        glowColor: { value: new THREE.Vector3(...colorVec) },
        intensity: { value: 1.2 },
      },
      transparent: true,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
    [colorVec]
  );

  useFrame(({ clock }) => {
    if (meshRef.current) {
      // Subtle atmosphere breathe
      const t = clock.getElapsedTime();
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      if (mat.uniforms) {
        mat.uniforms.intensity.value = 1.1 + Math.sin(t * 0.5) * 0.15;
      }
    }
  });

  return (
    <mesh ref={meshRef} scale={[radius, radius, radius]}>
      <sphereGeometry args={[1, 64, 64]} />
      <shaderMaterial
        vertexShader={atmosphereShader.vertexShader}
        fragmentShader={atmosphereShader.fragmentShader}
        uniforms={atmosphereShader.uniforms}
        transparent={atmosphereShader.transparent}
        side={atmosphereShader.side}
        blending={atmosphereShader.blending}
        depthWrite={atmosphereShader.depthWrite}
      />
    </mesh>
  );
};
