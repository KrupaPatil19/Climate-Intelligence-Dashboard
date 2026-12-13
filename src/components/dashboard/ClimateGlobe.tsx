import React from 'react';

/**
 * ClimateGlobe — a lightweight, dependency-free 3D-style rotating globe.
 *
 * Built entirely from layered CSS gradients, radial shading and CSS 3D
 * transforms (no WebGL / three.js), so it stays cheap to paint and has
 * no bundle-size cost. Purely decorative: aria-hidden, non-interactive,
 * and respects prefers-reduced-motion.
 */
export const ClimateGlobe: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none animate-globe-in ${className}`}
      style={{ perspective: '900px' }}
    >
      <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d' }}>
        {/* Ambient glow behind the sphere */}
        <div
          className="absolute inset-0 rounded-full blur-2xl motion-reduce:animate-none"
          style={{
            background:
              'radial-gradient(circle at 42% 38%, rgba(0,200,232,0.45) 0%, rgba(20,184,166,0.18) 45%, transparent 72%)',
          }}
        />

        {/* Outer orbit ring (tilted ellipse) */}
        <div
          className="absolute inset-[-14%] rounded-full border border-cyan-300/25 animate-orbit-spin motion-reduce:animate-none"
          style={{ transformStyle: 'preserve-3d' }}
        />
        {/* Inner orbit ring, counter-rotating for parallax depth */}
        <div
          className="absolute inset-[-4%] rounded-full border border-teal-300/20 animate-orbit-spin-reverse motion-reduce:animate-none"
          style={{ transformStyle: 'preserve-3d' }}
        />

        {/* The sphere itself */}
        <div
          className="absolute inset-[8%] rounded-full overflow-hidden shadow-[0_0_60px_rgba(0,200,232,0.25)]"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #bff4ff 0%, #4fd8ee 14%, #12a9c9 34%, #0c6f8c 58%, #06344a 80%, #021520 100%)',
          }}
        >
          {/* Rotating "landmass" texture layer, simulated via a scrolling gradient band */}
          <div
            className="absolute inset-0 mix-blend-overlay opacity-70 animate-globe-spin motion-reduce:animate-none"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 22% 14% at 20% 35%, rgba(6,44,40,0.9) 0%, transparent 70%),' +
                'radial-gradient(ellipse 16% 20% at 46% 62%, rgba(6,44,40,0.85) 0%, transparent 70%),' +
                'radial-gradient(ellipse 20% 12% at 68% 28%, rgba(6,44,40,0.85) 0%, transparent 70%),' +
                'radial-gradient(ellipse 14% 16% at 82% 55%, rgba(6,44,40,0.8) 0%, transparent 70%),' +
                'radial-gradient(ellipse 18% 10% at 100% 40%, rgba(6,44,40,0.8) 0%, transparent 70%),' +
                'radial-gradient(ellipse 22% 14% at 120% 35%, rgba(6,44,40,0.9) 0%, transparent 70%)',
              backgroundSize: '220% 100%',
            }}
          />

          {/* Cloud wisps */}
          <div
            className="absolute inset-0 opacity-40 mix-blend-soft-light animate-globe-spin motion-reduce:animate-none"
            style={{
              backgroundImage:
                'radial-gradient(ellipse 30% 8% at 30% 20%, rgba(255,255,255,0.9) 0%, transparent 70%),' +
                'radial-gradient(ellipse 24% 10% at 70% 55%, rgba(255,255,255,0.8) 0%, transparent 70%),' +
                'radial-gradient(ellipse 26% 8% at 110% 75%, rgba(255,255,255,0.85) 0%, transparent 70%)',
              backgroundSize: '220% 100%',
              animationDuration: '18s',
              animationDirection: 'reverse',
            }}
          />

          {/* Terminator shading (day/night edge) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, transparent 40%, rgba(1,10,16,0.55) 75%, rgba(1,6,10,0.85) 100%)',
            }}
          />
          {/* Specular highlight */}
          <div
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(circle at 32% 26%, rgba(255,255,255,0.55) 0%, transparent 22%)',
            }}
          />
        </div>

        {/* Floating climate data points around the globe */}
        <span className="absolute top-[6%] left-[2%] w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(0,229,255,0.8)] animate-drift motion-reduce:animate-none" />
        <span className="absolute bottom-[14%] right-[0%] w-1 h-1 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.8)] animate-drift motion-reduce:animate-none" style={{ animationDelay: '1.5s' }} />
        <span className="absolute top-[45%] right-[-4%] w-1 h-1 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.8)] animate-drift motion-reduce:animate-none" style={{ animationDelay: '3s' }} />
        <span className="absolute bottom-[2%] left-[18%] w-1.5 h-1.5 rounded-full bg-white/80 shadow-[0_0_6px_rgba(255,255,255,0.7)] animate-drift motion-reduce:animate-none" style={{ animationDelay: '4.5s' }} />
      </div>
    </div>
  );
};
